import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { ChatProvider } from "@/components/chat/ChatContext";
import { RecruiterChatDrawer } from "@/components/chat/RecruiterChatDrawer";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vidyanshu Kushawaha | AI Engineer & Python Backend Developer",
  description:
    "Personal portfolio of Vidyanshu Kushawaha — Aspiring AI Engineer specializing in Agentic AI, Generative AI, RAG systems, Machine Learning, and FastAPI backends.",
  keywords: [
    "Vidyanshu Kushawaha",
    "AI Engineer",
    "Agentic AI",
    "RAG",
    "LangGraph",
    "FastAPI",
    "Machine Learning",
    "Python Backend Developer",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[var(--background)] text-[var(--foreground)]">
        <ThemeProvider>
          <ChatProvider>
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
            <RecruiterChatDrawer />
          </ChatProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
