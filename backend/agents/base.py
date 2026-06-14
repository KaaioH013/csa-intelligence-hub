"""Base agent class with Gemini REST API and deterministic fallback support."""

import os
import json
import httpx
from typing import Dict, Any, Optional


class BaseAgent:
    """Base class for all agents. Handles Gemini REST API calls and fallback."""

    def __init__(self):
        self.api_key = os.getenv("GEMINI_API_KEY")

    @property
    def has_ai(self) -> bool:
        return bool(self.api_key)

    def call_gemini(self, prompt: str, model: str = "gemini-2.5-flash") -> Optional[str]:
        """Call Gemini REST API. Returns None on failure (caller should use fallback)."""
        if not self.api_key:
            return None
        try:
            url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
            body = {
                "contents": [{"parts": [{"text": prompt}]}],
                "generationConfig": {"responseMimeType": "application/json"},
            }
            response = httpx.post(
                url,
                headers={
                    "Content-Type": "application/json",
                    "X-goog-api-key": self.api_key,
                },
                json=body,
                timeout=30,
            )
            if response.status_code != 200:
                print(f"[{self.__class__.__name__}] Gemini error {response.status_code}: {response.text[:200]}")
                return None
            data = response.json()
            return data["candidates"][0]["content"]["parts"][0]["text"]
        except Exception as e:
            print(f"[{self.__class__.__name__}] Gemini call failed: {e}")
            return None

    def run(self, data: Dict[str, Any]) -> Dict[str, Any]:
        raise NotImplementedError("Subclasses must implement run()")
