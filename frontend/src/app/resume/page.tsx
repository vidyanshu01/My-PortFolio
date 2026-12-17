import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PrintResumeButton } from "@/components/resume/PrintResumeButton";
import {
  CERTIFICATIONS,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Resume | Vidyanshu Kushawaha",
  description:
    "ATS-friendly printable resume for Vidyanshu Kushawaha — AI Engineer, Agentic AI Developer, Machine Learning & Python Backend.",
};

export default function ResumePage() {
  const { education } = PERSONAL_INFO;
  const featuredProjects = PROJECTS.filter(
    (p) => p.slug === "reviewiq" || p.slug === "cloudimage" || p.slug === "agentx"
  );

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-100"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>
        <PrintResumeButton />
      </div>

      <article className="rounded-2xl border border-slate-200 bg-white p-8 text-slate-900 shadow-xs sm:p-10 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">
        <header className="border-b border-slate-200 pb-5 text-center dark:border-slate-800">
          <h1 className="text-2xl font-bold tracking-tight uppercase sm:text-3xl">
            {PERSONAL_INFO.name}
          </h1>
          <p className="mt-1.5 text-sm font-medium text-sky-700 dark:text-sky-400">
            {PERSONAL_INFO.roleHeadline}
          </p>
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
            {PERSONAL_INFO.location} · {PERSONAL_INFO.phoneDisplay} · {PERSONAL_INFO.email} ·{" "}
            linkedin.com/in/vidyanshu-kushawaha-551a6a2a7 · github.com/vidyanshu01
          </p>
        </header>

        <section className="mt-6">
          <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider uppercase dark:border-slate-800">
            Summary
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
            {PERSONAL_INFO.heroIntro}
          </p>
        </section>

        <section className="mt-6">
          <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider uppercase dark:border-slate-800">
            Education
          </h2>
          <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2 text-xs sm:text-sm">
            <div>
              <p className="font-semibold">{education.institution}</p>
              <p className="text-slate-600 dark:text-slate-400">
                {education.degree} — {education.field} ({education.specialization}) ·{" "}
                {education.university}
              </p>
            </div>
            <div className="font-mono text-xs sm:text-right">
              <p>{education.duration}</p>
              <p className="font-semibold">CGPA: {education.cgpa}</p>
            </div>
          </div>
        </section>

        <section className="mt-6">
          <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider uppercase dark:border-slate-800">
            Technical Skills
          </h2>
          <div className="mt-2.5 space-y-1.5 text-xs sm:text-sm">
            {SKILL_CATEGORIES.map((cat) => (
              <p key={cat.id}>
                <span className="font-semibold">{cat.title}:</span>{" "}
                <span className="text-slate-700 dark:text-slate-300">
                  {cat.skills.join(", ")}
                </span>
              </p>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider uppercase dark:border-slate-800">
            Key Projects
          </h2>
          <div className="mt-3 space-y-4">
            {featuredProjects.map((project) => (
              <div key={project.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold">
                    {project.title} — {project.category}
                  </h3>
                  <span className="font-mono text-[11px] text-slate-500">
                    {project.technologies.slice(0, 5).join(" · ")}
                  </span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-slate-700 dark:text-slate-300">
                  {project.contributions.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider uppercase dark:border-slate-800">
            Certifications
          </h2>
          <ul className="mt-2.5 list-disc space-y-1 pl-5 text-xs text-slate-700 dark:text-slate-300">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.title}>
                {cert.certificateUrl ? (
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium underline-offset-2 hover:underline"
                  >
                    {cert.title}
                  </a>
                ) : (
                  <span className="font-medium">{cert.title}</span>
                )}{" "}
                — {cert.issuer} ({cert.date})
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
