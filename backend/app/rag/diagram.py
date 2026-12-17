"""Architecture diagram resolver and AI diagram designer for chat explanations."""

import json
import logging
import re

from app.database.seed import SEED_PROJECTS
from app.rag.retriever import RetrievedChunk, format_context_blocks
from app.schemas.chat import ArchitectureDiagramOut, DiagramNodeOut
from app.services.llm_service import LLMService

logger = logging.getLogger(__name__)

_DIAGRAM_INTENT_RE = re.compile(
    r"\b(architecture|diagram|flowchart|flow\s*chart|workflow|pipeline|"
    r"system\s*design|design|structure|topology)\b|how\s+does\s+.+\s+work",
    re.IGNORECASE,
)

_PROJECT_ALIASES: dict[str, tuple[str, ...]] = {
    "agentx": ("agentx", "agent x"),
    "reviewiq": ("reviewiq", "review iq"),
    "cloudimage": ("cloudimage", "cloud image", "cloud-image-processor"),
    "phishing-detection": ("phishing", "networksecurity", "malicious url"),
    "credit-risk-loan-decisioning": ("credit risk", "loan decision", "credit-risk"),
}

_DIAGRAM_DESIGNER_SYSTEM_PROMPT = """You are a senior software architect creating a clean flow diagram in JSON.

RULES:
1. Output ONLY valid JSON — no markdown, no explanation, no backticks.
2. Schema:
   {
     "title": "Short Architecture Title",
     "summary": "One concise sentence describing the flow.",
     "nodes": [
       {"id": "step1", "label": "Short Node Name", "sublabel": "Tech or Role"}
     ]
   }
3. Provide 3 to 6 ordered nodes representing the actual architecture flow.
4. Use ONLY verified technologies and facts present in the provided context and answer. Never invent components or services."""


def should_include_diagram(question: str) -> bool:
    """Return True if the recruiter question asks about architecture, flow, or design."""
    return bool(_DIAGRAM_INTENT_RE.search(question))


def find_verified_project_diagram(question: str) -> ArchitectureDiagramOut | None:
    """Match a known portfolio project and return its verified architecture diagram."""
    lowered = question.lower()
    for slug, aliases in _PROJECT_ALIASES.items():
        if any(alias in lowered for alias in aliases):
            project = next((p for p in SEED_PROJECTS if p["slug"] == slug), None)
            if project is None:
                continue
            nodes = [DiagramNodeOut(**node) for node in project["architecture_nodes"]]
            return ArchitectureDiagramOut(
                title=f"{project['title']} System Architecture",
                summary=project["architecture_summary"],
                designed_by_ai=False,
                nodes=nodes,
            )
    return None


def _extract_json_object(raw_text: str) -> dict:
    """Parse JSON safely even if wrapped in code fences or whitespace."""
    cleaned = raw_text.strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
        cleaned = re.sub(r"\s*```$", "", cleaned)
    start = cleaned.find("{")
    end = cleaned.rfind("}")
    if start != -1 and end != -1 and end > start:
        cleaned = cleaned[start : end + 1]
    return json.loads(cleaned)


async def design_diagram_with_ai(
    *,
    question: str,
    answer: str,
    chunks: list[RetrievedChunk],
    llm_service: LLMService,
) -> ArchitectureDiagramOut | None:
    """Use the LLM to design a structured architecture diagram from grounded context."""
    context_text = format_context_blocks(chunks)
    prompt = (
        f"Verified Context:\n{context_text}\n\n"
        f"Question: {question}\n"
        f"Grounded Answer:\n{answer}\n\n"
        "Return the JSON architecture diagram object now:"
    )
    try:
        raw = await llm_service.generate(
            system_prompt=_DIAGRAM_DESIGNER_SYSTEM_PROMPT,
            user_prompt=prompt,
        )
        parsed = _extract_json_object(raw)
        diagram = ArchitectureDiagramOut.model_validate(
            {
                "title": parsed.get("title", "Architecture Flow"),
                "summary": parsed.get("summary", ""),
                "designed_by_ai": True,
                "nodes": parsed.get("nodes", []),
            }
        )
        return diagram
    except Exception as exc:
        logger.warning("AI diagram generation skipped due to parse/validation error: %s", exc)
        return None


async def resolve_architecture_diagram(
    *,
    question: str,
    answer: str,
    grounded: bool,
    chunks: list[RetrievedChunk],
    llm_service: LLMService,
) -> ArchitectureDiagramOut | None:
    """Return a verified project diagram or dynamically design one via AI when relevant."""
    if not grounded or not should_include_diagram(question):
        return None

    verified = find_verified_project_diagram(question)
    if verified is not None:
        return verified

    return await design_diagram_with_ai(
        question=question,
        answer=answer,
        chunks=chunks,
        llm_service=llm_service,
    )
