import { Layers, Target, Workflow } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PERSONAL_INFO } from "@/data/portfolio";

const FOCUS_PILLARS = [
  {
    icon: Workflow,
    title: "Agentic AI & RAG Systems",
    text: "Designing grounded retrieval pipelines with LangGraph, PostgreSQL, and pgvector to minimize hallucinations.",
  },
  {
    icon: Layers,
    title: "Production Python Backends",
    text: "Building typed REST APIs with FastAPI, SQLAlchemy, Argon2/JWT auth, Docker, and cloud object storage.",
  },
  {
    icon: Target,
    title: "Applied ML & MLOps",
    text: "Shipping end-to-end NLP and tabular ML workflows with Scikit-learn, XGBoost, MLflow, and CI/CD pipelines.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="border-b border-slate-200/80 py-20 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering intelligence into reliable software"
          description="Grounded in Data Science fundamentals and driven by practical backend execution."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base lg:col-span-7 dark:text-slate-300">
            {PERSONAL_INFO.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="space-y-4 lg:col-span-5">
            {FOCUS_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0d1424]"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
