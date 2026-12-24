"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import {
  FLYER_CATEGORIES,
  SELECTED_FLYERS,
  SELECTED_LOGOS,
  type FlyerCategory,
} from "@/data/projects";

interface LightboxItem {
  title: string;
  subtitle: string;
  image: string;
  note?: string;
}

export default function Works() {
  const [category, setCategory] = useState<FlyerCategory>("All");
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  const filteredFlyers =
    category === "All"
      ? SELECTED_FLYERS
      : SELECTED_FLYERS.filter((flyer) => flyer.category === category);

  return (
    <section
      id="works"
      className="border-b border-line bg-surface"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-line pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Selected Graphics Works
            </p>
            <h2 className="font-display text-3xl font-black uppercase leading-[0.95] tracking-tightest text-ink sm:text-5xl">
              Things that
              <br />
              paid the rent.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted">
            9 logo marks and 15 campaign flyers crafted in CorelDRAW and Adobe Photoshop.
            Click any piece to inspect it full size.
          </p>
        </div>

        {/* 9 Logo Designs */}
        <div className="mb-20">
          <div className="mb-6 flex items-baseline justify-between">
            <h3 className="font-display text-lg font-bold uppercase tracking-tight text-ink">
              01 / Logo Designs
            </h3>
            <span className="text-xs font-medium uppercase tracking-[0.1em] text-muted">
              {SELECTED_LOGOS.length} Marks
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SELECTED_LOGOS.map((logo) => (
              <button
                key={logo.id}
                type="button"
                onClick={() =>
                  setLightbox({
                    title: logo.title,
                    subtitle: `${logo.sector} / ${logo.tool} / ${logo.year}`,
                    image: logo.image,
                    note: logo.note,
                  })
                }
                className="group flex flex-col rounded-2xl border border-line bg-surface p-5 text-left transition-colors hover:border-ink/30 hover:bg-paper"
              >
                <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl bg-paper p-8 transition-colors group-hover:bg-surface">
                  <img
                    src={logo.image}
                    alt={`${logo.title} vector logo design`}
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105 dark:invert"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-2">
                  <h4 className="font-display text-base font-bold uppercase tracking-tight text-ink">
                    {logo.title}
                  </h4>
                  <span className="text-[11px] uppercase tracking-[0.08em] text-muted">
                    {logo.year}
                  </span>
                </div>
                <p className="mt-1 text-xs uppercase tracking-[0.06em] text-muted">
                  {logo.sector}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* 15 Flyers */}
        <div>
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-lg font-bold uppercase tracking-tight text-ink">
                02 / Flyers &amp; Social Designs
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.1em] text-muted">
                {filteredFlyers.length} of {SELECTED_FLYERS.length} Shown
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter flyers by category"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line pb-2"
            >
              {FLYER_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`relative pb-1 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                      active ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {cat}
                    {active && (
                      <span className="absolute -bottom-[9px] left-0 right-0 h-[2px] rounded-full bg-ink" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredFlyers.map((flyer) => (
              <button
                key={flyer.id}
                type="button"
                onClick={() =>
                  setLightbox({
                    title: flyer.title,
                    subtitle: `${flyer.client} / ${flyer.category} / ${flyer.tool}`,
                    image: flyer.image,
                  })
                }
                className="group rounded-2xl border border-line bg-paper p-2.5 text-left transition-colors hover:border-ink"
              >
                <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface">
                  <img
                    src={flyer.image}
                    alt={`${flyer.title} for ${flyer.client}`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-start justify-between gap-2 px-1 pb-1 pt-3">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-[0.04em] text-ink">
                      {flyer.title}
                    </h4>
                    <p className="mt-0.5 text-[11px] uppercase tracking-[0.06em] text-muted">
                      {flyer.client}
                    </p>
                  </div>
                  <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.08em] text-muted">
                    {flyer.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-3xl rounded-2xl border border-line bg-paper p-3 sm:p-4"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                <X className="h-4 w-4" />
              </button>
              <div
                className={`flex max-h-[72vh] items-center justify-center overflow-hidden rounded-xl bg-surface ${
                  lightbox.image.endsWith(".svg") ? "p-12" : ""
                }`}
              >
                <img
                  src={lightbox.image}
                  alt={lightbox.title}
                  className={`max-h-[72vh] w-full object-contain ${
                    lightbox.image.endsWith(".svg") ? "max-h-[50vh] dark:invert" : ""
                  }`}
                />
              </div>
              <div className="mt-3 border-t border-line pt-3">
                <p className="font-display text-sm font-bold uppercase tracking-tight text-ink">
                  {lightbox.title}
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.08em] text-muted">
                  {lightbox.subtitle}
                </p>
                {lightbox.note && (
                  <p className="mt-2 text-xs leading-relaxed text-muted">{lightbox.note}</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
