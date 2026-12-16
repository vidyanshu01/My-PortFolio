"use client";

import { useChatDrawer } from "@/components/chat/ChatContext";
import { AiSparkIcon } from "@/components/ui/SocialIcons";

export function AskProjectButton({ projectTitle }: { projectTitle: string }) {
  const { openChat } = useChatDrawer();

  return (
    <button
      type="button"
      onClick={() => openChat(`Explain Vidyanshu's ${projectTitle} project and its architecture.`)}
      className="inline-flex items-center gap-2 rounded-lg border border-sky-500/30 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 transition-colors hover:bg-sky-500/20 dark:text-sky-300"
    >
      <AiSparkIcon className="h-4 w-4" />
      <span>Ask Vidyanshu AI about {projectTitle}</span>
    </button>
  );
}
