# Presentation Slides Outline (12 Slides)

## Slide 1: Title Slide
- LexAI: Legal Document Intelligence System
- Team/member details and institution
- Guide/supervisor name

## Slide 2: Problem Context
- Pain points in manual legal review
- Delay, cost, and human-error risks
- Privacy concerns with cloud AI tools

## Slide 3: Objectives
- Automated summarization
- Clause extraction
- Risk scoring
- Document-grounded Q&A

## Slide 4: System Overview
- Full-stack architecture (React + FastAPI)
- Ollama + Mistral local inference
- SQLite and Chroma persistence

## Slide 5: RAG Pipeline
- Parsing → chunking → embeddings → Chroma retrieval
- Prompted generation with grounded context
- Hallucination controls

## Slide 6: Backend Design
- API endpoints and workflow
- Error handling
- Database schema

## Slide 7: Frontend UX
- Sidebar + main panel + chat layout
- Dark theme and responsive behavior
- Progress indicators and report export

## Slide 8: Risk Scoring Logic
- Keyword severity model
- Risk bands and interpretation
- Risky sentence highlighting

## Slide 9: Experimental Setup
- Hardware/software configuration
- Dataset categories
- Evaluation methodology

## Slide 10: Results & Comparison
- ROUGE and Q&A accuracy
- Latency metrics
- Baseline: GPT-3.5 vs Local Mistral

## Slide 11: Demo Flow (Viva)
- Upload sample NDA
- Run analyze
- Show clauses and risk meter
- Ask 2 grounded questions
- Export summary PDF

## Slide 12: Conclusion & Future Scope
- Contributions and practical value
- Limitations
- Future enhancements (OCR, multilingual, legal KB)
