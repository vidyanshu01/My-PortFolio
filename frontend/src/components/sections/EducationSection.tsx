import { GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PERSONAL_INFO } from "@/data/portfolio";

export function EducationSection() {
  const { education } = PERSONAL_INFO;

  return (
    <section
      id="education"
      className="border-b border-slate-200/80 bg-slate-100/50 py-20 dark:border-slate-800/80 dark:bg-[#090e1a]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation"
          description="Undergraduate engineering specialization in Data Science and Computer Science."
        />

        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0d1424]">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-400">
                <GraduationCap className="h-6 w-6" />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-950 sm:text-xl dark:text-slate-100">
                  {education.degree} in {education.field}
                </h3>
                <p className="mt-1 font-mono text-xs font-medium text-sky-700 sm:text-sm dark:text-sky-400">
                  Specialization: {education.specialization}
                </p>
                <p className="mt-3 text-sm font-medium text-slate-800 dark:text-slate-200">
                  {education.institution} ({education.campusLocation})
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {education.university}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 sm:flex-col sm:items-end">
              <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                {education.duration}
              </span>
              <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                CGPA: {education.cgpa}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
