"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/projects";

const PROJECT_TYPES = [
  "Logo Design",
  "Brand Identity System",
  "Flyers & Social Media Graphics",
  "Videography / CapCut Edit",
  "Full Creative Direction",
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const lines = [
      `Hi Caleb, I would like to discuss a project.`,
      ``,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Project Type: ${projectType}`,
      `Message: ${message.trim()}`,
    ];
    const encoded = encodeURIComponent(lines.join("\n"));
    const url = `${SITE_CONFIG.whatsappUrl}?text=${encoded}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="border-b border-line bg-paper"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">
                Contact
              </p>
              <h2 className="font-display text-4xl font-black uppercase leading-[0.92] tracking-tightest text-ink sm:text-6xl">
                Fine.
                <br />
                Let&apos;s build
                <br />
                it right
                <span className="text-accent">.</span>
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
                Send the brief through the form and it opens straight in WhatsApp, prefilled and
                ready to send. Or call directly if the deadline is already breathing down your neck.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-ink bg-ink px-6 py-3.5 text-xs font-bold uppercase tracking-[0.1em] text-paper transition-colors hover:bg-transparent hover:text-ink"
                >
                  Chat on WhatsApp
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </a>
                <a
                  href={SITE_CONFIG.phoneUrl}
                  className="inline-flex items-center gap-2 rounded-lg border border-ink bg-transparent px-6 py-3.5 text-xs font-bold uppercase tracking-[0.1em] text-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  <Phone className="h-3.5 w-3.5" strokeWidth={2} />
                  Call Me
                </a>
              </div>
            </div>

            <div className="mt-10 space-y-3 border-t border-line pt-6 text-xs uppercase tracking-[0.08em]">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2.5 text-muted transition-colors hover:text-ink"
              >
                <Mail className="h-3.5 w-3.5" />
                {SITE_CONFIG.email}
              </a>
              <p className="text-muted">
                WhatsApp: <span className="font-semibold text-ink">{SITE_CONFIG.whatsappDisplay}</span>
              </p>
              <p className="text-muted">
                Phone: <span className="font-semibold text-ink">{SITE_CONFIG.phoneDisplay}</span>
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-muted"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSent(false);
                    }}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-ink"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setSent(false);
                    }}
                    placeholder="you@brand.com"
                    className="w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-ink"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-project-type"
                  className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-muted"
                >
                  Project Type
                </label>
                <select
                  id="contact-project-type"
                  name="projectType"
                  value={projectType}
                  onChange={(e) => {
                    setProjectType(e.target.value);
                    setSent(false);
                  }}
                  className="w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-ink"
                >
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSent(false);
                  }}
                  placeholder="Tell me what you are building, timeline, and goals."
                  className="w-full resize-y rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-ink"
                />
              </div>

              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg border border-ink bg-ink px-7 py-3.5 text-xs font-bold uppercase tracking-[0.1em] text-paper transition-colors hover:bg-transparent hover:text-ink"
                >
                  Send via WhatsApp
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </button>
                {sent && (
                  <p className="text-xs font-medium text-muted">
                    WhatsApp opened with your brief prefilled.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
