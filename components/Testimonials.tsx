import { TESTIMONIALS } from "@/data/projects";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="border-b border-line bg-surface"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-line pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Client Notes
            </p>
            <h2 className="font-display text-3xl font-black uppercase leading-[0.95] tracking-tightest text-ink sm:text-5xl">
              What clients
              <br />
              say back.
            </h2>
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted">
            Hear from Clients
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-line bg-paper p-6 sm:p-8"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
                  Replace with real quote
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-8 border-t border-line pt-4">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-ink">
                  {item.author}
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.06em] text-muted">
                  {item.role}, {item.company}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
