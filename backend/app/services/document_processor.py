import json
from pathlib import Path
from typing import List
from bs4 import BeautifulSoup
from docx import Document as open_docx
from docx.text.paragraph import Paragraph
from langchain_community.document_loaders import CSVLoader, PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document
from app.core.config import settings

class DocumentProcessor:
    """Handle document loading and chunking"""
    
    def __init__(self):
        self.text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=settings.CHUNK_SIZE,
            chunk_overlap=settings.CHUNK_OVERLAP,
            length_function=len,
            separators=["\n\n", "\n", " ", ""]
        )
    
    def load_document(self, file_path: str) -> List[Document]:
        """Load document based on file extension"""
        path = Path(file_path)
        file_extension = path.suffix.lower()
        
        if file_extension == '.pdf':
            return PyPDFLoader(file_path).load()
        if file_extension == '.csv':
            return CSVLoader(file_path).load()
        if file_extension == '.json':
            data = json.loads(path.read_text(encoding='utf-8-sig'))
            text = json.dumps(data, ensure_ascii=False)
        elif file_extension in {'.html', '.htm'}:
            soup = BeautifulSoup(path.read_text(encoding='utf-8-sig'), 'html.parser')
            for element in soup.find_all(["script", "style", "template"]):
                element.decompose()
            text = soup.get_text("\n", strip=True)
        elif file_extension == '.docx':
            paragraphs = []
            for block in open_docx(path).iter_inner_content():
                if isinstance(block, Paragraph):
                    paragraphs.append(block.text)
                else:
                    paragraphs.extend(" | ".join(cell.text for cell in row.cells) for row in block.rows)
            text = "\n".join(paragraphs)
        else:
            raise ValueError(f"Unsupported file type: {file_extension}")

        return [Document(page_content=text, metadata={'source': file_path})]

    def split_documents(self, documents: List[Document]) -> List[Document]:
        """Split documents into chunks"""
        return self.text_splitter.split_documents(documents)