import { Award, ExternalLink, Milestone } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CERTIFICATIONS, JOURNEY_MILESTONES } from "@/data/portfolio";

export function JourneySection() {
  return (
    <section id="journey" className="border-b border-slate-200/80 py-20 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="My Engineering Journey"
          title="Learning milestones & technical growth"
          description="An authentic progression from Data Science fundamentals to deployed backends and Agentic AI architectures."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            {JOURNEY_MILESTONES.map((item, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d1424]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-sky-700 dark:text-sky-400">
                    <Milestone className="h-3.5 w-3.5" />
                    {item.period}
                  </span>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                    {item.type}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-semibold text-slate-950 dark:text-slate-100">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {item.organization}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d1424]">
              <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4 dark:border-slate-800">
                <Award className="h-5 w-5 text-sky-600 dark:text-sky-400" />
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Courses &amp; Certifications
                </h3>
              </div>

              <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.title} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {cert.certificateUrl ? (
                          <Link
                            href={cert.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-600 dark:hover:text-sky-400"
                          >
                            <span>{cert.title}</span>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-sky-500" />
                          </Link>
                        ) : (
                          cert.title
                        )}
                      </p>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{cert.issuer}</span>
                      <div className="flex items-center gap-2.5">
                        {cert.certificateUrl ? (
                          <Link
                            href={cert.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-sky-600 hover:underline dark:text-sky-400"
                          >
                            View Certificate
                          </Link>
                        ) : (
                          <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500">
                            Resume Verified
                          </span>
                        )}
                        <span className="font-mono">{cert.date}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
