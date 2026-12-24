import { SERVICES } from "@/data/projects";

export default function Services() {
  return (
    <section
      id="services"
      className="border-b border-line bg-surface"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mb-12 border-b border-line pb-8">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">
            Services &amp; Tools
          </p>
          <h2 className="font-display text-3xl font-black uppercase leading-[0.95] tracking-tightest text-ink sm:text-5xl">
            Things I keep
            <br />
            getting hired for.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.index}
              className="flex flex-col justify-between rounded-2xl border border-line bg-paper p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  <span>{service.index}</span>
                  <span>{service.tools}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-black uppercase tracking-tight text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm font-semibold text-ink">
                  {service.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>

              <ul className="mt-8 space-y-2 border-t border-line pt-5">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-between text-xs uppercase tracking-[0.06em] text-muted"
                  >
                    <span>{item}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-ink" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
