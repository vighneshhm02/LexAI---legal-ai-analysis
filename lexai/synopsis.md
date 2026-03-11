# Project Title
**LexAI - Legal Document Intelligence System**

## Problem Statement
Legal document review is slow, expensive, and highly dependent on domain expertise. Contracts, NDAs, and court orders often contain dense legal language, hidden liabilities, and nuanced obligations that non-legal stakeholders struggle to interpret accurately. Manual review workflows also create bottlenecks for startups and small legal teams that handle high document volumes with limited resources.

Existing cloud-based legal AI solutions raise privacy and compliance concerns because sensitive legal data must be uploaded to third-party services. There is a need for an on-premise or local-first intelligent system that can summarize legal content, identify critical clauses, detect potential risk patterns, and answer focused queries using only document-grounded evidence.

## Objectives
- Build a local-first legal document intelligence platform for PDF/DOCX inputs.
- Generate plain-English summaries at brief, detailed, and expert levels.
- Extract key legal clauses: payment, termination, liability, confidentiality, and governing law.
- Quantify contractual risk and highlight potentially risky sentences.
- Enable document-grounded Q&A using RAG with transparent source snippets.

## Proposed Methodology
LexAI follows a Retrieval-Augmented Generation pipeline. First, uploaded legal files are parsed using PyMuPDF (PDF) or python-docx (DOCX), cleaned, and transformed into semantically meaningful text chunks (approximately 500-token segments with overlap). These chunks are embedded using `sentence-transformers/all-MiniLM-L6-v2` and persisted in ChromaDB for efficient similarity retrieval.

During analysis, the system retrieves broad context from the indexed document and queries a local Mistral 7B model via Ollama to generate structured summaries and clause extraction outputs. For Q&A, user questions retrieve top relevant chunks from Chroma and feed them to the model with strict grounding instructions to reduce hallucinations. A deterministic keyword severity engine computes a risk score and marks high-risk sentence patterns for visual review.

## Expected Outcomes
- Faster first-pass legal review for non-expert users.
- Improved visibility into contractual obligations and liabilities.
- Privacy-preserving local AI workflow without external API dependency.
- Actionable risk insights and explainable document Q&A.

## Tech Stack Summary
- Frontend: React.js, Tailwind CSS, Recharts
- Backend: FastAPI, SQLAlchemy, SQLite
- LLM: Ollama (`mistral`)
- RAG: LangChain + ChromaDB
- Parsing: PyMuPDF, python-docx
- Embeddings: SentenceTransformers (`all-MiniLM-L6-v2`)
