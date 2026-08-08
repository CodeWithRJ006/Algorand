"use client";

import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { SlidePreview } from "@/components/SlidePreview";
import type { DeckThemeId, PitchSlide } from "@/lib/types";

interface TeaserViewerProps {
  slides: PitchSlide[];
  themeId: DeckThemeId;
  onUnlock: () => void;
  unlocking?: boolean;
}

export function TeaserViewer({
  slides,
  themeId,
  onUnlock,
  unlocking,
}: TeaserViewerProps) {
  const free = slides.slice(0, 3);
  const locked = slides.slice(3);

  return (
    <section className="mt-10 space-y-6">
      <div>
        <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
          Teaser · Slides 1–3 free
        </p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight">Deck outline</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {free.map((slide, i) => (
          <motion.div
            key={`${slide.type}-${i}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <SlidePreview slide={slide} themeId={themeId} index={i} total={15} />
          </motion.div>
        ))}
      </div>

      <div className="relative">
        <div className="grid gap-4 blur-[6px] select-none md:grid-cols-3 lg:grid-cols-4">
          {locked.slice(0, 4).map((slide, i) => (
            <SlidePreview
              key={`${slide.type}-locked-${i}`}
              slide={slide}
              themeId={themeId}
              index={i + 3}
              total={15}
            />
          ))}
        </div>

        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-zinc-950/55 backdrop-blur-[2px]">
          <div className="glass-panel mx-4 max-w-md rounded-2xl p-6 text-center shadow-2xl">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900">
              <Lock className="h-4 w-4 text-zinc-200" />
            </div>
            <h3 className="text-lg font-semibold">
              Unlock Full 15-Slide Deck & Customizer
            </h3>
            <p className="mt-1.5 text-sm text-zinc-400">
              Slides 4–15 stay locked until you complete x402 payment — 1 ALGO on
              Algorand TestNet.
            </p>
            <button
              type="button"
              disabled={unlocking}
              onClick={onUnlock}
              className="mt-5 w-full rounded-lg bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-white disabled:opacity-70"
            >
              {unlocking ? "Requesting unlock…" : "Unlock Full Deck (1 ALGO)"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
