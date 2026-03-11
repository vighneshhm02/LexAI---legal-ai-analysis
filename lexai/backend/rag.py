from __future__ import annotations

import math
import re
from pathlib import Path
from typing import Dict, List

from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_chroma import Chroma
from langchain_core.documents import Document
from langchain_huggingface import HuggingFaceEmbeddings


BASE_DIR = Path(__file__).resolve().parent
CHROMA_DIR = BASE_DIR / "chroma_db"
COLLECTION_NAME = "lexai_documents"

_EMBEDDINGS = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
_VECTOR_STORE = Chroma(
    collection_name=COLLECTION_NAME,
    embedding_function=_EMBEDDINGS,
    persist_directory=str(CHROMA_DIR),
)


RISK_KEYWORDS = {
    "indemnify": 12,
    "liable": 10,
    "liability": 10,
    "penalty": 9,
    "termination for cause": 12,
    "unlimited liability": 15,
    "waiver": 8,
    "arbitration": 7,
    "jurisdiction": 6,
}


def _split_for_rag(raw_text: str) -> List[Document]:
    splitter = RecursiveCharacterTextSplitter(chunk_size=2000, chunk_overlap=400)
    chunks = splitter.split_text(raw_text)
    return [Document(page_content=chunk) for chunk in chunks if chunk.strip()]


def index_document(doc_id: str, raw_text: str) -> int:
    documents = _split_for_rag(raw_text)
    if not documents:
        return 0
    ids = [f"{doc_id}_{idx}" for idx in range(len(documents))]
    metadatas = [{"doc_id": doc_id, "chunk_index": idx} for idx in range(len(documents))]
    _VECTOR_STORE.add_documents(documents=documents, ids=ids, metadatas=metadatas)
    return len(documents)


def get_doc_context(doc_id: str, limit: int = 20) -> str:
    results = _VECTOR_STORE.similarity_search(
        query="Summarize all major legal clauses, obligations, liabilities and risks.",
        k=limit,
        filter={"doc_id": doc_id},
    )
    return "\n\n".join(item.page_content for item in results)


def retrieve_relevant_chunks(doc_id: str, question: str, k: int = 3) -> List[str]:
    results = _VECTOR_STORE.similarity_search(query=question, k=k, filter={"doc_id": doc_id})
    return [item.page_content for item in results]


def _sentence_split(text: str) -> List[str]:
    sentences = re.split(r"(?<=[.!?])\s+", text)
    return [sentence.strip() for sentence in sentences if sentence.strip()]


def compute_risk(raw_text: str) -> Dict[str, object]:
    lowered = raw_text.lower()
    total_weight = 0

    for phrase, weight in RISK_KEYWORDS.items():
        occurrences = lowered.count(phrase)
        total_weight += occurrences * weight

    word_count = max(1, len(raw_text.split()))
    normalized = min(100.0, (total_weight / math.sqrt(word_count)) * 1.8)

    risky_sentences: List[str] = []
    for sentence in _sentence_split(raw_text):
        sentence_lower = sentence.lower()
        hits = sum(1 for keyword in RISK_KEYWORDS if keyword in sentence_lower)
        if hits >= 2:
            risky_sentences.append(sentence)

    if normalized <= 30:
        band = "Low"
    elif normalized <= 60:
        band = "Medium"
    else:
        band = "High"

    explanation = (
        f"{band} risk detected from legal-risk keyword frequency and severity weighting. "
        f"Computed from {word_count} words with weighted keyword score {total_weight:.1f}."
    )

    return {
        "risk_score": round(normalized, 2),
        "risky_sentences": risky_sentences[:25],
        "risk_explanation": explanation,
    }
