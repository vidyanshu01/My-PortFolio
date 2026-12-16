"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Database,
  FileDown,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useChatDrawer } from "@/components/chat/ChatContext";
import { AiSparkIcon, GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { PERSONAL_INFO } from "@/data/portfolio";

export function HeroSection() {
  const { openChat } = useChatDrawer();

  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-grid-pattern py-20 sm:py-28 dark:border-slate-800/80">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-sky-500/10 via-transparent to-transparent dark:from-sky-500/10"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300">
            <MapPin className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            <span>{PERSONAL_INFO.location}</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl dark:text-slate-50">
            {PERSONAL_INFO.name}
          </h1>

          <p className="mt-4 font-mono text-sm font-medium text-sky-700 sm:text-base dark:text-sky-400">
            {PERSONAL_INFO.roleHeadline}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {PERSONAL_INFO.heroIntro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <FileDown className="h-4 w-4" />
              <span>Download Resume</span>
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white/60 px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-slate-600 dark:text-slate-400">
            <Link
              href={PERSONAL_INFO.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-slate-950 dark:hover:text-slate-100"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </Link>

            <Link
              href={PERSONAL_INFO.linkedinProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-slate-950 dark:hover:text-slate-100"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </Link>

            <button
              type="button"
              onClick={() => openChat("Tell me about Vidyanshu.")}
              className="inline-flex items-center gap-2 font-medium text-sky-600 transition-colors hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300"
            >
              <AiSparkIcon className="h-4 w-4" />
              <span>Chat with Vidyanshu AI →</span>
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-sm dark:border-slate-800 dark:bg-[#0d1424]/95">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                <span className="font-mono text-xs font-medium text-slate-700 dark:text-slate-300">
                  SYSTEM_PROFILE.json
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Open to AI Roles
              </span>
            </div>

            <div className="mt-5 space-y-4 font-mono text-xs">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <Cpu className="h-3.5 w-3.5 text-sky-500" />
                  <span>PRIMARY_FOCUS</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                  Agentic AI, RAG Pipelines &amp; LLM Apps
                </p>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <Database className="h-3.5 w-3.5 text-indigo-500" />
                  <span>CORE_BACKEND_STACK</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                  Python · FastAPI · PostgreSQL · pgvector · Docker
                </p>
              </div>

              <div className="rounded-xl border border-sky-500/20 bg-sky-500/5 p-3.5">
                <p className="text-slate-600 dark:text-slate-300">
                  Have a recruiter question? Query my verified projects, skills, and architecture interactively.
                </p>
                <button
                  type="button"
                  onClick={() => openChat()}
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
                >
                  <AiSparkIcon className="h-3.5 w-3.5" />
                  <span>Chat with Vidyanshu AI</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
