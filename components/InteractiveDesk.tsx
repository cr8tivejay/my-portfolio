"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, LayoutGrid, Play, Shuffle, X } from "lucide-react";
import { INTERACTIVE_DESK_ITEMS, type DeskItem } from "@/data/projects";

interface DeskPosition {
  x: number;
  y: number;
  rotate: number;
  z: number;
}

const TIDY_POSITIONS: { x: number; y: number; rotate: number }[] = [
  { x: 3, y: 8, rotate: 0 },
  { x: 26, y: 8, rotate: 0 },
  { x: 49, y: 8, rotate: 0 },
  { x: 72, y: 8, rotate: 0 },
  { x: 14, y: 51, rotate: 0 },
  { x: 38, y: 51, rotate: 0 },
  { x: 62, y: 51, rotate: 0 },
];

export default function InteractiveDesk() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<DeskItem | null>(null);
  const [topZ, setTopZ] = useState(10);
  const [positions, setPositions] = useState<Record<string, DeskPosition>>(() => {
    const map: Record<string, DeskPosition> = {};
    INTERACTIVE_DESK_ITEMS.forEach((item, idx) => {
      map[item.id] = {
        x: item.initialX,
        y: item.initialY,
        rotate: item.rotate,
        z: idx + 1,
      };
    });
    return map;
  });

  const bringToFront = (id: string) => {
    setTopZ((prev) => {
      const next = prev + 1;
      setPositions((curr) => ({
        ...curr,
        [id]: { ...curr[id], z: next },
      }));
      return next;
    });
  };

  const handleTidyUp = () => {
    setPositions((curr) => {
      const next: Record<string, DeskPosition> = {};
      INTERACTIVE_DESK_ITEMS.forEach((item, idx) => {
        const slot = TIDY_POSITIONS[idx % TIDY_POSITIONS.length];
        next[item.id] = {
          x: slot.x,
          y: slot.y,
          rotate: slot.rotate,
          z: curr[item.id]?.z ?? idx + 1,
        };
      });
      return next;
    });
  };

  const handleShuffle = () => {
    setPositions(() => {
      const next: Record<string, DeskPosition> = {};
      INTERACTIVE_DESK_ITEMS.forEach((item, idx) => {
        next[item.id] = {
          x: Math.round(4 + Math.random() * 68),
          y: Math.round(4 + Math.random() * 48),
          rotate: Number(((Math.random() - 0.5) * 14).toFixed(1)),
          z: idx + 1,
        };
      });
      return next;
    });
  };

  return (
    <section
      id="desk"
      className="border-b border-line bg-paper"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Interactive Desk
            </p>
            <h2 className="font-display text-3xl font-black uppercase leading-[0.95] tracking-tightest text-ink sm:text-5xl">
              What sits on
              <br />
              my desk.
            </h2>
            <p className="mt-3 max-w-md text-sm text-muted">
              Move things around. Double-click any graphic or identity card for a closer look.
              Click any video card to open the original social post.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleTidyUp}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:border-ink"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Tidy up
            </button>
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:border-ink"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Shuffle
            </button>
          </div>
        </div>

        {/* Desktop interactive draggable desk */}
        <div
          ref={containerRef}
          className="desk-grid relative hidden h-[600px] w-full overflow-hidden rounded-2xl border border-line bg-surface md:block"
        >
          {INTERACTIVE_DESK_ITEMS.map((item) => {
            const pos = positions[item.id];
            const isVideo = item.kind === "video";

            return (
              <motion.div
                key={item.id}
                drag
                dragConstraints={containerRef}
                dragElastic={0.08}
                dragMomentum={false}
                onPointerDown={() => bringToFront(item.id)}
                onDoubleClick={() => {
                  if (!isVideo) setSelected(item);
                }}
                animate={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  rotate: pos.rotate,
                }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 26,
                }}
                style={{
                  position: "absolute",
                  width: `${item.width}px`,
                  zIndex: pos.z,
                }}
                className="group cursor-grab select-none rounded-2xl border border-line bg-paper p-2 shadow-[0_10px_28px_rgba(0,0,0,0.08)] active:cursor-grabbing dark:shadow-[0_12px_30px_rgba(0,0,0,0.5)]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-black/5">
                  <img
                    src={item.image}
                    alt={item.label}
                    draggable={false}
                    className={`h-full w-full object-cover ${
                      item.id === "desk-3" ? "object-top" : "object-center"
                    }`}
                  />
                  {isVideo && item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Watch ${item.label}`}
                      className="absolute inset-0 flex items-center justify-center bg-black/30 text-white transition-colors hover:bg-black/45"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-black/60">
                        <Play className="ml-0.5 h-4 w-4 fill-white" />
                      </span>
                    </a>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2 px-1 pb-0.5 pt-2">
                  <span className="truncate text-[11px] font-bold uppercase tracking-[0.04em] text-ink">
                    {item.label}
                  </span>
                  {isVideo && item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 text-accent hover:opacity-75"
                      title="Open post in new tab"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="shrink-0 text-[10px] uppercase tracking-[0.06em] text-muted">
                      {item.meta}
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile clean swipe/grid fallback */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {INTERACTIVE_DESK_ITEMS.map((item) => {
            const isVideo = item.kind === "video";
            const cardInner = (
              <>
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-black/5">
                  <img
                    src={item.image}
                    alt={item.label}
                    className={`h-full w-full object-cover ${
                      item.id === "desk-3" ? "object-top" : "object-center"
                    }`}
                  />
                  {isVideo && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 text-white">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-black/60">
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-white" />
                      </span>
                    </div>
                  )}
                </div>
                <div className="px-1 pt-2">
                  <p className="truncate text-[11px] font-bold uppercase tracking-[0.04em] text-ink">
                    {item.label}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.06em] text-muted">
                    {item.meta}
                  </p>
                </div>
              </>
            );

            if (isVideo && item.url) {
              return (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-line bg-surface p-2"
                >
                  {cardInner}
                </a>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className="rounded-2xl border border-line bg-surface p-2 text-left"
              >
                {cardInner}
              </button>
            );
          })}
        </div>
      </div>

      {/* Closer-look modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl rounded-2xl border border-line bg-paper p-3 sm:p-4"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close preview"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="max-h-[75vh] overflow-hidden rounded-xl bg-surface">
                <img
                  src={selected.image}
                  alt={selected.label}
                  className="h-full max-h-[75vh] w-full object-contain"
                />
              </div>
              <div className="flex items-center justify-between pt-3 text-xs uppercase tracking-[0.08em]">
                <span className="font-bold text-ink">{selected.label}</span>
                <span className="text-muted">{selected.meta}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
