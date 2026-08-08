"use client";

import { DECK_THEMES, SLIDE_LABELS, type DeckThemeId, type PitchSlide } from "@/lib/types";

interface SlidePreviewProps {
  slide: PitchSlide;
  themeId: DeckThemeId;
  index: number;
  total: number;
  className?: string;
}

export function SlidePreview({
  slide,
  themeId,
  index,
  total,
  className = "",
}: SlidePreviewProps) {
  const theme = DECK_THEMES[themeId] || DECK_THEMES["cyberpunk-obsidian"] || {
    id: "cyberpunk-obsidian", label: "Cyberpunk Obsidian", emoji: "⚡",
    bg: "#0d0d14", surface: "#141420", text: "#e2e8ff",
    muted: "#8892b0", accent: "#7aa2f7", accentSoft: "#1a1f35",
    border: "#1f2335", isLight: false,
  };

  return (
    <div
      className={`relative aspect-video w-full overflow-hidden rounded-xl border shadow-xl ${className}`}
      style={{
        background: theme.bg,
        borderColor: theme.border,
        color: theme.text,
      }}
    >
      <div className="absolute inset-0 p-5 sm:p-7">
        <div className="mb-3 flex items-center justify-between text-[10px] tracking-[0.16em] uppercase"
          style={{ color: theme.muted }}
        >
          <span>{SLIDE_LABELS[slide.type]}</span>
          <span>
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        <SlideBody slide={slide} themeId={themeId} />
      </div>
    </div>
  );
}

