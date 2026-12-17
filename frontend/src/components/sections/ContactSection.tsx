"use client";

import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  GitHubIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/ui/SocialIcons";
import { PERSONAL_INFO } from "@/data/portfolio";
import { submitContactForm } from "@/lib/api";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (honeypot) {
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const result = await submitContactForm({
        sender_name: name.trim(),
        sender_email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
        website: honeypot,
      });

      setStatus("success");
      setFeedback(result.message || "Message sent! Thank you for reaching out.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error
          ? `${err.message} (You can also email ${PERSONAL_INFO.email} or call/WhatsApp ${PERSONAL_INFO.phoneDisplay} directly.)`
          : `Could not reach backend API. Please email ${PERSONAL_INFO.email} or call/WhatsApp ${PERSONAL_INFO.phoneDisplay} directly.`
      );
    }
  }

  return (
    <section
      id="contact"
      className="bg-slate-100/50 py-20 dark:bg-[#090e1a]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect"
          description="Open to AI Engineer, Agentic AI, Machine Learning, and Python Backend internships or full-time opportunities."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d1424]">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Direct Channels
              </h3>

              <div className="mt-5 space-y-4 text-sm">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 transition-colors hover:border-sky-500/40 dark:border-slate-800"
                >
                  <Mail className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                    <p className="break-all font-medium text-slate-900 dark:text-slate-100">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </a>

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                  <div className="flex min-w-0 items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Phone &amp; WhatsApp
                      </p>
                      <p className="font-medium text-slate-900 dark:text-slate-100">
                        {PERSONAL_INFO.phoneDisplay}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      aria-label="Call Vidyanshu"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1.5 text-xs font-medium text-sky-700 transition-colors hover:bg-sky-500/20 dark:text-sky-300"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>Call</span>
                    </a>
                    <a
                      href={PERSONAL_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chat with Vidyanshu on WhatsApp"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

                <Link
                  href={PERSONAL_INFO.linkedinProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 transition-colors hover:border-sky-500/40 dark:border-slate-800"
                >
                  <LinkedInIcon className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">LinkedIn</p>
                    <p className="break-all font-medium text-slate-900 dark:text-slate-100">
                      vidyanshu-kushawaha-551a6a2a7
                    </p>
                  </div>
                </Link>

                <Link
                  href={PERSONAL_INFO.githubProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 transition-colors hover:border-sky-500/40 dark:border-slate-800"
                >
                  <GitHubIcon className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">GitHub</p>
                    <p className="break-all font-medium text-slate-900 dark:text-slate-100">
                      github.com/vidyanshu01
                    </p>
                  </div>
                </Link>

                <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                  <MapPin className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Location</p>
                    <p className="font-medium text-slate-900 dark:text-slate-100">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0d1424]"
            >
              {/* Hidden honeypot field for basic spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter / Hiring Manager"
                    className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  minLength={3}
                  maxLength={180}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="AI Engineer Internship / Collaboration"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  minLength={10}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role, team, or project..."
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>

              {feedback ? (
                <div
                  className={`mt-4 flex items-start gap-2 rounded-lg border p-3 text-xs ${
                    status === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300"
                  }`}
                >
                  {status === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : null}
                  <span>{feedback}</span>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sky-500 disabled:opacity-60 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <Send className="h-4 w-4" />
                <span>
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
