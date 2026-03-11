# Project Report Outline

**Format Note:** A4, Times New Roman, 12 pt, 1.5 line spacing.

## Chapter 1: Introduction & Problem Statement
- Background of legal-tech automation and NLP evolution
- Challenges in manual contract review
- Need for local and privacy-preserving legal AI
- Statement of problem and scope boundaries
- Chapter summary

## Chapter 2: Literature Review
Include at least 10 related works in IEEE format:
1. ContractNLI and legal entailment benchmarks
2. CUAD dataset for contract clause analytics
3. BERT legal-domain adaptations
4. Long-context transformers for legal text
5. Retrieval-Augmented Generation foundations
6. Vector databases for semantic search
7. Hallucination mitigation in legal QA
8. On-device or local LLM deployment studies
9. Explainability in legal AI systems
10. Comparative study of open-source LLMs for legal NLP

## Chapter 3: System Design & RAG Architecture
- End-to-end architecture diagram
- Document ingestion and parsing pipeline
- Chunking and embedding strategy
- ChromaDB indexing and retrieval flow
- LLM prompting and structured output schema
- Risk scoring logic and explainability layer

## Chapter 4: Implementation Details
- Backend modules (`main.py`, `rag.py`, `llm.py`, `parser.py`, `database.py`)
- Frontend component architecture and state flow
- API contract definitions and error handling
- Database schema and persistence strategy
- Deployment setup (local machine with Ollama)

## Chapter 5: Results, Testing & Analysis
- Functional testing of all API endpoints
- Summarization metrics (ROUGE)
- Q&A accuracy and source-grounding checks
- Latency benchmarks (upload, analyze, chat)
- Baseline comparison (cloud API vs local Mistral)
- Failure analysis and robustness discussion

## Chapter 6: Conclusion & Future Scope
- Key findings and contributions
- Practical limitations
- Ethical and legal considerations
- Future enhancements (OCR, multilingual support, legal ontologies)

## References
- Minimum 15 references in IEEE format
- Include journals, conferences, standards, and official docs
