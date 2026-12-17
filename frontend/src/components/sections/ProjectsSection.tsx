"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROJECTS } from "@/data/portfolio";

const FILTERS = [
  { id: "all", label: "All Projects (5)" },
  { id: "ai", label: "Agentic AI & RAG" },
  { id: "ml", label: "ML, NLP & MLOps" },
  { id: "backend", label: "Backend & Cloud" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

function matchesFilter(category: string, filter: FilterId): boolean {
  if (filter === "all") return true;
  const lower = category.toLowerCase();
  if (filter === "ai") return lower.includes("agentic") || lower.includes("rag");
  if (filter === "ml") return lower.includes("machine learning") || lower.includes("nlp");
  if (filter === "backend") return lower.includes("backend");
  return true;
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const filteredProjects = PROJECTS.filter((p) =>
    matchesFilter(p.category, activeFilter)
  );

  return (
    <section id="projects" className="border-b border-slate-200/80 py-20 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Projects"
            title="Selected engineering work"
            description="Click any project to inspect its problem statement, interactive architecture diagram, backend/database design, and live deployments."
          />

          <div className="mb-10 flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-sky-500/40 bg-sky-500/15 text-sky-700 dark:text-sky-300"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-700"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featuredSpan={Boolean(project.isFlagship && activeFilter === "all")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
