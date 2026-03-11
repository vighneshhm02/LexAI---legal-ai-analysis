from __future__ import annotations

import json
from typing import Any, Dict

import requests


OLLAMA_URL = "http://localhost:11434/api/generate"
OLLAMA_MODEL = "mistral"


class LLMError(Exception):
    pass


def _extract_json(text: str) -> Dict[str, Any]:
    start = text.find("{")
    end = text.rfind("}")
    if start == -1 or end == -1 or end <= start:
        raise LLMError("Model response did not include valid JSON.")
    payload = text[start : end + 1]
    try:
        return json.loads(payload)
    except json.JSONDecodeError as error:
        raise LLMError(f"Invalid JSON returned by model: {error}") from error


def generate_text(prompt: str, temperature: float = 0.1) -> str:
    body = {
        "model": OLLAMA_MODEL,
        "prompt": prompt,
        "stream": False,
        "options": {"temperature": temperature},
    }
    try:
        response = requests.post(OLLAMA_URL, json=body, timeout=180)
    except requests.RequestException as error:
        raise LLMError("Could not connect to Ollama. Ensure Ollama is running at http://localhost:11434.") from error

    if response.status_code != 200:
        raise LLMError(f"Ollama request failed with status {response.status_code}: {response.text}")

    data = response.json()
    text = data.get("response", "").strip()
    if not text:
        raise LLMError("Ollama returned an empty response.")
    return text


def generate_analysis(context: str) -> Dict[str, Any]:
    prompt = f"""
You are a legal AI assistant. Analyze the legal document context below and return ONLY valid JSON.

Required JSON schema:
{{
  "summary_brief": "string",
  "summary_detailed": "string",
  "summary_expert": "string",
  "clauses": {{
    "payment_terms": "string",
    "termination": "string",
    "liability": "string",
    "confidentiality": "string",
    "governing_law": "string"
  }},
  "risk_explanation": "string"
}}

Rules:
- Keep factual statements only from provided context.
- If a clause is missing, return "Not explicitly stated in document.".
- Do not include markdown.

Context:
{context}
"""
    raw = generate_text(prompt)
    return _extract_json(raw)


def generate_chat_answer(question: str, context: str) -> Dict[str, Any]:
    prompt = f"""
You answer legal-document questions ONLY from the given context.
If answer is not in context, say: "The document does not provide that information."
Return ONLY JSON in this format:
{{
  "answer": "string",
  "confidence": 0
}}

Question: {question}

Context:
{context}
"""
    raw = generate_text(prompt, temperature=0.0)
    data = _extract_json(raw)
    if "answer" not in data:
        data["answer"] = "The document does not provide that information."
    if "confidence" not in data:
        data["confidence"] = 50
    return data
