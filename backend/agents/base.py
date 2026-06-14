"""Base agent class with Gemini client and deterministic fallback support."""

import os
import json
from typing import Dict, Any, Optional


class BaseAgent:
    """Base class for all agents. Handles Gemini client lifecycle and fallback."""

    def __init__(self):
        self.api_key = os.getenv("GEMINI_API_KEY")
        self._client = None

    @property
    def client(self):
        if self._client is None and self.api_key:
            try:
                from google import genai
                self._client = genai.Client(api_key=self.api_key)
            except ImportError:
                pass
        return self._client

    @property
    def has_ai(self) -> bool:
        return self.client is not None and bool(self.api_key)

    def call_gemini(self, prompt: str, model: str = "gemini-2.0-flash") -> Optional[str]:
        """Call Gemini API. Returns None on failure (caller should use fallback)."""
        if not self.client:
            return None
        try:
            response = self.client.models.generate_content(
                model=model,
                contents=prompt,
                config={"response_mime_type": "application/json"},
            )
            return response.text
        except Exception as e:
            print(f"[{self.__class__.__name__}] Gemini call failed: {e}")
            return None

    def run(self, data: Dict[str, Any]) -> Dict[str, Any]:
        raise NotImplementedError("Subclasses must implement run()")
