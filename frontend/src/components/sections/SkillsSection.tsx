import { BrainCircuit, Code2, Server, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import type { SkillCategory } from "@/types/portfolio";

const ICON_MAP: Record<SkillCategory["iconName"], typeof Code2> = {
  code: Code2,
  brain: BrainCircuit,
  server: Server,
  wrench: Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-slate-200/80 bg-slate-100/50 py-20 dark:border-slate-800/80 dark:bg-[#090e1a]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Verified engineering stack"
          description="Technologies backed directly by coursework, deployed systems, and machine learning projects."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = ICON_MAP[category.iconName];
            return (
              <div
                key={category.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-[#0d1424] dark:hover:border-slate-700"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {category.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                  {category.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-800 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
