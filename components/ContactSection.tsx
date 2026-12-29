"use client";

import { useState, type FormEvent } from "react";
import {
  CheckIcon,
  CopyIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/Icons";
import { PROFILE } from "@/data/portfolio";

type FormStatus =
  | { state: "idle" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>({ state: "idle" });

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setStatus({
        state: "error",
        message: "Please enter your name (at least 2 characters).",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({
        state: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    if (trimmedMessage.length < 10) {
      setStatus({
        state: "error",
        message: "Please enter a message (at least 10 characters).",
      });
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

    setStatus({
      state: "success",
      message:
        "Opening your email client with your message pre-filled. You can also copy my email address directly.",
    });
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <section id="contact" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <h2 className="gradient-text mb-12 text-center text-3xl font-bold tracking-tight sm:text-[2.5rem]">
          Get In Touch
        </h2>

        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-semibold text-white">
                Let&apos;s Talk
              </h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-slate-400">
                I&apos;m currently open to entry-level Software Developer and
                Python / Django backend engineering opportunities. Feel free to
                reach out directly or send a message.
              </p>
            </div>

            <div className="space-y-4 pt-2 text-sm sm:text-base">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#111827] px-4 py-3.5">
                <div className="flex items-center gap-3.5 text-slate-100">
                  <MailIcon className="h-5 w-5 shrink-0 text-emerald-400" />
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="break-all font-medium transition-colors hover:text-emerald-400"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/70 px-3 py-1 text-xs font-medium text-slate-300 transition-all hover:border-emerald-400 hover:text-emerald-400"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3.5 rounded-xl border border-slate-800 bg-[#111827] px-4 py-3.5 text-slate-100">
                <PhoneIcon className="h-5 w-5 shrink-0 text-emerald-400" />
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="font-medium transition-colors hover:text-emerald-400"
                >
                  {PROFILE.phone}
                </a>
              </div>

              <div className="flex items-center gap-3.5 rounded-xl border border-slate-800 bg-[#111827] px-4 py-3.5 text-slate-400">
                <MapPinIcon className="h-5 w-5 shrink-0 text-emerald-400" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-[20px] border border-slate-800 bg-[#111827] p-6 sm:p-10"
          >
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium uppercase tracking-wider text-slate-400"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-2 w-full rounded-lg border border-slate-800 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-emerald-400 focus:bg-slate-950 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium uppercase tracking-wider text-slate-400"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-lg border border-slate-800 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-emerald-400 focus:bg-slate-950 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-wider text-slate-400"
                >
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or opportunity..."
                  className="mt-2 w-full resize-y rounded-lg border border-slate-800 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-emerald-400 focus:bg-slate-950 focus:outline-none"
                />
              </div>
            </div>

            {status.state === "error" && (
              <p className="mt-4 text-xs font-medium text-rose-400" role="alert">
                {status.message}
              </p>
            )}
            {status.state === "success" && (
              <p
                className="mt-4 text-xs font-medium text-emerald-400"
                role="status"
              >
                {status.message}
              </p>
            )}

            <button
              type="submit"
              className="gradient-bg mt-6 inline-flex w-full items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_4px_15px_rgba(16,185,129,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(16,185,129,0.45)]"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