function SlideBody({ slide, themeId }: { slide: PitchSlide; themeId: DeckThemeId }) {
  const theme = DECK_THEMES[themeId] || DECK_THEMES["cyberpunk-obsidian"] || {
    id: "cyberpunk-obsidian", label: "Cyberpunk Obsidian", emoji: "⚡",
    bg: "#0d0d14", surface: "#141420", text: "#e2e8ff",
    muted: "#8892b0", accent: "#7aa2f7", accentSoft: "#1a1f35",
    border: "#1f2335", isLight: false,
  };

  switch (slide.type) {
    case "cover":
      return (
        <div className="flex h-[calc(100%-1.5rem)] flex-col justify-center">
          <div
            className="mb-3 inline-flex w-fit rounded-md border px-2.5 py-1 text-[10px] font-medium"
            style={{ borderColor: theme.border, color: theme.muted }}
          >
            {slide.logoPlaceholder}
          </div>
          <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {slide.companyName}
          </h3>
          <p className="mt-1 text-sm" style={{ color: theme.accent }}>
            {slide.tagline}
          </p>
          <p className="mt-3 max-w-lg text-xs leading-relaxed sm:text-sm" style={{ color: theme.muted }}>
            {slide.description}
          </p>
          <p className="mt-auto pt-4 text-[11px]" style={{ color: theme.muted }}>
            {slide.founders} · {slide.contact}
          </p>
        </div>
      );
    case "vision":
      return (
        <>
          <h3 className="text-xl font-semibold sm:text-2xl">{slide.headline}</h3>
          <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: theme.muted }}>
            {slide.body}
          </p>
        </>
      );
    case "problem":
      return (
        <>
          <h3 className="text-xl font-semibold">{slide.headline}</h3>
          <ul className="mt-3 space-y-2">
            {slide.painPoints.map((p) => (
              <li
                key={p}
                className="rounded-lg border px-3 py-2 text-xs sm:text-sm"
                style={{ borderColor: theme.border, background: theme.surface }}
              >
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs" style={{ color: theme.muted }}>
            Impact: {slide.impact}
          </p>
        </>
      );
    case "existing-solutions":
      return (
        <>
          <h3 className="text-xl font-semibold">{slide.headline}</h3>
          <div className="mt-3 overflow-hidden rounded-lg border text-xs" style={{ borderColor: theme.border }}>
            <div className="grid grid-cols-2 border-b px-3 py-2 font-medium" style={{ borderColor: theme.border, background: theme.surface }}>
              <span>Solution</span>
              <span>Limitation</span>
            </div>
            {slide.rows.map((r) => (
              <div key={r.solution} className="grid grid-cols-2 border-b px-3 py-2 last:border-0" style={{ borderColor: theme.border }}>
                <span>{r.solution}</span>
                <span style={{ color: theme.muted }}>{r.limitation}</span>
              </div>
            ))}
          </div>
        </>
      );
    case "our-solution":
      return (
        <>
          <h3 className="text-xl font-semibold">{slide.headline}</h3>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {slide.steps.map((step, i) => (
              <div
                key={step}
                className="rounded-lg border p-2.5 text-center"
                style={{ borderColor: theme.border, background: theme.surface }}
              >
                <div className="text-sm font-semibold" style={{ color: theme.accent }}>
                  {i + 1}
                </div>
                <p className="mt-1 text-[10px] leading-snug sm:text-xs" style={{ color: theme.muted }}>
                  {step}
                </p>
              </div>
            ))}
          </div>
        </>
      );
    case "product-demo":
      return (
        <>
          <h3 className="text-xl font-semibold">{slide.headline}</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-[1.4fr_1fr]">
            <div
              className="flex min-h-28 items-center justify-center rounded-lg border text-xs"
              style={{ borderColor: theme.border, background: theme.surface, color: theme.muted }}
            >
              {slide.screenshotNote}
            </div>
            <ol className="space-y-1.5 text-xs sm:text-sm">
              {slide.workflow.map((w, i) => (
                <li key={w}>
                  {i + 1}. {w}
                </li>
              ))}
            </ol>
          </div>
        </>
      );
    case "technology":
      return (
        <>
          <h3 className="text-xl font-semibold">{slide.headline}</h3>
          <dl className="mt-3 space-y-1.5 text-xs sm:text-sm">
            {Object.entries(slide.stack).map(([k, v]) => (
              <div key={k} className="flex gap-3">
                <dt className="w-20 shrink-0 font-medium uppercase" style={{ color: theme.accent }}>
                  {k}
                </dt>
                <dd style={{ color: theme.muted }}>{v}</dd>
              </div>
            ))}
          </dl>
        </>
      );
    case "market":
      return (
        <>
          <h3 className="text-xl font-semibold">{slide.headline}</h3>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              ["TAM", slide.tam],
              ["SAM", slide.sam],
              ["SOM", slide.som],
            ].map(([k, v]) => (
              <div
                key={k}
                className="rounded-lg border p-3 text-center"
                style={{ borderColor: theme.border, background: theme.surface }}
              >
                <div className="text-xs font-semibold" style={{ color: theme.accent }}>
                  {k}
                </div>
                <p className="mt-2 text-[10px] leading-snug sm:text-xs" style={{ color: theme.muted }}>
                  {v}
                </p>
              </div>
            ))}
          </div>
        </>
      );
    case "business-model":
      return (
        <>
          <h3 className="text-xl font-semibold">{slide.headline}</h3>
          <div className="mt-3 space-y-2">
            {slide.streams.map((s) => (
              <div
                key={s.name}
                className="rounded-lg border px-3 py-2"
                style={{ borderColor: theme.border, background: theme.surface }}
              >
                <div className="text-sm font-medium">{s.name}</div>
                <div className="text-xs" style={{ color: theme.muted }}>
                  {s.detail}
                </div>
              </div>
            ))}
          </div>
        </>
      );
    case "competition":
      return (
        <>
          <h3 className="text-xl font-semibold">{slide.headline}</h3>
          <div className="mt-3 overflow-x-auto text-[10px] sm:text-xs">
            <div
              className="grid min-w-[420px] grid-cols-4 gap-px rounded-lg border p-2"
              style={{ borderColor: theme.border, background: theme.surface }}
            >
              <span className="font-medium">Feature</span>
              <span className="font-medium">Us</span>
              <span className="font-medium">{slide.competitorAName}</span>
              <span className="font-medium">{slide.competitorBName}</span>
              {slide.features.map((f, i) => (
                <div key={f} className="contents">
                  <span className="py-1">{f}</span>
                  <span className="py-1" style={{ color: theme.accent }}>
                    {slide.us[i]}
                  </span>
                  <span className="py-1" style={{ color: theme.muted }}>
                    {slide.competitorA[i]}
                  </span>
                  <span className="py-1" style={{ color: theme.muted }}>
                    {slide.competitorB[i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </>
      );
    case "gtm":
      return (
        <>
          <h3 className="text-xl font-semibold">{slide.headline}</h3>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {slide.funnel.map((stage, i) => (
              <div key={stage} className="flex items-center gap-2">
                <span
                  className="rounded-full border px-3 py-1.5 text-xs font-medium"
                  style={{ borderColor: theme.border, background: theme.surface }}
                >
                  {stage}
                </span>
                {i < slide.funnel.length - 1 && (
                  <span style={{ color: theme.muted }}>→</span>
                )}
              </div>
            ))}
          </div>
        </>
      );
    case "traction":
      return (
        <>
          <h3 className="text-xl font-semibold">{slide.headline}</h3>
          <ul className="mt-4 space-y-2 text-sm" style={{ color: theme.muted }}>
            {slide.items.map((item) => (
              <li key={item}>▸ {item}</li>
            ))}
          </ul>
        </>
      );
    case "roadmap":
      return (
        <>
          <h3 className="text-xl font-semibold">{slide.headline}</h3>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {slide.milestones.map((m) => (
              <div
                key={m.phase}
                className="rounded-lg border p-3"
                style={{ borderColor: theme.border, background: theme.surface }}
              >
                <div className="text-sm font-semibold" style={{ color: theme.accent }}>
                  {m.phase}
                </div>
                <p className="mt-1 text-[10px] leading-snug" style={{ color: theme.muted }}>
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
        </>
      );
    case "team":
      return (
        <>
          <h3 className="text-xl font-semibold">{slide.headline}</h3>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {slide.members.map((m) => (
              <div
                key={m.name}
                className="rounded-lg border p-2.5 text-center"
                style={{ borderColor: theme.border, background: theme.surface }}
              >
                <div
                  className="mx-auto mb-2 h-8 w-8 rounded-full"
                  style={{ background: theme.border }}
                />
                <div className="text-xs font-medium">{m.name}</div>
                <div className="text-[10px]" style={{ color: theme.accent }}>
                  {m.role}
                </div>
                <div className="mt-1 text-[9px] leading-snug" style={{ color: theme.muted }}>
                  {m.experience}
                </div>
              </div>
            ))}
          </div>
        </>
      );
    case "ask":
      return (
        <>
          <h3 className="text-xl font-semibold">{slide.headline}</h3>
          <p className="mt-2 text-2xl font-semibold" style={{ color: theme.accent }}>
            {slide.amount}
          </p>
          <div className="mt-4 space-y-2">
            {slide.breakdown.map((b) => (
              <div key={b.label} className="flex items-center gap-3 text-xs">
                <span className="w-24 shrink-0">{b.label}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full" style={{ background: theme.surface }}>
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${b.percent}%`, background: theme.accent }}
                  />
                </div>
                <span className="w-8 text-right" style={{ color: theme.muted }}>
                  {b.percent}%
                </span>
              </div>
            ))}
          </div>
        </>
      );
    default:
      return null;
  }
}
