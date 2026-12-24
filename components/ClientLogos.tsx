"use client";

import { CLIENT_LOGOS } from "@/data/projects";

export default function ClientLogos() {
  return (
    <section
      aria-label="Selected clients"
      className="border-b border-line bg-surface"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="font-display text-xl font-bold uppercase tracking-tight text-ink sm:text-2xl">
            Some of my clients.
          </h2>
          <p className="text-xs uppercase tracking-[0.1em] text-muted">
            Nigeria &amp; International
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {CLIENT_LOGOS.map((client) => (
            <div
              key={client.id}
              className="group flex flex-col items-center justify-center rounded-xl border border-line bg-surface p-5 text-center transition-colors hover:border-ink/30 hover:bg-paper"
            >
              <div className="relative flex h-14 w-full max-w-[140px] items-center justify-center p-1">
                <img
                  src={client.logo}
                  alt={`${client.name} vector logo`}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105 dark:invert"
                />
              </div>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-ink">
                {client.name}
                {client.hasRedDot && (
                  <span
                    className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle"
                    aria-hidden="true"
                  />
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
