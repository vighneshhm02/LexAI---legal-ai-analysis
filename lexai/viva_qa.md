# Viva Preparation: 25 Questions and Answers

1. **What is LexAI?**  
LexAI is a local-first legal document intelligence platform that summarizes contracts, extracts clauses, computes risk, and provides RAG-based Q&A.

2. **Why use a local LLM instead of cloud APIs?**  
Local LLMs improve data privacy, reduce recurring API cost, and allow offline/controlled deployment for sensitive legal content.

3. **What is Retrieval-Augmented Generation (RAG)?**  
RAG combines retrieval from a knowledge source with generation, reducing hallucinations by grounding responses in retrieved text chunks.

4. **How does your parsing pipeline work?**  
PDFs are parsed using PyMuPDF, DOCX using python-docx; text is cleaned and normalized before chunking.

5. **Why chunk size near 500 tokens?**  
It balances semantic completeness and retrieval precision while fitting efficiently in model context windows.

6. **Why overlap chunks?**  
Overlap preserves clause continuity so key statements near boundaries are not lost during retrieval.

7. **Which embedding model is used and why?**  
`all-MiniLM-L6-v2` offers strong semantic search quality with low compute cost, suitable for local GPUs.

8. **Why ChromaDB?**  
Chroma provides lightweight persistent vector indexing, easy filtering by `doc_id`, and smooth LangChain integration.

9. **How do you ensure chat answers are document-grounded?**  
We retrieve top-k relevant chunks and prompt the model to answer only from context; unknowns return a refusal message.

10. **What if the model hallucinates?**  
Strict prompt constraints, source snippet display, and confidence reporting reduce and expose unsupported responses.

11. **How is risk score computed?**  
A weighted keyword severity model counts risky legal terms and normalizes by document length into a 0–100 score.

12. **What are risk bands?**  
0–30 Low, 31–60 Medium, 61–100 High.

13. **How are risky sentences highlighted?**  
Sentences containing two or more risky keywords are flagged and highlighted in the preview panel.

14. **Why FastAPI for backend?**  
FastAPI offers strong typing, speed, async support, and auto docs, ideal for ML-backed APIs.

15. **How is upload history stored?**  
SQLite via SQLAlchemy stores file metadata and document text; history endpoint returns latest 10 records.

16. **How does clause extraction work?**  
The model returns structured JSON with fixed keys for payment, termination, liability, confidentiality, and governing law.

17. **How do you handle unsupported files?**  
Validation rejects formats other than PDF/DOCX and returns explicit API error messages.

18. **How do you handle Ollama downtime?**  
The backend catches connection failures and returns 503 with actionable error details.

19. **What are the frontend strengths?**  
Responsive layout, dark mode, progress states, visual risk chart, and integrated chat improve usability.

20. **Why include PDF report export?**  
It provides portable outputs for compliance review, audit trails, and stakeholder sharing.

21. **What are key limitations?**  
No OCR for scanned PDFs, domain-general model behavior, and keyword-based risk scoring simplification.

22. **How can system accuracy be improved?**  
Fine-tune legal models, add legal ontology rules, enhance prompts, and include citation-level verification.

23. **How do you evaluate performance?**  
By ROUGE for summaries, exact/semantic match for Q&A, and latency benchmarks per endpoint.

24. **Is this deployable in enterprises?**  
Yes, with containerization, role-based access control, encrypted storage, and audit logging extensions.

25. **Future scope?**  
OCR support, multilingual contracts, clause comparator, multi-document reasoning, and legal compliance rule engines.
