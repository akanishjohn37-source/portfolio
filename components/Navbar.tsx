"use client";

import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/Icons";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "What I Do", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          open
            ? "h-[70px] border-b border-slate-800 bg-[#090d16]"
            : scrolled
              ? "h-[70px] border-b border-slate-800/80 bg-[#090d16]/90 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md"
              : "h-20 bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-6 sm:px-8">
          <a
            href="#hero"
            onClick={() => setOpen(false)}
            className="gradient-text text-2xl font-extrabold tracking-tight"
          >
            {PROFILE.initials}.
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-200 transition-colors duration-300 hover:text-emerald-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/90 p-2 text-slate-100 transition-colors hover:border-emerald-400 hover:text-emerald-400 lg:hidden"
            aria-expanded={open}
            aria-label="Toggle navigation menu"
          >
            {open ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      {/* Solid full-screen mobile drawer rendered outside header so backdrop-blur never breaks fixed positioning */}
      {open && (
        <div className="fixed inset-0 top-[70px] z-40 overflow-y-auto bg-[#090d16] lg:hidden">
          <nav
            className="flex min-h-full flex-col items-center justify-center gap-7 px-6 py-12"
            aria-label="Mobile"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-2xl font-semibold text-slate-100 transition-colors hover:text-emerald-400"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
