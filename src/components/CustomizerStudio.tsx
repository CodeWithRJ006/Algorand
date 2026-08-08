"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Loader2, Sparkles, Wand2, Check, Palette, Layers } from "lucide-react";
import { OnChainReceipt } from "@/components/OnChainReceipt";
import { SlidePreview } from "@/components/SlidePreview";
import { buildPptx } from "@/lib/pptxBuilder";
import {
  DECK_THEMES,
  SLIDE_LABELS,
  type DeckThemeId,
  type PitchSlide,
} from "@/lib/types";

interface CustomizerStudioProps {
  slides: PitchSlide[];
  themeId: DeckThemeId;
  transactionId: string;
  onSlidesChange: (slides: PitchSlide[]) => void;
  onThemeChange: (theme: DeckThemeId) => void;
}

export function CustomizerStudio({
  slides,
  themeId,
  transactionId,
  onSlidesChange,
  onThemeChange,
}: CustomizerStudioProps) {
  const [selected, setSelected] = useState(0);
  const [exporting, setExporting] = useState(false);
  const [rewriting, setRewriting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);

  const slide = slides[selected];
  const fields = useMemo(() => (slide ? flattenSlide(slide) : []), [slide]);

  function updateField(path: string, value: string) {
    const next = structuredClone(slides) as PitchSlide[];
    const target = next[selected];
    if (!target) return;
    setByPath(target as unknown as Record<string, unknown>, path, value);
    onSlidesChange(next);
  }

  async function aiRewrite() {
    if (!slide) return;
    setRewriting(true);
    await new Promise((r) => setTimeout(r, 900));
    const next = structuredClone(slides) as PitchSlide[];
    const target = next[selected];
    if (!target) { setRewriting(false); return; }
    applyAiPolish(target);
    onSlidesChange(next);
    setRewriting(false);
  }

  async function downloadPptx() {
    setExporting(true);
    try {
      await buildPptx(slides, themeId, `repo2pitch-${themeId}-deck.pptx`);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 2500);
    } finally {
      setExporting(false);
    }
  }

  if (!slide) return null;

  const theme = DECK_THEMES[themeId] ?? DECK_THEMES["cyberpunk-obsidian"] ?? {
    bg: "#0d0d14", surface: "#141420", accent: "#7aa2f7",
    accentSoft: "#1a1f35", muted: "#8892b0",
    text: "#e2e8ff", border: "#1f2335", isLight: false,
    id: "cyberpunk-obsidian" as DeckThemeId, label: "Cyberpunk Obsidian", emoji: "⚡",
  };

  return (
    <section className="relative mt-10 space-y-6">
      {/* ── Studio header ── */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#9ece6a]">
            ✓ x402 Unlocked · Customizer Studio
          </p>
          <h2 className="mt-1 text-2xl font-black tracking-tighter text-white">
            Slide Customizer Studio
          </h2>
          <p className="mt-1 text-sm text-[#787c99]">
            Pick a theme, edit slides, export your PPTX.
          </p>
        </div>

        <div className="flex flex-wrap items-start gap-3">
          <OnChainReceipt transactionId={transactionId} className="max-w-xs" />
          <motion.button
            type="button"
            onClick={downloadPptx}
            disabled={exporting}
            whileHover={{ scale: exporting ? 1 : 1.02 }}
            whileTap={{ scale: exporting ? 1 : 0.98 }}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition
              ${exportSuccess
                ? "bg-[#9ece6a] text-[#09090b] shadow-[0_0_20px_rgba(158,206,106,0.35)]"
                : "bg-[#7aa2f7] text-[#09090b] hover:bg-[#89b4fa] hover:shadow-[0_0_20px_rgba(122,162,247,0.35)]"
              } disabled:opacity-60`}
          >
            {exporting ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> Compiling PPTX…</>
            ) : exportSuccess ? (
              <><Check className="h-4 w-4" /> Downloaded!</>
            ) : (
              <><Download className="h-4 w-4" /> Download PPTX</>
            )}
          </motion.button>
        </div>
      </div>

      {/* ── Theme selector cards ── */}
      <div>
        <div className="mb-3 flex items-center gap-2">
          <Palette className="h-4 w-4 text-[#787c99]" />
          <p className="text-xs font-semibold uppercase tracking-widest text-[#787c99]">
            Gamma-Grade Theme
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {(Object.values(DECK_THEMES) as typeof DECK_THEMES[DeckThemeId][]).map((t) => {
            const active = themeId === t.id;
            return (
              <motion.button
                key={t.id}
                type="button"
                onClick={() => onThemeChange(t.id as DeckThemeId)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`relative flex flex-col items-start gap-2 overflow-hidden rounded-xl border p-3 text-left transition
                  ${active
                    ? "border-[#7aa2f7] bg-[#1a1f35] shadow-[0_0_16px_rgba(122,162,247,0.2)]"
                    : "border-[#1f2335] bg-[#0d0e17] hover:border-[#414868]"
                  }`}
              >
                {/* Colour swatch */}
                <div className="flex gap-1">
                  {[t.bg, t.accent, t.surface].map((c, i) => (
                    <div
                      key={i}
                      className="h-3 w-5 rounded-sm"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
                <div>
                  <p className="text-xs font-bold text-[#c0caf5]">
                    {t.emoji} {t.label}
                  </p>
                </div>
                {active && (
                  <motion.div
                    layoutId="theme-check"
                    className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#7aa2f7]"
                  >
                    <Check className="h-2.5 w-2.5 text-[#09090b]" />
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>
        {/* Current theme preview bar */}
        <div
          className="mt-2.5 h-1.5 w-full rounded-full overflow-hidden flex"
          aria-hidden="true"
        >
          {[
            theme?.bg ?? "#000",
            theme?.surface ?? "#111",
            theme?.accent ?? "#fff",
            theme?.accentSoft ?? "#333",
            theme?.muted ?? "#666",
          ].map((c, i) => (
            <div key={i} className="flex-1" style={{ backgroundColor: c }} />
          ))}
        </div>
      </div>

      {/* ── Main studio grid ── */}
      <div className="grid gap-5 lg:grid-cols-[300px_1fr]">
        {/* Sidebar */}
        <aside className="glass-panel max-h-[700px] space-y-4 overflow-y-auto rounded-2xl p-4">
          {/* Slide list */}
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-[#787c99]" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#787c99]">
                Slides
              </p>
            </div>
            <div className="space-y-0.5">
              {slides.map((s, i) => (
                <button
                  key={`${s.type}-${i}`}
                  type="button"
                  onClick={() => setSelected(i)}
                  className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition
                    ${selected === i
                      ? "bg-[#1f2335] text-[#7aa2f7]"
                      : "text-[#787c99] hover:bg-[#1a1b26] hover:text-[#c0caf5]"
                    }`}
                >
                  <span className="w-5 font-mono text-[10px] text-[#414868]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {SLIDE_LABELS[s.type]}
                </button>
              ))}
            </div>
          </div>

          {/* Content editor */}
          <div className="border-t border-[#1f2335] pt-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#787c99]">
                Content
              </p>
              <button
                type="button"
                onClick={aiRewrite}
                disabled={rewriting}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1f2335] px-2.5 py-1 text-xs text-[#787c99] transition hover:bg-[#1f2335] hover:text-[#c0caf5] disabled:opacity-50"
              >
                {rewriting ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <Wand2 className="h-3 w-3" />
                )}
                AI Polish
              </button>
            </div>
            <div className="space-y-3">
              {fields.map((field) => (
                <label key={field.path} className="block">
                  <span className="text-[11px] text-[#414868]">{field.label}</span>
                  {field.multiline ? (
                    <textarea
                      value={field.value}
                      onChange={(e) => updateField(field.path, e.target.value)}
                      rows={3}
                      className="mt-1 w-full resize-none rounded-lg border border-[#1f2335] bg-[#0d0e17]/60 px-2.5 py-2 text-xs text-[#c0caf5] outline-none transition placeholder:text-[#414868] focus:border-[#7aa2f7]/50"
                    />
                  ) : (
                    <input
                      value={field.value}
                      onChange={(e) => updateField(field.path, e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#1f2335] bg-[#0d0e17]/60 px-2.5 py-2 text-xs text-[#c0caf5] outline-none transition placeholder:text-[#414868] focus:border-[#7aa2f7]/50"
                    />
                  )}
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Slide preview */}
        <div className="space-y-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selected}-${themeId}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <SlidePreview
                slide={slide}
                themeId={themeId}
                index={selected}
                total={slides.length}
                className="shadow-2xl shadow-black/40"
              />
            </motion.div>
          </AnimatePresence>
          <div className="flex items-center gap-2 text-xs text-[#414868]">
            <Sparkles className="h-3.5 w-3.5" />
            Live preview updates with every edit and theme switch.
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Field flattener ─────────────────────────────────────────────────────────
interface FlatField {
  path: string;
  label: string;
  value: string;
  multiline?: boolean;
}

function flattenSlide(slide: PitchSlide): FlatField[] {
  switch (slide.type) {
    case "cover":
      return [
        { path: "companyName", label: "Company Name", value: slide.companyName },
        { path: "tagline", label: "Tagline", value: slide.tagline },
        { path: "description", label: "Description", value: slide.description, multiline: true },
        { path: "founders", label: "Founders", value: slide.founders },
        { path: "contact", label: "Contact", value: slide.contact },
      ];
    case "vision":
      return [
        { path: "headline", label: "Headline", value: slide.headline },
        { path: "body", label: "Body", value: slide.body, multiline: true },
      ];
    case "problem":
      return [
        { path: "headline", label: "Headline", value: slide.headline },
        { path: "painPoints.0", label: "Pain Point 1", value: slide.painPoints[0], multiline: true },
        { path: "painPoints.1", label: "Pain Point 2", value: slide.painPoints[1], multiline: true },
        { path: "painPoints.2", label: "Pain Point 3", value: slide.painPoints[2], multiline: true },
        { path: "impact", label: "Impact", value: slide.impact, multiline: true },
      ];
    case "existing-solutions":
      return slide.rows.flatMap((r, i) => [
        { path: `rows.${i}.solution`, label: `Solution ${i + 1}`, value: r.solution },
        { path: `rows.${i}.limitation`, label: `Limitation ${i + 1}`, value: r.limitation },
      ]);
    case "our-solution":
      return [
        { path: "headline", label: "Headline", value: slide.headline },
        ...slide.steps.map((s, i) => ({ path: `steps.${i}`, label: `Step ${i + 1}`, value: s })),
      ];
    case "product-demo":
      return [
        { path: "headline", label: "Headline", value: slide.headline },
        { path: "screenshotNote", label: "Screenshot note", value: slide.screenshotNote },
        ...slide.workflow.map((w, i) => ({ path: `workflow.${i}`, label: `Workflow ${i + 1}`, value: w })),
      ];
    case "technology":
      return [
        { path: "headline", label: "Headline", value: slide.headline },
        { path: "stack.frontend", label: "Frontend", value: slide.stack.frontend },
        { path: "stack.backend", label: "Backend", value: slide.stack.backend },
        { path: "stack.ai", label: "AI", value: slide.stack.ai },
        { path: "stack.database", label: "Database", value: slide.stack.database },
        { path: "stack.apis", label: "APIs", value: slide.stack.apis },
      ];
    case "market":
      return [
        { path: "headline", label: "Headline", value: slide.headline },
        { path: "tam", label: "TAM", value: slide.tam },
        { path: "sam", label: "SAM", value: slide.sam },
        { path: "som", label: "SOM", value: slide.som },
      ];
    case "business-model":
      return [
        { path: "headline", label: "Headline", value: slide.headline },
        ...slide.streams.flatMap((s, i) => [
          { path: `streams.${i}.name`, label: `Stream ${i + 1} name`, value: s.name },
          { path: `streams.${i}.detail`, label: `Stream ${i + 1} detail`, value: s.detail },
        ]),
      ];
    case "competition":
      return [
        { path: "headline", label: "Headline", value: slide.headline },
        { path: "competitorAName", label: "Competitor A", value: slide.competitorAName },
        { path: "competitorBName", label: "Competitor B", value: slide.competitorBName },
      ];
    case "gtm":
      return [
        { path: "headline", label: "Headline", value: slide.headline },
        ...slide.funnel.map((f, i) => ({ path: `funnel.${i}`, label: `Stage ${i + 1}`, value: f })),
      ];
    case "traction":
      return [
        { path: "headline", label: "Headline", value: slide.headline },
        ...slide.items.map((item, i) => ({ path: `items.${i}`, label: `Item ${i + 1}`, value: item, multiline: true })),
      ];
    case "roadmap":
      return [
        { path: "headline", label: "Headline", value: slide.headline },
        ...slide.milestones.flatMap((m, i) => [
          { path: `milestones.${i}.phase`, label: `Phase ${i + 1}`, value: m.phase },
          { path: `milestones.${i}.detail`, label: `Detail ${i + 1}`, value: m.detail },
        ]),
      ];
    case "team":
      return slide.members.flatMap((m, i) => [
        { path: `members.${i}.name`, label: `Member ${i + 1} name`, value: m.name },
        { path: `members.${i}.role`, label: `Member ${i + 1} role`, value: m.role },
        { path: `members.${i}.experience`, label: `Member ${i + 1} exp`, value: m.experience },
        { path: `members.${i}.skills`, label: `Member ${i + 1} skills`, value: m.skills },
      ]);
    case "ask":
      return [
        { path: "headline", label: "Headline", value: slide.headline },
        { path: "amount", label: "Amount", value: slide.amount },
        ...slide.breakdown.map((b, i) => ({ path: `breakdown.${i}.label`, label: `Bucket ${i + 1}`, value: b.label })),
      ];
    default:
      return [];
  }
}

// ─── Path setter ─────────────────────────────────────────────────────────────
function setByPath(obj: Record<string, unknown>, path: string, value: string) {
  const parts = path.split(".");
  let cur: Record<string, unknown> | unknown[] = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i]!;
    const nextKey = parts[i + 1]!;
    const asIndex = Number(key);
    if (Array.isArray(cur)) {
      cur = cur[asIndex] as Record<string, unknown> | unknown[];
    } else {
      if (!(key in cur)) {
        cur[key] = /^\d+$/.test(nextKey) ? [] : {};
      }
      cur = cur[key] as Record<string, unknown> | unknown[];
    }
  }
  const last = parts[parts.length - 1]!;
  if (Array.isArray(cur)) {
    cur[Number(last)] = value;
  } else {
    cur[last] = value;
  }
}

// ─── AI polish stub ──────────────────────────────────────────────────────────
function applyAiPolish(slide: PitchSlide) {
  switch (slide.type) {
    case "cover":
      slide.tagline = `${slide.tagline.replace(/\.$/, "")} — investor-ready.`;
      slide.description = `Refined: ${slide.description}`;
      break;
    case "vision":
      slide.body = `AI rewrite: ${slide.body}`;
      break;
    case "problem":
      slide.painPoints = slide.painPoints.map(
        (p) => (p.startsWith("Refined — ") ? p : `Refined — ${p}`),
      ) as [string, string, string];
      break;
    case "ask":
      slide.headline = "The Ask";
      break;
    default: {
      if ("headline" in slide && typeof slide.headline === "string") {
        slide.headline = slide.headline.replace(/\s*— polished$/, "") + " — polished";
      }
    }
  }
}
