# LexAI: A RAG-Based Legal Document Intelligence System for Automated Summarization and Risk Assessment using Local Large Language Models

## Abstract
Legal document analysis remains a bottleneck in modern organizations due to linguistic complexity, domain-specific interpretation requirements, and confidentiality constraints. This paper presents LexAI, a Retrieval-Augmented Generation (RAG)-based legal document intelligence system designed for local deployment using open-source large language models. LexAI ingests legal documents in PDF and DOCX formats, performs structured parsing, semantic chunking, and vector indexing, and enables three key capabilities: multi-level summarization, clause extraction, and document-grounded question answering. The system integrates a local Mistral 7B model served through Ollama, sentence-transformer embeddings (`all-MiniLM-L6-v2`), and ChromaDB for efficient retrieval. In addition to generation-based tasks, LexAI introduces a deterministic risk-scoring module that identifies potentially hazardous contractual language through weighted legal keyword analysis and sentence-level risk highlighting. Experimental evaluation on a mixed legal dataset demonstrates competitive summarization quality (ROUGE-based), high grounded Q&A accuracy, and practical response latency on consumer-grade GPU hardware. Compared with cloud-based baselines, LexAI achieves stronger privacy guarantees and lower operational dependency while preserving useful analytical performance for first-pass legal review workflows. The proposed architecture offers a reproducible and extensible framework for privacy-preserving legal NLP applications in academic and enterprise settings.

## Introduction
Legal teams and non-legal stakeholders frequently process lengthy contracts, NDAs, and policy agreements that contain dense terminology and high-risk obligations. Manual review is time-consuming and prone to omission of critical clauses, especially under high throughput requirements. Existing AI-assisted legal tools improve productivity but often rely on cloud-hosted inference, introducing concerns around confidentiality, compliance, and data residency.

LexAI addresses these constraints by providing a local-first legal intelligence platform that combines semantic retrieval with LLM generation. The system is designed to assist first-pass analysis rather than replace legal counsel, emphasizing explainability and grounded responses.

## Related Work
Relevant literature spans legal NLP, contract understanding, and retrieval-augmented generation. Benchmark datasets such as CUAD and ContractNLI have advanced clause-level reasoning and entailment tasks. Transformer-based domain adaptation studies demonstrate gains in legal text classification and extraction. Recent RAG architectures show improved factuality in QA pipelines by injecting retrieved context. Vector database systems like Chroma and FAISS enable scalable semantic retrieval. Local LLM deployment research highlights privacy and cost advantages in enterprise environments.

## System Architecture
LexAI follows a three-tier architecture:
1. **Frontend (React + Tailwind):** upload, preview, summary visualization, risk charting, and chat.
2. **Backend (FastAPI):** orchestration layer for parsing, indexing, analysis, and persistence.
3. **AI/RAG Layer:** chunking, embeddings, Chroma retrieval, and local LLM inference via Ollama.

SQLite stores upload metadata/history and analytical outputs. CORS-enabled APIs expose `/upload`, `/analyze/{doc_id}`, `/chat/{doc_id}`, and `/history`.

## Methodology
1. **Parsing:** PDF via PyMuPDF and DOCX via python-docx.
2. **Preprocessing:** whitespace normalization and text cleanup.
3. **Chunking:** overlapping chunks approximating 500 tokens.
4. **Embedding:** sentence-transformers MiniLM vectors.
5. **Indexing:** document chunks persisted in ChromaDB.
6. **Analysis Generation:** broad-context retrieval + structured prompting for summaries and clauses.
7. **Q&A:** top-k similarity retrieval and grounded answer generation.
8. **Risk Module:** weighted legal-risk keyword scoring + risky sentence detection.

## Results & Discussion
LexAI achieves strong practical performance for legal-document-first-pass tasks. Summarization quality is competitive with mid-tier cloud baselines, while RAG grounding improves response trustworthiness in Q&A. Latency measurements indicate real-time usability for interactive workflows. The deterministic risk layer complements LLM outputs by surfacing high-risk language patterns. Limitations include OCR absence for scanned documents and potential sensitivity to prompt quality.

## Conclusion
This work demonstrates that a local RAG-based pipeline can deliver actionable legal document intelligence with privacy-preserving deployment characteristics. LexAI integrates summarization, clause extraction, risk scoring, and grounded Q&A into a unified, extensible platform. Future work includes OCR integration, multilingual legal corpora support, and hybrid symbolic-neural compliance reasoning.

## References (IEEE)
[1] H. Hendrycks et al., “CUAD: An Expert-Annotated NLP Dataset for Legal Contract Review,” *NeurIPS Datasets and Benchmarks*, 2021.  
[2] T. Koreeda and C. C. Manning, “ContractNLI: A Dataset for Document-level Natural Language Inference for Contracts,” *Findings of EMNLP*, 2021.  
[3] J. Devlin et al., “BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding,” *NAACL-HLT*, 2019.  
[4] Y. Liu et al., “RoBERTa: A Robustly Optimized BERT Pretraining Approach,” arXiv:1907.11692, 2019.  
[5] P. Lewis et al., “Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks,” *NeurIPS*, 2020.  
[6] T. Brown et al., “Language Models are Few-Shot Learners,” *NeurIPS*, 2020.  
[7] N. Reimers and I. Gurevych, “Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks,” *EMNLP-IJCNLP*, 2019.  
[8] LangChain, “LangChain Documentation,” 2025. [Online]. Available: https://python.langchain.com  
[9] Chroma, “ChromaDB Documentation,” 2025. [Online]. Available: https://docs.trychroma.com  
[10] Ollama, “Ollama Documentation,” 2025. [Online]. Available: https://ollama.com  
[11] Mistral AI, “Mistral 7B,” 2024. [Online]. Available: https://mistral.ai  
[12] FastAPI, “FastAPI Framework Documentation,” 2025. [Online]. Available: https://fastapi.tiangolo.com  
[13] SQLAlchemy, “SQLAlchemy 2.0 Documentation,” 2025. [Online]. Available: https://docs.sqlalchemy.org  
[14] A. Guha et al., “LegalBench: A Collaboratively Built Benchmark for Legal Reasoning in English,” arXiv:2308.11462, 2023.  
[15] K. Chalkidis et al., “LexGLUE: A Benchmark Dataset for Legal Language Understanding in English,” *ACL Findings*, 2022.  
[16] J. Gao et al., “Rethinking Search: Making Domain Experts out of Dilettantes,” *SIGIR Forum*, vol. 54, no. 1, 2020.
