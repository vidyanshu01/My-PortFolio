import { ArrowDown, ArrowRight } from "lucide-react";
import type { ArchitectureNode } from "@/types/portfolio";

interface ProjectArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  summary: string;
}

export function ProjectArchitectureDiagram({
  nodes,
  summary,
}: ProjectArchitectureDiagramProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-[#090e1a]">
      <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:justify-between">
        {nodes.map((node, index) => (
          <div
            key={node.id}
            className="flex flex-col items-center gap-3 lg:flex-1 lg:flex-row"
          >
            <div className="w-full rounded-xl border border-slate-200 bg-white p-3.5 text-center shadow-xs dark:border-slate-700/80 dark:bg-[#0d1424]">
              <p className="font-mono text-[11px] font-medium text-sky-600 dark:text-sky-400">
                0{index + 1}
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100">
                {node.label}
              </p>
              {node.sublabel ? (
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {node.sublabel}
                </p>
              ) : null}
            </div>

            {index < nodes.length - 1 ? (
              <div className="flex shrink-0 items-center justify-center text-slate-400 dark:text-slate-500">
                <ArrowDown className="h-4 w-4 lg:hidden" />
                <ArrowRight className="hidden h-4 w-4 lg:block" />
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <p className="mt-5 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-600 sm:text-sm dark:border-slate-800 dark:text-slate-400">
        {summary}
      </p>
    </div>
  );
}
