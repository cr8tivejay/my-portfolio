"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/projects";

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="border-b border-line bg-paper"
    >
      <div className="mx-auto max-w-[1400px] px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:px-12 lg:pt-16">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 text-xs font-medium uppercase tracking-[0.14em] text-muted"
            >
              {SITE_CONFIG.location} / {SITE_CONFIG.experienceYears} Years Experience
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="font-display text-[clamp(3.1rem,8.4vw,7.6rem)] font-black uppercase leading-[0.88] tracking-tightest text-ink"
            >
              Design
              <br />
              That Pays
              <br />
              Attention
              <span className="text-accent">.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-8 max-w-xl"
            >
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                I am <span className="font-semibold text-ink">{SITE_CONFIG.name}</span>.
                Graphics Designer, Brand Identity Designer, and Videographer building sharp visual
                systems and fast-cut edits for ambitious Nigerian brands and international clients.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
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
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="lg:col-span-4"
          >
            <div className="rounded-2xl border border-line bg-surface p-2.5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#141413]">
                {!imgFailed ? (
                  <img
                    src={SITE_CONFIG.heroMotionGif}
                    alt="Animated black and white portrait of Caleb Joshua Uchechukwu"
                    className="h-full w-full object-cover object-top grayscale contrast-110"
                    onError={() => setImgFailed(true)}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#f2f1ec]">
                    <span className="font-display text-5xl font-black tracking-tightest">
                      CJ
                    </span>
                    <span className="mt-2 text-xs uppercase tracking-[0.12em] text-[#9a988f]">
                      Replace /public/projects/hero-motion.gif
                    </span>
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between pt-2.5 text-[11px] uppercase tracking-[0.1em] text-muted">
                <span>Caleb Joshua</span>
                <span>{SITE_CONFIG.agencyNote}</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-6 sm:grid-cols-4">
          <div>
            <p className="font-display text-3xl font-black tracking-tight text-ink">4+</p>
            <p className="mt-1 text-xs uppercase tracking-[0.08em] text-muted">Years active</p>
          </div>
          <div>
            <p className="font-display text-3xl font-black tracking-tight text-ink">10+</p>
            <p className="mt-1 text-xs uppercase tracking-[0.08em] text-muted">Brands shipped</p>
          </div>
          <div>
            <p className="font-display text-3xl font-black tracking-tight text-ink">3</p>
            <p className="mt-1 text-xs uppercase tracking-[0.08em] text-muted">Core disciplines</p>
          </div>
          <div>
            <p className="font-display text-3xl font-black tracking-tight text-ink">Global</p>
            <p className="mt-1 text-xs uppercase tracking-[0.08em] text-muted">PH to worldwide</p>
          </div>
        </div>
      </div>
    </section>
  );
}
