import asyncio
from io import BytesIO
import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch


class ApiProtectionTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        temporary = cls.enterClassContext(tempfile.TemporaryDirectory())
        cls.directory = Path(temporary)
        cls.enterClassContext(patch.dict(os.environ, {
            "OPENAI_API_KEY": "offline-test-placeholder",
            "LUMINA_MODE": "openai",
            "ANONYMIZED_TELEMETRY": "False",
            "LUMINA_ADMIN_TOKEN": "test-admin-token",
            "LUMINA_CORS_ORIGINS": "http://localhost:5173",
            "LUMINA_UPLOAD_DIR": str(cls.directory / "uploads"),
            "LUMINA_CHROMA_DIR": str(cls.directory / "chroma"),
        }))
        from fastapi.testclient import TestClient
        from langchain_openai import OpenAIEmbeddings

        from app.main import app
        from app.services.rag_service import rag_service

        cls.enterClassContext(patch.object(
            OpenAIEmbeddings, "embed_documents",
            side_effect=lambda texts, **kwargs: [[1.0, 0.0] for _ in texts],
        ))
        cls.enterClassContext(patch.object(OpenAIEmbeddings, "embed_query", return_value=[1.0, 0.0]))
        cls.client = cls.enterClassContext(TestClient(app))
        cls.rag = rag_service
        cls.admin = {"Authorization": "Bearer test-admin-token"}

    def upload(self, name, content, public=False):
        return self.client.post(
            "/api/upload", params={"public": public}, headers=self.admin,
            files={"file": (name, content)},
        )

    def test_document_routes_require_admin(self):
        self.assertEqual(self.client.get("/api/documents").status_code, 401)
        self.assertEqual(self.client.post("/api/upload").status_code, 401)
        self.assertEqual(self.client.delete("/api/documents/example.csv").status_code, 401)
        self.assertEqual(
            self.client.get("/api/documents", headers={"Authorization": "Bearer wrong"}).status_code,
            401,
        )
        from app.core.config import settings

        with patch.object(settings, "ADMIN_TOKEN", None):
            self.assertEqual(self.client.get("/api/documents", headers=self.admin).status_code, 503)

    def test_document_validation_and_missing_delete(self):
        self.assertEqual(self.upload("diagram.png", b"png").status_code, 415)
        self.assertEqual(self.upload("broken.pdf", b"plain text").status_code, 422)
        self.assertEqual(self.upload("empty.csv", b"").status_code, 422)
        self.assertEqual(self.upload("broken.json", b"{").status_code, 422)
        self.assertEqual(self.upload("oversize.csv", b"x" * (9 * 1024 * 1024)).status_code, 413)
        self.assertEqual(
            self.client.delete("/api/documents/missing.csv", headers=self.admin).status_code, 404
        )
        from app.api.upload import checked_name
        from fastapi import HTTPException

        with self.assertRaises(HTTPException):
            checked_name("folder/example.csv")

    def test_html_and_docx_loaders_extract_readable_content(self):
        from docx import Document
        from app.services.document_processor import DocumentProcessor

        with tempfile.TemporaryDirectory() as directory:
            html = Path(directory) / "guide.html"
            html.write_text("<h1>Kyoto</h1><script>hidden script</script><p>Temple walks</p>", encoding="utf-8")
            doc = Document()
            doc.add_paragraph("Local itinerary")
            table = doc.add_table(rows=1, cols=2)
            table.rows[0].cells[0].text = "Kyoto"
            table.rows[0].cells[1].text = "Temple walks"
            buffer = BytesIO()
            doc.save(buffer)
            docx = Path(directory) / "guide.docx"
            docx.write_bytes(buffer.getvalue())

            processor = DocumentProcessor()
            html_text = processor.load_document(str(html))[0].page_content
            self.assertIn("Kyoto\nTemple walks", html_text)
            self.assertNotIn("hidden script", html_text)
            docx_text = processor.load_document(str(docx))[0].page_content
            self.assertIn("Local itinerary\nKyoto | Temple walks", docx_text)

    def test_failed_indexing_rolls_back_file_and_document(self):
        with patch.object(self.rag, "_build_chain", side_effect=RuntimeError("internal diagnostic")):
            response = self.upload("retry.csv", b"field\nvalue\n", public=True)
        self.assertEqual(response.status_code, 500)
        self.assertNotIn("internal diagnostic", response.text)
        self.assertFalse((self.directory / "uploads" / "retry.csv").exists())
        self.assertNotIn("retry.csv", self.rag.get_documents())
        self.assertEqual(self.upload("retry.csv", b"field\nvalue\n", public=True).status_code, 200)
        self.assertEqual(self.client.delete("/api/documents/retry.csv", headers=self.admin).status_code, 200)

    def test_lifecycle_and_public_retrieval(self):
        from langchain_core.documents import Document

        with patch.object(self.rag, "_create_chains", side_effect=lambda retriever: retriever):
            self.rag.vectorstore.add_documents(
                [
                    Document(page_content="Legacy material", metadata={"source": "legacy.csv"}),
                    Document(page_content="Private material", metadata={"source": "indexed-private.csv", "public": False}),
                ],
                ids=["legacy-test", "private-test"],
            )
            try:
                self.assertEqual(self.upload("private.csv", b"field\nprivate\n").status_code, 200)
                self.assertNotIn("private.csv", self.rag.get_documents())
                self.assertIsNone(self.rag.conversational_rag_chain)
                self.assertTrue(self.upload("public.csv", b"field\npublic\n", public=True).json()["public"])
                self.assertEqual(self.upload("public.csv", b"field\nother\n").status_code, 409)

                retriever = self.rag.conversational_rag_chain
                for branch in retriever.retrievers:
                    self.assertEqual(
                        [doc.metadata["source"] for doc in branch.invoke("field")], ["public.csv"]
                    )

                self.assertEqual(
                    self.client.get("/api/documents", headers=self.admin).json()["documents"],
                    ["indexed-private.csv", "legacy.csv", "private.csv", "public.csv"],
                )
            finally:
                for filename in ("public.csv", "private.csv", "legacy.csv", "indexed-private.csv"):
                    self.client.delete(f"/api/documents/{filename}", headers=self.admin)
        self.assertIsNone(self.rag.conversational_rag_chain)
        self.assertFalse((self.directory / "uploads" / "public.csv").exists())

    def test_sessions_are_issued_expire_and_can_be_cleared(self):
        from app.core import session

        first = self.client.post("/api/chat/session").json()["session_id"]
        second = self.client.post("/api/chat/session").json()["session_id"]
        self.assertNotEqual(first, second)
        self.assertIsNot(session.get_session_history(first), session.get_session_history(second))
        self.assertEqual(self.client.post("/api/chat", json={"message": "Missing ID"}).status_code, 422)
        self.assertEqual(
            self.client.post("/api/chat", json={"message": " ", "session_id": first}).status_code,
            422,
        )
        stream = self.client.post("/api/chat/stream", json={"message": "Help", "session_id": first})
        self.assertEqual(stream.status_code, 200)
        self.assertIn('"type":"done"', stream.text)
        self.assertEqual(self.client.post("/api/chat/clear", json={"session_id": first}).status_code, 200)
        self.assertEqual(
            self.client.post("/api/chat", json={"message": "Help", "session_id": first}).status_code,
            404,
        )
        with patch.object(session, "monotonic", return_value=session.monotonic() + session.SESSION_TTL + 1):
            self.assertEqual(
                self.client.post("/api/chat", json={"message": "Help", "session_id": second}).status_code,
                404,
            )

    def test_populated_planner_stream_and_citations(self):
        from langchain_core.language_models.fake_chat_models import FakeListChatModel

        fixture = Path(__file__).with_name("fixtures") / "planner-demo.csv"
        first = self.client.post("/api/chat/session").json()["session_id"]
        second = self.client.post("/api/chat/session").json()["session_id"]
        with patch.object(self.rag, "llm", FakeListChatModel(responses=[
            "Group temple visits by neighborhood.",
            "The guide does not include current lodging prices.",
        ])):
            try:
                self.assertEqual(self.upload(fixture.name, fixture.read_bytes(), public=True).status_code, 200)
                self.assertEqual(self.upload("private-note.csv", b"note\nprivate-only-caption\n").status_code, 200)
                response = self.client.post("/api/chat/stream", json={
                    "session_id": first, "message": "How should I group temple visits in Kyoto?",
                })
                self.assertEqual(response.status_code, 200)
                events = [json.loads(line[6:]) for line in response.text.splitlines() if line.startswith("data: ")]
                self.assertEqual(events[-1], {"type": "done"})
                self.assertEqual("".join(event["data"] for event in events if event["type"] == "token"),
                                 "Group temple visits by neighborhood.")
                excerpts = next(event["data"] for event in events if event["type"] == "sources")
                self.assertTrue(any("Group temple visits by neighborhood" in excerpt["content"] for excerpt in excerpts))
                self.assertEqual({excerpt["source"] for excerpt in excerpts}, {fixture.name})
                self.assertNotIn("private-only-caption", response.text)

                unknown = self.client.post("/api/chat", json={
                    "session_id": second, "message": "What are the current lodging prices?",
                })
                self.assertEqual(unknown.status_code, 200)
                self.assertIn("does not include", unknown.json()["answer"])
                from app.core.session import get_session_history

                self.assertNotIn("Kyoto", " ".join(message.content for message in get_session_history(second).messages))
            finally:
                for name in (fixture.name, "private-note.csv"):
                    self.client.delete(f"/api/documents/{name}", headers=self.admin)

    def test_stream_errors_and_timeout_are_terminal(self):
        from app.core.config import settings

        session = self.client.post("/api/chat/session").json()["session_id"]
        request = {"session_id": session, "message": "Help"}

        async def failing_stream(*_):
            yield 'data: {"type":"token","data":"Partial"}\n\n'
            raise RuntimeError("private provider diagnostic")

        with patch.object(self.rag, "stream_query", failing_stream):
            response = self.client.post("/api/chat/stream", json=request)
        self.assertIn("Chat service unavailable", response.text)
        self.assertNotIn("private provider diagnostic", response.text)
        self.assertNotIn('"type":"done"', response.text)

        async def slow_stream(*_):
            await asyncio.sleep(1)
            yield "unexpected"

        with patch.object(settings, "CHAT_TIMEOUT_SECONDS", 0.01), patch.object(self.rag, "stream_query", slow_stream):
            response = self.client.post("/api/chat/stream", json=request)
        self.assertIn("timed out", response.text)
        self.assertNotIn('"type":"done"', response.text)

    def test_cors_uses_explicit_origins(self):
        for origin, allowed in (("http://localhost:5173", True), ("https://example.invalid", False)):
            response = self.client.options("/api/documents", headers={
                "Origin": origin,
                "Access-Control-Request-Method": "GET",
                "Access-Control-Request-Headers": "authorization",
            })
            self.assertEqual(response.headers.get("access-control-allow-origin"), origin if allowed else None)
