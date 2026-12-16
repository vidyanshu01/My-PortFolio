interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-gradient-to-r from-sky-500/10 to-indigo-500/10 px-3 py-1">
        <span className="h-1.5 w-1.5 rounded-full bg-sky-500 dark:bg-sky-400" />
        <span className="text-[11px] font-semibold tracking-widest text-sky-700 uppercase dark:text-sky-300">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          {description}
        </p>
      ) : null}
    </div>
  );
}
