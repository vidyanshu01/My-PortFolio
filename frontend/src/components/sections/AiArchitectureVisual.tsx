"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useChatDrawer } from "@/components/chat/ChatContext";
import { AiSparkIcon } from "@/components/ui/SocialIcons";

interface VisualNode {
  id: string;
  label: string;
  x: number;
  y: number;
  summary: string;
  stack: string;
}

const AI_NODES: VisualNode[] = [
  {
    id: "ingest",
    label: "Ingestion",
    x: 68,
    y: 52,
    summary: "Cleans and chunks structured & unstructured documents for retrieval.",
    stack: "Python · Markdown · Pillow",
  },
  {
    id: "vector",
    label: "pgvector",
    x: 212,
    y: 44,
    summary: "Stores dense embeddings alongside relational metadata in PostgreSQL.",
    stack: "PostgreSQL · pgvector HNSW",
  },
  {
    id: "agent",
    label: "LangGraph",
    x: 140,
    y: 122,
    summary: "Orchestrates retrieval, relevance checks, and grounded reasoning steps.",
    stack: "LangGraph · Gemini · RAG",
  },
  {
    id: "api",
    label: "FastAPI",
    x: 68,
    y: 196,
    summary: "Serves validated, rate-limited REST and SSE streaming endpoints.",
    stack: "FastAPI · Pydantic · SQLAlchemy",
  },
  {
    id: "ml",
    label: "ML Pipelines",
    x: 212,
    y: 196,
    summary: "Trains, evaluates, and tracks classification and NLP models reliably.",
    stack: "Scikit-learn · XGBoost · MLflow",
  },
];

const EDGES: [string, string][] = [
  ["ingest", "vector"],
  ["ingest", "agent"],
  ["vector", "agent"],
  ["agent", "api"],
  ["agent", "ml"],
  ["api", "ml"],
];

export function AiArchitectureVisual() {
  const [activeId, setActiveId] = useState<string>("agent");
  const { openChat } = useChatDrawer();

  const activeNode =
    AI_NODES.find((node) => node.id === activeId) ?? AI_NODES[2];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-sm dark:border-slate-800 dark:bg-[#0d1424]/95">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-400">
            AI Engineering Topology
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Select any node to inspect core architecture areas
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Open to AI Roles
        </span>
      </div>

      <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-[#080d19]">
        <svg
          viewBox="0 0 280 242"
          className="h-52 w-full"
          role="img"
          aria-label="Interactive AI Engineering architecture node graph"
        >
          {EDGES.map(([fromId, toId]) => {
            const from = AI_NODES.find((n) => n.id === fromId);
            const to = AI_NODES.find((n) => n.id === toId);
            if (!from || !to) return null;
            const highlighted =
              from.id === activeNode.id || to.id === activeNode.id;
            return (
              <line
                key={`${fromId}-${toId}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={highlighted ? "#38bdf8" : "#64748b"}
                strokeOpacity={highlighted ? 0.75 : 0.28}
                strokeWidth={highlighted ? 2 : 1.2}
                strokeDasharray={highlighted ? undefined : "4 4"}
              />
            );
          })}

          {AI_NODES.map((node) => {
            const isSelected = node.id === activeNode.id;
            return (
              <g
                key={node.id}
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => setActiveId(node.id)}
                className="cursor-pointer"
              >
                {isSelected ? (
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r={25}
                    fill="#38bdf8"
                    fillOpacity={0.14}
                    initial={{ scale: 0.9 }}
                    animate={{ scale: [0.95, 1.06, 0.95] }}
                    transition={{ duration: 2.6, repeat: Infinity }}
                  />
                ) : null}

                <circle
                  cx={node.x}
                  cy={node.y}
                  r={18}
                  fill={isSelected ? "#0ea5e9" : "#0f172a"}
                  stroke={isSelected ? "#7dd3fc" : "#334155"}
                  strokeWidth={isSelected ? 2 : 1.5}
                />
                <text
                  x={node.x}
                  y={node.y + 32}
                  textAnchor="middle"
                  className="fill-slate-700 text-[10px] font-semibold dark:fill-slate-300"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {activeNode.label}
          </p>
          <span className="font-mono text-[11px] text-sky-700 dark:text-sky-400">
            {activeNode.stack}
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {activeNode.summary}
        </p>
      </div>

      <button
        type="button"
        onClick={() => openChat()}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
      >
        <AiSparkIcon className="h-3.5 w-3.5" />
        <span>Chat with Vidyanshu AI</span>
      </button>
    </div>
  );
}
