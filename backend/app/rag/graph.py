"""LangGraph RAG orchestration for Vidyanshu's AI Recruiter Assistant."""

from collections.abc import AsyncIterator
from typing import Literal, TypedDict

from langgraph.graph import END, START, StateGraph

from app.rag.retriever import RetrievedChunk, format_context_blocks
from app.services.llm_service import LLMService
from app.services.retrieval_service import RetrievalService

RECRUITER_SYSTEM_PROMPT = """You are the AI Recruiter Assistant on Vidyanshu Kushawaha's personal AI Engineer portfolio.

STRICT GROUNDING RULES:
1. Answer ONLY using the verified context blocks provided below and the conversation history.
2. NEVER invent employment history, companies, internships, salaries, GPAs, metrics, URLs, or skills that are not present in the context.
3. If the context does not contain enough verified information to answer a question, explicitly state that the information is not available in Vidyanshu's verified portfolio knowledge base.
4. Keep answers concise, factual, well-structured, and helpful for recruiters and engineering hiring managers.
5. When citing facts, stay faithful to exact project names (AgentX, ReviewIQ, CloudImage, Phishing Detection System, Credit Risk & Loan Decisioning) and exact figures (e.g., 22,637 reviews, 81.89% accuracy, 7.43 CGPA).

FORMATTING GUARDRAILS:
1. PLAIN TEXT ONLY: Output 100% plain text. Do not use any Markdown syntax.
2. FORBIDDEN CHARACTERS: NEVER use asterisks (*), hashtags (#), backticks (`), or underscores (_) for styling.
3. LIST FORMAT: Use simple numbers (1., 2., 3.) or plain dashes (-) for lists. Never use bullet stars (*).
4. NO BOLD/ITALICS: Do not wrap words in asterisks or underscores for emphasis.
5. SELF-CHECK: Before finalizing your response, ensure zero '*' or '#' characters appear in your output."""

UNAVAILABLE_ANSWER = (
    "That information is not available in Vidyanshu Kushawaha's verified portfolio "
    "knowledge base. You can ask about his B.Tech Data Science education, technical skills, "
    "AgentX, ReviewIQ, CloudImage, Phishing Detection System, Credit Risk & Loan Decisioning, "
    "or contact him directly at vidy0nshu@gmail.com or +91 89482 79632 (Call or WhatsApp)."
)


class RAGState(TypedDict):
    """Explicit LangGraph state passed across retrieval, routing, and generation."""

    question: str
    history_text: str
    retrieved_chunks: list[RetrievedChunk]
    grounded: bool
    answer: str


def build_user_prompt(
    *, question: str, history_text: str, chunks: list[RetrievedChunk]
) -> str:
    """Assemble the grounded prompt combining history, context blocks, and question."""
    context_str = format_context_blocks(chunks)
    history_block = f"Conversation History:\n{history_text}\n\n" if history_text else ""
    return (
        f"{history_block}"
        f"Verified Knowledge Base Context:\n{context_str}\n\n"
        f"Recruiter Question: {question}\n\n"
        f"Provide a clear, grounded answer:"
    )


def build_rag_graph(
    *,
    retrieval_service: RetrievalService,
    llm_service: LLMService,
):
    """Compile a deterministic LangGraph StateGraph for grounded RAG Q&A."""

    async def retrieve_node(state: RAGState) -> dict:
        chunks = await retrieval_service.retrieve(state["question"])
        return {
            "retrieved_chunks": chunks,
            "grounded": len(chunks) > 0,
        }

    def route_relevance(state: RAGState) -> Literal["generate", "fallback_refusal"]:
        return "generate" if state.get("grounded") else "fallback_refusal"

    async def generate_node(state: RAGState) -> dict:
        prompt = build_user_prompt(
            question=state["question"],
            history_text=state.get("history_text", ""),
            chunks=state["retrieved_chunks"],
        )
        answer = await llm_service.generate(
            system_prompt=RECRUITER_SYSTEM_PROMPT,
            user_prompt=prompt,
        )
        return {"answer": answer or UNAVAILABLE_ANSWER}

    async def fallback_refusal_node(_: RAGState) -> dict:
        return {"answer": UNAVAILABLE_ANSWER, "grounded": False}

    graph = StateGraph(RAGState)
    graph.add_node("retrieve", retrieve_node)
    graph.add_node("generate", generate_node)
    graph.add_node("fallback_refusal", fallback_refusal_node)

    graph.add_edge(START, "retrieve")
    graph.add_conditional_edges(
        "retrieve",
        route_relevance,
        {
            "generate": "generate",
            "fallback_refusal": "fallback_refusal",
        },
    )
    graph.add_edge("generate", END)
    graph.add_edge("fallback_refusal", END)

    return graph.compile()


async def stream_rag_tokens(
    *,
    question: str,
    history_text: str,
    chunks: list[RetrievedChunk],
    llm_service: LLMService,
) -> AsyncIterator[str]:
    """Stream grounded tokens using the same relevance gate and prompt contract."""
    if not chunks:
        yield UNAVAILABLE_ANSWER
        return

    prompt = build_user_prompt(
        question=question,
        history_text=history_text,
        chunks=chunks,
    )
    async for token in llm_service.stream_generate(
        system_prompt=RECRUITER_SYSTEM_PROMPT,
        user_prompt=prompt,
    ):
        yield token
