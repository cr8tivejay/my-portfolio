"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { BRAND_CASE_STUDIES } from "@/data/projects";

export default function BrandIdentity() {
  const [zoomImg, setZoomImg] = useState<{
    src: string;
    caption: string;
    client: string;
  } | null>(null);

  return (
    <section
      id="case-studies"
      className="border-b border-line bg-paper"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-line pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Brand Identity Case Studies
            </p>
            <h2 className="font-display text-3xl font-black uppercase leading-[0.95] tracking-tightest text-ink sm:text-5xl">
              Less explaining.
              <br />
              More showing.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted">
            Three complete identity systems laid out as clean bento boards: rationale, palette,
            type, and real-world mockups.
          </p>
        </div>

        <div className="space-y-16">
          {BRAND_CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="overflow-hidden rounded-2xl border border-line bg-surface"
            >
              {/* Top case study header */}
              <div className="grid grid-cols-1 border-b border-line lg:grid-cols-12">
                <div className="border-b border-line p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.12em] text-muted">
                    <span>Case {study.index}</span>
                    <span>{study.year}</span>
                  </div>
                  <h3 className="mt-4 font-display text-3xl font-black uppercase tracking-tightest text-ink sm:text-4xl">
                    {study.client}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                    {study.sector}
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-ink">
                    {study.summary}
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 text-xs">
                    <div>
                      <dt className="uppercase tracking-[0.08em] text-muted">Role</dt>
                      <dd className="mt-1 font-semibold text-ink">{study.role}</dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-[0.08em] text-muted">Tools</dt>
                      <dd className="mt-1 font-semibold text-ink">
                        {study.tools.join(", ")}
                      </dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-[0.08em] text-muted">Typography</dt>
                      <dd className="mt-1 font-semibold text-ink">{study.typography}</dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-[0.08em] text-muted">Palette</dt>
                      <dd className="mt-1.5 flex items-center gap-2">
                        {study.palette.map((swatch) => (
                          <span
                            key={swatch.hex}
                            title={`${swatch.name} (${swatch.hex})`}
                            className="inline-block h-4 w-4 rounded-full border border-line"
                            style={{ backgroundColor: swatch.hex }}
                          />
                        ))}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="grid grid-cols-1 divide-y divide-line lg:col-span-7">
                  <div className="p-6 sm:p-8">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                      The Challenge
                    </p>
                    <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted">
                      {study.challenge}
                    </p>
                  </div>
                  <div className="p-6 sm:p-8">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                      Visual Direction
                    </p>
                    <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted">
                      {study.direction}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bento image grid: balanced 2x2 so zero empty space remains at the end */}
              <div className="grid grid-cols-1 gap-4 bg-surface p-4 sm:grid-cols-2 sm:p-6">
                {study.images.map((img) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() =>
                      setZoomImg({
                        src: img.src,
                        caption: img.caption,
                        client: study.client,
                      })
                    }
                    className="group flex flex-col rounded-2xl border border-line bg-paper p-2.5 text-left transition-colors hover:border-ink/40"
                  >
                    <div className="aspect-square w-full overflow-hidden rounded-xl bg-surface">
                      <img
                        src={img.src}
                        alt={`${study.client}: ${img.caption}`}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="px-1.5 pb-1 pt-3 text-[11px] uppercase tracking-[0.06em] text-muted">
                      {img.caption}
                    </p>
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {zoomImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomImg(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-4xl rounded-2xl border border-line bg-paper p-3 sm:p-4"
            >
              <button
                type="button"
                onClick={() => setZoomImg(null)}
                aria-label="Close case study image"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="max-h-[75vh] overflow-hidden rounded-xl bg-surface">
                <img
                  src={zoomImg.src}
                  alt={zoomImg.caption}
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-xs uppercase tracking-[0.08em]">
                <span className="font-bold text-ink">{zoomImg.client}</span>
                <span className="text-muted">{zoomImg.caption}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
