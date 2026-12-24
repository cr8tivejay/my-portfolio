import { PROCESS_STEPS } from "@/data/projects";

export default function Process() {
  return (
    <section
      id="process"
      className="border-b border-line bg-paper"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-line pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Process
            </p>
            <h2 className="font-display text-3xl font-black uppercase leading-[0.95] tracking-tightest text-ink sm:text-5xl">
              How the work
              <br />
              gets shipped.
            </h2>
          </div>
          <p className="max-w-xs text-sm text-muted">
            Four clear steps from the first WhatsApp message to ready-to-publish files.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 sm:p-7"
            >
              <span className="font-display text-4xl font-black tracking-tightest text-ink/20">
                {item.step}
              </span>
              <div className="mt-10">
                <h3 className="font-display text-xl font-bold uppercase tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
