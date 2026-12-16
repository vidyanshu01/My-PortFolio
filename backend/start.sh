#!/usr/bin/env sh
set -eu

echo "Running Alembic database migrations..."
alembic upgrade head

if [ -n "${GEMINI_API_KEY:-}" ] && [ "${GEMINI_API_KEY}" != "your_gemini_api_key_here" ]; then
  echo "Running idempotent knowledge base ingestion..."
  python -m app.rag.ingestion || echo "Warning: KB ingestion failed; continuing API startup."
elif [ -n "${OPENAI_API_KEY:-}" ]; then
  echo "Running idempotent knowledge base ingestion (OpenAI)..."
  python -m app.rag.ingestion || echo "Warning: KB ingestion failed; continuing API startup."
else
  echo "Skipping KB ingestion (no AI API key configured)."
fi

echo "Starting FastAPI server on port ${PORT:-8000}..."
exec uvicorn app.main:app --host 0.0.0.0 --port "${PORT:-8000}"
