"use client";

import { useState, type FormEvent } from "react";
import {
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/Icons";
import { PROFILE } from "@/data/portfolio";

type FormStatus =
  | { state: "idle" }
  | { state: "submitting" }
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
      <div className="mb-10">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-700">
          05 / Contact
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
          Let&apos;s Connect
        </h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-zinc-600">
          I&apos;m currently open to entry-level Software Developer and Python /
          Django backend engineering roles. Feel free to reach out directly or
          send a quick note.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs">
            <h3 className="text-sm font-semibold text-zinc-900">
              Direct Contact
            </h3>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 text-zinc-700">
                  <MailIcon className="h-4 w-4 shrink-0 text-zinc-400" />
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="break-all font-medium hover:text-zinc-950 hover:underline"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-zinc-200 px-2 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 text-zinc-700">
                <PhoneIcon className="h-4 w-4 shrink-0 text-zinc-400" />
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="hover:text-zinc-950 hover:underline"
                >
                  {PROFILE.phone}
                </a>
              </div>

              <div className="flex items-center gap-3 text-zinc-700">
                <MapPinIcon className="h-4 w-4 shrink-0 text-zinc-400" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="mt-6 border-t border-zinc-100 pt-5">
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                Profiles
              </p>
              <div className="mt-3 flex items-center gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs lg:col-span-3"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-medium text-zinc-700"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50/60 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-medium text-zinc-700"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50/60 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="contact-message"
              className="block text-xs font-medium text-zinc-700"
            >
              Message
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
              className="mt-1.5 w-full resize-y rounded-lg border border-zinc-200 bg-zinc-50/60 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none"
            />
          </div>

          {status.state === "error" && (
            <p className="mt-3 text-xs font-medium text-red-600" role="alert">
              {status.message}
            </p>
          )}
          {status.state === "success" && (
            <p
              className="mt-3 text-xs font-medium text-emerald-700"
              role="status"
            >
              {status.message}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              disabled={status.state === "submitting"}
              className="inline-flex items-center justify-center rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status.state === "submitting" ? "Sending..." : "Send Message"}
            </button>
            <a
              href={`mailto:${PROFILE.email}?subject=Portfolio%20Inquiry`}
              className="text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-900"
            >
              Or open in your email client &rarr;
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
