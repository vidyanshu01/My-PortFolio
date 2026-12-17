import { ArrowUpRight, ExternalLink, Layers, Star } from "lucide-react";
import Link from "next/link";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import type { ProjectItem } from "@/types/portfolio";

const STATUS_STYLES: Record<ProjectItem["status"], string> = {
  Live: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  "In Development":
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  Completed:
    "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
};

interface ProjectCardProps {
  project: ProjectItem;
  featuredSpan?: boolean;
}

export function ProjectCard({ project, featuredSpan = false }: ProjectCardProps) {
  return (
    <article
      className={`group flex h-full flex-col justify-between rounded-2xl border bg-white p-6 transition-all dark:bg-[#0d1424] ${
        project.isFlagship
          ? "border-sky-500/40 shadow-sm hover:border-sky-400"
          : "border-slate-200 hover:border-sky-500/40 dark:border-slate-800 dark:hover:border-sky-500/40"
      } ${featuredSpan ? "md:col-span-2" : ""}`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {project.isFlagship ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                <Star className="h-3 w-3 fill-current" />
                Flagship Project
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <Layers className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              {project.category}
            </span>
          </div>

          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${STATUS_STYLES[project.status]}`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-semibold text-slate-950 transition-colors group-hover:text-sky-600 dark:text-slate-100 dark:group-hover:text-sky-400">
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.summary}
        </p>

        <ul
          className={`mt-4 gap-1.5 text-xs text-slate-600 dark:text-slate-400 ${
            featuredSpan ? "grid sm:grid-cols-2" : "space-y-1.5"
          }`}
        >
          {project.features.slice(0, featuredSpan ? 4 : 3).map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 7).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 7 ? (
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              +{project.technologies.length - 7}
            </span>
          ) : null}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-600 hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300"
          >
            <span>Architecture &amp; Details</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <div className="flex items-center gap-3">
            {project.githubUrl ? (
              <Link
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-100"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </Link>
            ) : null}

            {project.liveUrl ? (
              <Link
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:underline dark:text-emerald-400"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
