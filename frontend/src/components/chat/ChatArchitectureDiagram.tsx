import { ArrowDown, GitFork } from "lucide-react";
import type { ChatArchitectureDiagram as ChatDiagramType } from "@/lib/api";

export function ChatArchitectureDiagram({
  diagram,
}: {
  diagram: ChatDiagramType;
}) {
  return (
    <div className="mt-3 rounded-xl border border-sky-500/25 bg-white p-3.5 dark:border-sky-500/25 dark:bg-[#080e1c]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5 dark:border-slate-800">
        <div className="flex items-center gap-1.5">
          <GitFork className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
            {diagram.title}
          </p>
        </div>
        <span className="rounded-full border border-sky-500/25 bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-sky-700 dark:text-sky-300">
          {diagram.designed_by_ai ? "AI-Designed Diagram" : "Verified Architecture"}
        </span>
      </div>

      <div className="mt-3 flex flex-col items-center gap-1.5">
        {diagram.nodes.map((node, index) => (
          <div key={`${node.id}-${index}`} className="flex w-full flex-col items-center gap-1.5">
            <div className="flex w-full items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-900/80">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {node.label}
                </p>
                {node.sublabel ? (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {node.sublabel}
                  </p>
                ) : null}
              </div>
              <span className="shrink-0 font-mono text-[10px] font-semibold text-sky-600 dark:text-sky-400">
                0{index + 1}
              </span>
            </div>

            {index < diagram.nodes.length - 1 ? (
              <ArrowDown className="h-3.5 w-3.5 text-sky-500/80" />
            ) : null}
          </div>
        ))}
      </div>

      {diagram.summary ? (
        <p className="mt-2.5 border-t border-slate-200 pt-2 text-[11px] leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
          {diagram.summary}
        </p>
      ) : null}
    </div>
  );
}
