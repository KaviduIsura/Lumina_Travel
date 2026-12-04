import json
import logging
import re
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Lock
from zipfile import BadZipFile, ZipFile

from fastapi import APIRouter, Depends, HTTPException, Request, Response
from starlette.concurrency import run_in_threadpool
from starlette.datastructures import UploadFile
from starlette.formparsers import MultiPartException, MultiPartParser
from starlette.requests import ClientDisconnect

from app.core.auth import require_admin
from app.core.config import settings
from app.models.schemas import UploadResponse
from app.services.document_processor import DocumentProcessor
from app.services.rag_service import rag_service

logger = logging.getLogger(__name__)
router = APIRouter(dependencies=[Depends(require_admin)])
doc_processor = DocumentProcessor()
document_lock = Lock()
allowed_extensions = {".pdf", ".csv", ".json", ".html", ".htm", ".docx"}


class UploadTooLarge(MultiPartException):
    pass


def checked_name(filename: str | None) -> str:
    if not filename or not re.fullmatch(r"[\w][\w .()-]{0,179}", filename):
        raise HTTPException(400, "Invalid document filename")
    if filename.endswith((" ", ".")):
        raise HTTPException(400, "Invalid document filename")
    return filename


def validate_content(path: Path, content: bytes):
    if not content:
        raise HTTPException(422, "Document is empty")
    try:
        if path.suffix.lower() == ".pdf":
            if not content.startswith(b"%PDF-"):
                raise ValueError
        elif path.suffix.lower() == ".docx":
            with ZipFile(path) as archive:
                entries = archive.infolist()
                if (
                    len(entries) > 1000
                    or sum(entry.file_size for entry in entries) > 32 * 1024 * 1024
                    or "[Content_Types].xml" not in archive.namelist()
                    or "word/document.xml" not in archive.namelist()
                ):
                    raise ValueError
        else:
            decoded = content.decode("utf-8-sig")
            if "\x00" in decoded:
                raise ValueError
            if path.suffix.lower() == ".json":
                json.loads(decoded)
    except (ValueError, BadZipFile, RecursionError):
        raise HTTPException(422, "Document content does not match the file type") from None


def index_upload(filename: str, content: bytes, public: bool):
    directory = Path(settings.UPLOAD_DIR)
    destination = directory / filename
    with TemporaryDirectory(dir=directory) as temporary:
        staged = Path(temporary) / filename
        staged.write_bytes(content)
        validate_content(staged, content)
        try:
            chunks = doc_processor.split_documents(doc_processor.load_document(str(staged)))
        except Exception:
            raise HTTPException(422, "Document could not be read") from None
        if not chunks or len(chunks) > 2000:
            raise HTTPException(422, "Document has no indexable text or exceeds the chunk limit")
        for chunk in chunks:
            chunk.metadata.update(source=filename, public=public)

        with document_lock:
            if destination.exists() or filename in rag_service.get_documents():
                raise HTTPException(409, "A document with that name already exists")
            staged.replace(destination)
            if public:
                try:
                    rag_service.add_documents(chunks)
                except Exception:
                    destination.unlink(missing_ok=True)
                    raise
    return UploadResponse(
        message="Public document indexed" if public else "Private document saved locally",
        filename=filename,
        chunks=len(chunks),
        public=public,
    )


@router.post("/upload", response_model=UploadResponse)
async def upload_file(request: Request, public: bool = False):
    if request.headers.get("content-type", "").split(";")[0].strip().lower() != "multipart/form-data":
        raise HTTPException(415, "Expected a multipart upload")

    async def bounded_body():
        received = 0
        try:
            async for chunk in request.stream():
                received += len(chunk)
                if received > settings.MAX_UPLOAD_BYTES + 16 * 1024:
                    raise UploadTooLarge("Upload exceeds size limit")
                yield chunk
        except ClientDisconnect:
            raise MultiPartException("Upload interrupted") from None

    try:
        form = await MultiPartParser(
            request.headers, bounded_body(), max_files=1, max_fields=0
        ).parse()
    except UploadTooLarge:
        raise HTTPException(413, "Upload exceeds size limit") from None
    except (MultiPartException, ValueError):
        raise HTTPException(400, "Invalid multipart upload") from None

    try:
        file = form.get("file")
        if not isinstance(file, UploadFile):
            raise HTTPException(422, "A document file is required")
        filename = checked_name(file.filename)
        if Path(filename).suffix.lower() not in allowed_extensions:
            raise HTTPException(415, "Unsupported document format")
        content = await file.read(settings.MAX_UPLOAD_BYTES + 1)
        if len(content) > settings.MAX_UPLOAD_BYTES:
            raise HTTPException(413, "Upload exceeds size limit")
        return await run_in_threadpool(index_upload, filename, content, public)
    except HTTPException:
        raise
    except Exception:
        logger.error("Document upload failed")
        raise HTTPException(500, "Document could not be indexed") from None
    finally:
        await form.close()


@router.get("/documents")
def list_documents(response: Response):
    response.headers["Cache-Control"] = "no-store"
    try:
        with document_lock:
            local = {path.name for path in Path(settings.UPLOAD_DIR).iterdir() if path.is_file()}
            return {"documents": sorted(local.union(rag_service.get_documents()))}
    except Exception:
        logger.error("Document listing failed")
        raise HTTPException(500, "Documents could not be listed") from None


@router.delete("/documents/{filename}")
def delete_document(filename: str):
    path = Path(settings.UPLOAD_DIR) / checked_name(filename)
    try:
        with document_lock, TemporaryDirectory(dir=path.parent) as temporary:
            staged = Path(temporary) / path.name
            if path.is_file():
                path.replace(staged)
            try:
                if not rag_service.delete_document(filename) and not staged.exists():
                    raise HTTPException(404, "Document not found")
            except Exception:
                if staged.exists():
                    staged.replace(path)
                raise
            return {"message": "Document deleted successfully"}
    except HTTPException:
        raise
    except Exception:
        logger.error("Document deletion failed")
        raise HTTPException(500, "Document could not be deleted") from None
