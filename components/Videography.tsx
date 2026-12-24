"use client";

import { ArrowUpRight, Play } from "lucide-react";
import { VIDEOGRAPHY_WORKS } from "@/data/projects";

export default function Videography() {
  return (
    <section
      id="videography"
      className="border-b border-line bg-surface"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-line pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Videography &amp; Showreel
            </p>
            <h2 className="font-display text-3xl font-black uppercase leading-[0.95] tracking-tightest text-ink sm:text-5xl">
              Motion with
              <br />
              real pacing.
            </h2>
          </div>
          <div className="text-left md:text-right">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink">
              Edited with CapCut
            </p>
            <p className="mt-1 max-w-xs text-sm text-muted">
              Click any card to watch the full cut directly on TikTok or Instagram.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-5">
          {VIDEOGRAPHY_WORKS.map((video) => (
            <a
              key={video.id}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full flex-col rounded-2xl border border-line bg-paper p-2.5 transition-colors hover:border-ink sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#111110]">
                <img
                  src={video.thumbnail}
                  alt={`${video.title} thumbnail from ${video.platform}`}
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    video.id === "video-5" ? "object-center" : "object-top"
                  }`}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/40">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/90 bg-black/55 text-white backdrop-blur-[2px] transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-white" />
                  </span>
                </div>
                <span className="absolute left-3 top-3 rounded-full border border-white/25 bg-black/75 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-[2px]">
                  {video.platform}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between px-1.5 pb-1 pt-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-sm font-bold uppercase tracking-tight text-ink">
                      {video.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] uppercase tracking-[0.06em] text-muted">
                      {video.handle}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted">
                  <span>{video.toolCredit}</span>
                  <span>{video.category}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
