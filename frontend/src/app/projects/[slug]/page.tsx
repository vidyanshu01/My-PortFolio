import {
  ArrowLeft,
  CheckCircle2,
  Database,
  ExternalLink,
  Image as ImageIcon,
  Server,
  ShieldAlert,
  Star,
  Workflow,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AskProjectButton } from "@/components/projects/AskProjectButton";
import { ProjectArchitectureDiagram } from "@/components/projects/ProjectArchitectureDiagram";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { PROJECTS } from "@/data/portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found | Vidyanshu Kushawaha" };
  }
  return {
    title: `${project.title} — ${project.category}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-100"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Projects</span>
      </Link>

      {/* 1. Project Introduction & Links */}
      <header className="mt-8 border-b border-slate-200 pb-8 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-3">
          {project.isFlagship ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/15 px-2.5 py-0.5 text-xs font-semibold text-sky-700 dark:text-sky-300">
              <Star className="h-3 w-3 fill-current" />
              Flagship Project
            </span>
          ) : null}
          <span className="font-mono text-xs font-medium text-sky-700 uppercase dark:text-sky-400">
            {project.category}
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            Status: {project.status}
          </span>
        </div>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-slate-50">
          {project.title}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          {project.summary}
        </p>

        {/* 11 & 12. GitHub Repository & Live Demonstration Links */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.liveUrl ? (
            <Link
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-4 w-4" />
            </Link>
          ) : null}

          {project.apiUrl ? (
            <Link
              href={project.apiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Server className="h-4 w-4" />
              <span>Backend API</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          ) : null}

          {project.githubUrl ? (
            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub Repository</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <span
              title={project.githubPlaceholderNote}
              className="inline-flex items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-2 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-400"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>{project.githubPlaceholderNote || "Repository Private / In Progress"}</span>
            </span>
          )}

          <AskProjectButton projectTitle={project.title} />
        </div>
      </header>

      <div className="mt-10 space-y-12">
        {/* 2. Problem Being Solved & Solution */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d1424]">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-rose-600 uppercase dark:text-rose-400">
              Problem Being Solved
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.problemStatement}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d1424]">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              Engineering Solution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.solution}
            </p>
          </div>
        </section>

        {/* 3. System Architecture (Interactive) */}
        <section>
          <h2 className="mb-4 text-lg font-semibold text-slate-950 dark:text-slate-100">
            System Architecture
          </h2>
          <ProjectArchitectureDiagram
            nodes={project.architectureNodes}
            summary={project.architectureSummary}
          />
        </section>

        {/* 4. Technology Stack */}
        <section>
          <h2 className="text-lg font-semibold text-slate-950 dark:text-slate-100">
            Technology Stack
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-slate-800 dark:border-slate-800 dark:bg-[#0d1424] dark:text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* 5. Execution Workflow */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d1424]">
          <div className="flex items-center gap-2">
            <Workflow className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            <h2 className="text-base font-semibold text-slate-950 dark:text-slate-100">
              End-to-End Workflow
            </h2>
          </div>
          <ol className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            {project.workflowSteps.map((step, index) => (
              <li key={step} className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-sky-500/30 bg-sky-500/10 font-mono text-xs font-semibold text-sky-700 dark:text-sky-300">
                  {index + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* 6 & 7. Backend Implementation & Database Design */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d1424]">
            <div className="flex items-center gap-2">
              <Server className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <h2 className="text-base font-semibold text-slate-950 dark:text-slate-100">
                Backend Implementation
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.backendImplementation}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d1424]">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-indigo-500" />
              <h2 className="text-base font-semibold text-slate-950 dark:text-slate-100">
                Database &amp; Data Design
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.databaseDesign}
            </p>
          </div>
        </section>

        {/* 8. API & Interface Details */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d1424]">
          <h2 className="text-base font-semibold text-slate-950 dark:text-slate-100">
            API &amp; Runtime Details
          </h2>
          <ul className="mt-3 space-y-2 font-mono text-xs text-slate-700 sm:text-sm dark:text-slate-300">
            {project.apiDetails.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/70"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Key Features & My Technical Contributions */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d1424]">
            <h2 className="text-base font-semibold text-slate-950 dark:text-slate-100">
              Key Features
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d1424]">
            <h2 className="text-base font-semibold text-slate-950 dark:text-slate-100">
              My Technical Contributions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              {project.contributions.map((contribution) => (
                <li key={contribution} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                  <span>{contribution}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 10. Challenges and Solutions */}
        <section>
          <div className="mb-4 flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-amber-500" />
            <h2 className="text-lg font-semibold text-slate-950 dark:text-slate-100">
              Engineering Challenges &amp; Solutions
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {project.challengesAndSolutions.map((item) => (
              <div
                key={item.challenge}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d1424]"
              >
                <p className="font-mono text-[11px] font-semibold text-amber-600 uppercase dark:text-amber-400">
                  Challenge
                </p>
                <p className="mt-1.5 text-sm text-slate-800 dark:text-slate-200">
                  {item.challenge}
                </p>
                <p className="mt-4 font-mono text-[11px] font-semibold text-emerald-600 uppercase dark:text-emerald-400">
                  Solution
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.solution}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 9. Screenshots */}
        <section>
          <h2 className="mb-4 text-lg font-semibold text-slate-950 dark:text-slate-100">
            Project Screenshots
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {project.screenshots.map((shot) => (
              <div
                key={shot.title}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0d1424]"
              >
                <div className="flex aspect-video flex-col items-center justify-center border-b border-slate-200 bg-slate-100 p-6 text-center dark:border-slate-800 dark:bg-slate-900/70">
                  <ImageIcon className="h-8 w-8 text-slate-400 dark:text-slate-500" />
                  <p className="mt-2 font-mono text-xs font-medium text-slate-600 dark:text-slate-400">
                    {shot.title}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-500">
                    Drop verified PNG under frontend/public/projects/
                  </p>
                </div>
                <div className="p-4">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {shot.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
