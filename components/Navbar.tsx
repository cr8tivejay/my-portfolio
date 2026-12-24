"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/projects";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
  { label: "Desk", href: "#desk" },
  { label: "Works", href: "#works" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Video", href: "#videography" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="font-display text-sm font-bold uppercase tracking-[0.06em] text-ink transition-opacity hover:opacity-70"
        >
          Caleb Joshua
          <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-accent align-baseline" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden rounded-lg border border-ink bg-ink px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-paper transition-colors hover:bg-transparent hover:text-ink sm:inline-block"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-paper px-5 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-line pb-3 text-sm font-semibold uppercase tracking-[0.06em] text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-lg bg-ink px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.08em] text-paper"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
