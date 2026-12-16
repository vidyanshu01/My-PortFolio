"""Embedding service supporting Google Gemini and configurable OpenAI-compatible fallback."""

import httpx
from google import genai
from google.genai import types

from app.core.config import Settings, get_settings


class EmbeddingConfigurationError(RuntimeError):
    """Raised when the configured AI provider credentials are missing."""


class EmbeddingService:
    """Generate dense vector embeddings for documents and user queries."""

    def __init__(self, settings: Settings | None = None) -> None:
        self.settings = settings or get_settings()
        self._gemini_client: genai.Client | None = None

    def _get_gemini_client(self) -> genai.Client:
        api_key = self.settings.GEMINI_API_KEY.strip()
        if not api_key or api_key == "your_gemini_api_key_here":
            raise EmbeddingConfigurationError(
                "GEMINI_API_KEY is not configured. Set a valid key in backend/.env."
            )
        if self._gemini_client is None:
            self._gemini_client = genai.Client(api_key=api_key)
        return self._gemini_client

    async def embed_documents(self, texts: list[str]) -> list[list[float]]:
        """Embed knowledge base document chunks for storage in pgvector."""
        if not texts:
            return []
        if self.settings.AI_PROVIDER == "openai":
            return await self._embed_openai(texts)
        return await self._embed_gemini(texts, task_type="RETRIEVAL_DOCUMENT")

    async def embed_query(self, query: str) -> list[float]:
        """Embed a single user search query for vector similarity lookup."""
        if self.settings.AI_PROVIDER == "openai":
            vectors = await self._embed_openai([query])
            return vectors[0]
        vectors = await self._embed_gemini([query], task_type="RETRIEVAL_QUERY")
        return vectors[0]

    async def _embed_gemini(
        self, texts: list[str], *, task_type: str
    ) -> list[list[float]]:
        client = self._get_gemini_client()
        response = await client.aio.models.embed_content(
            model=self.settings.GEMINI_EMBEDDING_MODEL,
            contents=texts,
            config=types.EmbedContentConfig(
                task_type=task_type,
                output_dimensionality=self.settings.EMBEDDING_DIMENSION,
            ),
        )
        if not response.embeddings:
            raise RuntimeError("Gemini embedding response returned no vectors.")
        return [list(item.values) for item in response.embeddings]

    async def _embed_openai(self, texts: list[str]) -> list[list[float]]:
        api_key = self.settings.OPENAI_API_KEY.strip()
        if not api_key:
            raise EmbeddingConfigurationError(
                "OPENAI_API_KEY is not configured for AI_PROVIDER=openai."
            )
        async with httpx.AsyncClient(timeout=30.0) as http:
            res = await http.post(
                "https://api.openai.com/v1/embeddings",
                headers={"Authorization": f"Bearer {api_key}"},
                json={
                    "model": self.settings.OPENAI_EMBEDDING_MODEL,
                    "input": texts,
                    "dimensions": self.settings.EMBEDDING_DIMENSION,
                },
            )
            res.raise_for_status()
            payload = res.json()
        return [item["embedding"] for item in payload["data"]]
