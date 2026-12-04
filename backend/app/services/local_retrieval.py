"""Deterministic, extractive retrieval for the local portfolio demo."""

import re
from hashlib import blake2b
from math import sqrt

from langchain_core.embeddings import Embeddings

STOP_WORDS = frozenset("""
a about am an and are as at be can could do for from how i in is it me my of
on or please should tell that the their this to want was we what when where
which who will with would you your
""".split())

NO_MATCH = "The local guides do not contain a matching excerpt for that question."


def terms(text: str) -> set[str]:
    return set(re.findall(r"[^\W_]+", text.casefold())) - STOP_WORDS


class LocalEmbeddings(Embeddings):
    """Hash lexical features into a stable vector without a model download."""

    def embed_query(self, text: str) -> list[float]:
        vector = [0.0] * 256
        for word in terms(text):
            bucket = blake2b(word.encode(), digest_size=1).digest()[0]
            vector[bucket] += 1.0
        norm = sqrt(sum(value * value for value in vector)) or 1.0
        return [value / norm for value in vector]

    def embed_documents(self, texts: list[str]) -> list[list[float]]:
        return [self.embed_query(text) for text in texts]


def extract_answer(question, documents):
    # Fields from CSVLoader name each column and are useful in citations, but
    # generic field names should not cause an unrelated query to match.
    question_terms = terms(question)
    candidates = []
    for document in documents:
        text = "\n".join(line.partition(": ")[2] or line for line in document.page_content.splitlines())
        matched = len(question_terms & terms(text))
        if matched:
            candidates.append((matched, text, document))
    if not candidates:
        return {"answer": NO_MATCH, "context": []}
    _, text, document = max(candidates, key=lambda candidate: candidate[0])
    return {"answer": f"From the local travel guide:\n\n{text}", "context": [document]}
