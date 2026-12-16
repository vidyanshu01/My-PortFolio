"""LLM generation service supporting Google Gemini and OpenAI-compatible fallback."""

from collections.abc import AsyncIterator

import httpx
from google import genai
from google.genai import types

from app.core.config import Settings, get_settings


class LLMConfigurationError(RuntimeError):
    """Raised when the configured LLM provider credentials are missing."""


class LLMService:
    """Generate grounded chat completions and token streams."""

    def __init__(self, settings: Settings | None = None) -> None:
        self.settings = settings or get_settings()
        self._gemini_client: genai.Client | None = None

    def _get_gemini_client(self) -> genai.Client:
        api_key = self.settings.GEMINI_API_KEY.strip()
        if not api_key or api_key == "your_gemini_api_key_here":
            raise LLMConfigurationError(
                "GEMINI_API_KEY is not configured. Set a valid key in backend/.env."
            )
        if self._gemini_client is None:
            self._gemini_client = genai.Client(api_key=api_key)
        return self._gemini_client

    async def generate(self, *, system_prompt: str, user_prompt: str) -> str:
        """Generate a complete grounded response."""
        if self.settings.AI_PROVIDER == "openai":
            return await self._generate_openai(
                system_prompt=system_prompt, user_prompt=user_prompt
            )
        client = self._get_gemini_client()
        response = await client.aio.models.generate_content(
            model=self.settings.GEMINI_CHAT_MODEL,
            contents=user_prompt,
            config=types.GenerateContentConfig(
                system_instruction=system_prompt,
                temperature=0.2,
                max_output_tokens=700,
            ),
        )
        return (response.text or "").strip()

    async def stream_generate(
        self, *, system_prompt: str, user_prompt: str
    ) -> AsyncIterator[str]:
        """Yield response text chunks as they arrive from the LLM."""
        if self.settings.AI_PROVIDER == "openai":
            full = await self._generate_openai(
                system_prompt=system_prompt, user_prompt=user_prompt
            )
            yield full
            return

        client = self._get_gemini_client()
        stream = await client.aio.models.generate_content_stream(
            model=self.settings.GEMINI_CHAT_MODEL,
            contents=user_prompt,
            config=types.GenerateContentConfig(
                system_instruction=system_prompt,
                temperature=0.2,
                max_output_tokens=700,
            ),
        )
        async for chunk in stream:
            if chunk.text:
                yield chunk.text

    async def _generate_openai(self, *, system_prompt: str, user_prompt: str) -> str:
        api_key = self.settings.OPENAI_API_KEY.strip()
        if not api_key:
            raise LLMConfigurationError(
                "OPENAI_API_KEY is not configured for AI_PROVIDER=openai."
            )
        async with httpx.AsyncClient(timeout=45.0) as http:
            res = await http.post(
                "https://api.openai.com/v1/chat/completions",
                headers={"Authorization": f"Bearer {api_key}"},
                json={
                    "model": self.settings.OPENAI_CHAT_MODEL,
                    "temperature": 0.2,
                    "max_tokens": 700,
                    "messages": [
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_prompt},
                    ],
                },
            )
            res.raise_for_status()
            payload = res.json()
        return payload["choices"][0]["message"]["content"].strip()
