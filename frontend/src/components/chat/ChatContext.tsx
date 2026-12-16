"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface ChatContextValue {
  isOpen: boolean;
  draftInput: string;
  setDraftInput: (value: string) => void;
  openChat: (prompt?: string) => void;
  closeChat: () => void;
}

const ChatContext = createContext<ChatContextValue | undefined>(undefined);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [draftInput, setDraftInput] = useState("");

  const openChat = (prompt?: string) => {
    if (prompt) {
      setDraftInput(prompt);
    }
    setIsOpen(true);
  };

  const closeChat = () => setIsOpen(false);

  return (
    <ChatContext.Provider
      value={{
        isOpen,
        draftInput,
        setDraftInput,
        openChat,
        closeChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChatDrawer() {
  const ctx = useContext(ChatContext);
  if (!ctx) {
    throw new Error("useChatDrawer must be used inside ChatProvider");
  }
  return ctx;
}
