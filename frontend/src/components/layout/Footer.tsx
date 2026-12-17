import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import {
  GitHubIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/ui/SocialIcons";
import { PERSONAL_INFO } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="no-print border-t border-slate-200 bg-white/60 py-10 dark:border-slate-800/80 dark:bg-[#070b14]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {PERSONAL_INFO.name}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            {PERSONAL_INFO.roleHeadline}
          </p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-500">
            © 2026 {PERSONAL_INFO.name}. Built with Next.js, FastAPI, PostgreSQL &amp; pgvector.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={PERSONAL_INFO.githubProfile}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-950 dark:border-slate-800 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-100"
          >
            <GitHubIcon className="h-4 w-4" />
          </Link>
          <Link
            href={PERSONAL_INFO.linkedinProfile}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-950 dark:border-slate-800 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-100"
          >
            <LinkedInIcon className="h-4 w-4" />
          </Link>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Send email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-950 dark:border-slate-800 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-100"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={`tel:${PERSONAL_INFO.phone}`}
            aria-label="Call phone number"
            title={`Call ${PERSONAL_INFO.phoneDisplay}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-950 dark:border-slate-800 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-100"
          >
            <Phone className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title={`WhatsApp ${PERSONAL_INFO.phoneDisplay}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-emerald-500/40 dark:hover:text-emerald-400"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
