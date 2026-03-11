from __future__ import annotations

import json
import uuid
from datetime import datetime
from pathlib import Path

from fastapi import Depends, FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database import Analysis, Document, SessionLocal, init_db
from llm import LLMError, generate_analysis, generate_chat_answer
from parser import ParseError, parse_document
from rag import compute_risk, get_doc_context, index_document, retrieve_relevant_chunks


BASE_DIR = Path(__file__).resolve().parent
UPLOAD_DIR = BASE_DIR / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

app = FastAPI(title="LexAI API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.on_event("startup")
def on_startup() -> None:
    init_db()


class ChatRequest(BaseModel):
    question: str


@app.get("/health")
def health() -> dict:
    return {"status": "ok", "timestamp": datetime.utcnow().isoformat()}


@app.post("/upload")
async def upload_document(file: UploadFile = File(...), db: Session = Depends(get_db)):
    if not file.filename:
        raise HTTPException(status_code=400, detail="File name is missing.")

    suffix = Path(file.filename).suffix.lower()
    if suffix not in {".pdf", ".docx"}:
        raise HTTPException(status_code=400, detail="Unsupported file. Upload PDF or DOCX.")

    doc_id = str(uuid.uuid4())
    save_path = UPLOAD_DIR / f"{doc_id}{suffix}"

    try:
        content = await file.read()
        if not content:
            raise HTTPException(status_code=400, detail="Uploaded document is empty.")
        save_path.write_bytes(content)
    except HTTPException:
        raise
    except Exception as error:
        raise HTTPException(status_code=500, detail=f"Failed to store file: {error}") from error

    try:
        raw_text, page_count = parse_document(save_path)
    except ParseError as error:
        raise HTTPException(status_code=400, detail=str(error)) from error

    if not raw_text.strip():
        raise HTTPException(status_code=400, detail="No extractable text found in document.")

    word_count = len(raw_text.split())
    index_document(doc_id, raw_text)

    document = Document(
        id=doc_id,
        filename=file.filename,
        file_type=suffix.replace(".", ""),
        upload_path=str(save_path),
        page_count=page_count,
        word_count=word_count,
        raw_text=raw_text,
    )
    db.add(document)
    db.commit()

    return {
        "doc_id": doc_id,
        "raw_text": raw_text,
        "page_count": page_count,
        "word_count": word_count,
    }


@app.post("/analyze/{doc_id}")
def analyze_document(doc_id: str, db: Session = Depends(get_db)):
    document = db.query(Document).filter(Document.id == doc_id).first()
    if not document:
        raise HTTPException(status_code=404, detail="Document not found.")

    context = get_doc_context(doc_id)
    if not context:
        context = document.raw_text[:12000]

    try:
        analysis_data = generate_analysis(context)
    except LLMError as error:
        raise HTTPException(status_code=503, detail=str(error)) from error

    risk_data = compute_risk(document.raw_text)
    clauses = analysis_data.get("clauses", {})

    response_payload = {
        "summary_brief": analysis_data.get("summary_brief", ""),
        "summary_detailed": analysis_data.get("summary_detailed", ""),
        "summary_expert": analysis_data.get("summary_expert", ""),
        "clauses": {
            "payment_terms": clauses.get("payment_terms", "Not explicitly stated in document."),
            "termination": clauses.get("termination", "Not explicitly stated in document."),
            "liability": clauses.get("liability", "Not explicitly stated in document."),
            "confidentiality": clauses.get("confidentiality", "Not explicitly stated in document."),
            "governing_law": clauses.get("governing_law", "Not explicitly stated in document."),
        },
        "risk_score": risk_data["risk_score"],
        "risky_sentences": risk_data["risky_sentences"],
        "risk_explanation": analysis_data.get("risk_explanation", risk_data["risk_explanation"]),
    }

    stored_analysis = Analysis(
        doc_id=doc_id,
        summary_brief=response_payload["summary_brief"],
        summary_detailed=response_payload["summary_detailed"],
        summary_expert=response_payload["summary_expert"],
        clauses_json=json.dumps(response_payload["clauses"]),
        risk_score=response_payload["risk_score"],
        risky_sentences_json=json.dumps(response_payload["risky_sentences"]),
        risk_explanation=response_payload["risk_explanation"],
    )
    db.add(stored_analysis)
    db.commit()

    return response_payload


@app.post("/chat/{doc_id}")
def chat_with_document(doc_id: str, chat_request: ChatRequest, db: Session = Depends(get_db)):
    question = chat_request.question.strip()
    if not question:
        raise HTTPException(status_code=400, detail="Question cannot be empty.")

    document = db.query(Document).filter(Document.id == doc_id).first()
    if not document:
        raise HTTPException(status_code=404, detail="Document not found.")

    chunks = retrieve_relevant_chunks(doc_id, question, k=3)
    context = "\n\n".join(chunks)
    if not context:
        context = document.raw_text[:6000]

    try:
        answer_payload = generate_chat_answer(question, context)
    except LLMError as error:
        raise HTTPException(status_code=503, detail=str(error)) from error

    source_sentences = []
    for chunk in chunks:
        snippet = chunk[:260].strip()
        if snippet:
            source_sentences.append(snippet)

    return {
        "answer": answer_payload.get("answer", "The document does not provide that information."),
        "source_sentences": source_sentences[:3],
        "confidence": max(0, min(100, int(answer_payload.get("confidence", 50)))),
    }


@app.get("/history")
def get_history(db: Session = Depends(get_db)):
    records = (
        db.query(Document)
        .order_by(Document.created_at.desc())
        .limit(10)
        .all()
    )

    history = [
        {
            "doc_id": record.id,
            "filename": record.filename,
            "file_type": record.file_type,
            "page_count": record.page_count,
            "word_count": record.word_count,
            "uploaded_at": record.created_at.isoformat(),
        }
        for record in records
    ]
    return {"items": history}
