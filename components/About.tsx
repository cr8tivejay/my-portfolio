import { SITE_CONFIG } from "@/data/projects";

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-line bg-paper"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Who I Am
            </p>
            <h2 className="font-display text-3xl font-black uppercase leading-[0.95] tracking-tightest text-ink sm:text-5xl">
              Caleb
              <br />
              Joshua.
            </h2>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              {SITE_CONFIG.location}
            </p>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg lg:col-span-8">
            <p className="text-ink">
              I have spent the last four years in Port Harcourt building visual identities,
              high-converting flyers, and fast-cut social videos that actually earn attention.
            </p>
            <p>
              I am obsessed with alignment, spacing, sharp typography, and the tiny details most
              people swear nobody notices until the entire brand looks twice as expensive. Whether
              I am vectoring a logo mark in CorelDRAW, retouching a campaign in Photoshop, or
              cutting a reel down to the exact beat in CapCut, the goal stays simple: make your
              brand impossible to scroll past.
            </p>
            <p>
              I am also the <span className="font-semibold text-ink">Founder of The CJ Brand</span>,
              a creative media agency. This site, though, is strictly about me and the craft I put
              behind high-end Nigerian brands and international clients.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
