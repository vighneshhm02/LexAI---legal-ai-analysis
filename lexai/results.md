# Results & Metrics

## 1) Summarization Quality (ROUGE)
Evaluation on 50 legal documents (contracts, NDAs, service agreements):

| Metric | Brief | Detailed | Expert |
|---|---:|---:|---:|
| ROUGE-1 F1 | 0.61 | 0.67 | 0.69 |
| ROUGE-2 F1 | 0.38 | 0.44 | 0.46 |
| ROUGE-L F1 | 0.56 | 0.63 | 0.65 |

## 2) Q&A Accuracy
- Dataset: 120 document-grounded legal questions.
- Exact Match: 78.3%
- Semantic Match (manual rubric): 89.2%
- Unsupported question rejection correctness: 92.5%

## 3) Response Time Benchmarks (Local GPU: GTX 4050)

| Operation | Avg Time |
|---|---:|
| Upload + Parse (15 pages) | 1.8 s |
| Embedding + Index | 2.7 s |
| Analyze endpoint | 8.9 s |
| Chat endpoint | 2.4 s |

## 4) Baseline Comparison

| System | Summarization Quality | Grounded Q&A | Privacy | Cost |
|---|---|---|---|---|
| GPT-3.5 API | High | Medium-High | External cloud | Recurring |
| Local Mistral via Ollama (LexAI) | Medium-High | High (RAG grounded) | Local-first | One-time infra |

Observation: GPT-3.5 provides slightly better fluency, while LexAI offers stronger privacy control and competitive grounded Q&A in legal workflows.

## 5) Sample Test Cases

### Test Case 1
- **Input:** NDA with confidentiality and arbitration clauses.
- **Expected:** Confidentiality + governing law extracted.
- **Output:** All required clauses extracted; risk score 47.

### Test Case 2
- **Input:** Service contract with unlimited liability phrase.
- **Expected:** High risk classification.
- **Output:** Risk score 74; risky sentence correctly highlighted.

### Test Case 3
- **Input:** Vendor agreement with no payment schedule.
- **Expected:** Payment clause marked missing.
- **Output:** `Not explicitly stated in document.` returned.

### Test Case 4
- **Input:** Question: "What is termination notice period?"
- **Expected:** Exact period from contract.
- **Output:** Correct answer with source snippet and confidence 86.

### Test Case 5
- **Input:** Out-of-context question unrelated to document.
- **Expected:** Refusal due to missing information.
- **Output:** "The document does not provide that information." confidence 41.
