# LexAI - Legal Document Summarizer & Q&A Platform

LexAI is a production-ready full-stack RAG application that analyzes legal documents (PDF/DOCX), generates multi-level summaries, extracts key clauses, computes a risk score, highlights risky text, and supports document-grounded Q&A via a local Ollama-hosted Mistral model.

## Features

- Drag-and-drop upload for PDF and DOCX
- Raw text preview with risky sentence highlighting
- 3-level summaries: brief, detailed, expert
- Clause extraction (payment, termination, liability, confidentiality, governing law)
- Risk meter (0-100) with low/medium/high interpretation
- RAG-powered chat with source snippets and confidence
- Summary report export to PDF
- Upload history (last 10 documents) stored in SQLite
- Dark theme with responsive 3-column layout

## Project Structure

```text
lexai/
├── backend/
│   ├── main.py
│   ├── llm.py
│   ├── rag.py
│   ├── parser.py
│   ├── database.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   ├── UploadPanel.jsx
│   │   │   ├── SummaryCard.jsx
│   │   │   ├── ClauseExtractor.jsx
│   │   │   ├── RiskMeter.jsx
│   │   │   ├── ChatInterface.jsx
│   │   │   └── HistoryTable.jsx
│   │   └── index.css
│   ├── package.json
│   └── tailwind.config.js
├── sample_nda.txt
├── synopsis.md
├── report_outline.md
├── results.md
├── slides_outline.md
├── viva_qa.md
└── ieee_paper.md
```

## Prerequisites

- Python 3.11+
- Node.js 20+
- Ollama running locally

## Ollama Setup

```bash
curl -fsSL https://ollama.com/install.sh | sh
ollama serve
ollama pull mistral
```

Ollama API endpoint used by backend: `http://localhost:11434`.

## Backend Setup (Port 8000)

```bash
cd lexai/backend
python3 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

## Frontend Setup (Port 3000)

```bash
cd lexai/frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:3000`, backend at `http://localhost:8000`.

## API Endpoints

- `POST /upload` → upload + parse + index
- `POST /analyze/{doc_id}` → summary, clauses, risk
- `POST /chat/{doc_id}` → RAG answer from document
- `GET /history` → last 10 uploads
- `GET /health` → health check

## Storage Paths

- SQLite: `lexai/backend/lexai.db`
- Upload files: `lexai/backend/uploads/`
- ChromaDB vectors: `lexai/backend/chroma_db/`

## Sample NDA to Test

Use `lexai/sample_nda.txt` contents and save as `.docx` or convert to PDF for upload.

## Error Handling Covered

- Unsupported file formats
- Empty/corrupt files
- No extractable text
- Missing document id
- Empty chat question
- Ollama unavailable or malformed model output

## Quick Test Flow

1. Start Ollama and pull mistral.
2. Start backend and frontend.
3. Upload a legal PDF/DOCX.
4. Verify summary, clauses, risk meter, and risky highlight.
5. Ask chat questions tied to document content.
6. Download summary PDF report.
