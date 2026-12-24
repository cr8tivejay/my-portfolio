import { SITE_CONFIG } from "@/data/projects";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-[0.06em] text-ink">
            {SITE_CONFIG.name}
            <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-accent align-baseline" />
          </p>
          <p className="mt-1 text-xs uppercase tracking-[0.08em] text-muted">
            {SITE_CONFIG.location} / {SITE_CONFIG.agencyNote} / &copy; {year}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
          <a href="#works" className="transition-colors hover:text-ink">
            Works
          </a>
          <a href="#case-studies" className="transition-colors hover:text-ink">
            Case Studies
          </a>
          <a href="#videography" className="transition-colors hover:text-ink">
            Video
          </a>
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink transition-opacity hover:opacity-70"
          >
            WhatsApp
          </a>
          <a
            href={SITE_CONFIG.phoneUrl}
            className="text-ink transition-opacity hover:opacity-70"
          >
            Call
          </a>
        </div>
      </div>
    </footer>
  );
}
