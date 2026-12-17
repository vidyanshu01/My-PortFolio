import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { ChatProvider } from "@/components/chat/ChatContext";
import { RecruiterChatDrawer } from "@/components/chat/RecruiterChatDrawer";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { PERSONAL_INFO } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://frontend-two-wine-99.vercel.app"
).replace(/\/+$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vidyanshu Kushawaha | AI Engineer & Python Backend Developer",
    template: "%s | Vidyanshu Kushawaha",
  },
  description:
    "Personal portfolio of Vidyanshu Kushawaha — AI Engineer specializing in Agentic AI, Generative AI, RAG systems, Machine Learning, and scalable FastAPI Python backends.",
  keywords: [
    "Vidyanshu Kushawaha",
    "AI Engineer",
    "Agentic AI",
    "RAG",
    "LangGraph",
    "FastAPI",
    "pgvector",
    "Machine Learning",
    "Python Backend Developer",
  ],
  authors: [{ name: PERSONAL_INFO.name, url: PERSONAL_INFO.githubProfile }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Vidyanshu Kushawaha Portfolio",
    title: "Vidyanshu Kushawaha | AI Engineer & Python Backend Developer",
    description: PERSONAL_INFO.heroIntro,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vidyanshu Kushawaha | AI Engineer & Python Backend Developer",
    description: PERSONAL_INFO.heroIntro,
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSONAL_INFO.name,
  url: SITE_URL,
  email: `mailto:${PERSONAL_INFO.email}`,
  telephone: PERSONAL_INFO.phone,
  jobTitle: "AI Engineer & Python Backend Developer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Prayagraj",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: PERSONAL_INFO.education.institution,
  },
  sameAs: [PERSONAL_INFO.githubProfile, PERSONAL_INFO.linkedinProfile],
  knowsAbout: [
    "Artificial Intelligence",
    "Agentic AI",
    "Generative AI",
    "Retrieval-Augmented Generation",
    "LangGraph",
    "Machine Learning",
    "FastAPI",
    "PostgreSQL",
    "pgvector",
    "Python",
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
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-sky-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        <ThemeProvider>
          <ChatProvider>
            <Navbar />
            <div id="main-content" className="flex-1">
              {children}
            </div>
            <Footer />
            <RecruiterChatDrawer />
          </ChatProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
