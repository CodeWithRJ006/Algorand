/**
 * pptxBuilder.ts
 * Repo2Pitch — Presentation Compiler
 *
 * 5 Gamma-Grade themes · Native bar/pie charts · Geometric image placeholders
 */

import PptxGenJS from "pptxgenjs";
import { DECK_THEMES, SLIDE_LABELS, type DeckThemeId, type PitchSlide } from "./types";

// ─── Constants ────────────────────────────────────────────────────────────────
const FONT = "Helvetica";
const FONT_TITLE = "Arial";
const SLIDE_W = 10;
const SLIDE_H = 5.625;

// ─── Palette derived from theme ───────────────────────────────────────────────
interface Palette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  accent: string;
  accentLight: string;
  border: string;
  headerBg: string;
  headerText: string;
  isLight: boolean;
  // chart colours array
  chartColors: string[];
}

function hex(c: string) {
  return c.startsWith("#") ? c.slice(1) : c;
}

function derivePalette(id: DeckThemeId): Palette {
  const t = DECK_THEMES[id];
  const light = t.isLight;

  const chartSets: Record<DeckThemeId, string[]> = {
    "cyberpunk-obsidian": ["7AA2F7", "BB9AF7", "7DCFFF", "9ECE6A", "FF9E64", "F7768E"],
    "executive-slate":    ["38BDF8", "818CF8", "34D399", "FBBF24", "FB7185", "A78BFA"],
    "clean-studio":       ["0EA5E9", "6366F1", "10B981", "F59E0B", "EF4444", "8B5CF6"],
    "sunset-venture":     ["FB923C", "F472B6", "A78BFA", "34D399", "FBBF24", "F87171"],
    "deep-forest":        ["4ADE80", "86EFAC", "6EE7B7", "BEF264", "FDE047", "34D399"],
  };

  return {
    bg:          hex(t.bg),
    surface:     hex(t.surface),
    surfaceAlt:  hex(t.accentSoft),
    text:        hex(t.text),
    muted:       hex(t.muted),
    accent:      hex(t.accent),
    accentLight: hex(t.accentSoft),
    border:      hex(t.border),
    headerBg:    light ? hex(t.accent) : hex(t.surface),
    headerText:  light ? "FFFFFF" : hex(t.text),
    isLight:     light,
    chartColors: chartSets[id],
  };
}

// ─── Layout helpers ───────────────────────────────────────────────────────────
function applyBackground(slide: PptxGenJS.Slide, p: Palette, index: number, total: number) {
  slide.background = { color: p.bg };

  // Left accent stripe
  slide.addShape("rect", {
    x: 0, y: 0, w: 0.1, h: SLIDE_H,
    fill: { color: p.accent },
  });

  // Subtle bottom bar
  slide.addShape("rect", {
    x: 0, y: SLIDE_H - 0.055, w: SLIDE_W, h: 0.055,
    fill: { color: p.surface },
  });

  // Watermark brand
  slide.addText("Repo2Pitch x402", {
    x: 0.45, y: SLIDE_H - 0.33, w: 2.5, h: 0.22,
    fontSize: 7, fontFace: FONT, color: p.muted, bold: false,
  });

  // Slide counter
  slide.addText(`${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`, {
    x: SLIDE_W - 1.1, y: SLIDE_H - 0.33, w: 0.9, h: 0.22,
    fontSize: 7, fontFace: FONT, color: p.muted, align: "right",
  });
}

function addHeader(slide: PptxGenJS.Slide, p: Palette, tag: string, title: string) {
  slide.addText(tag.toUpperCase(), {
    x: 0.45, y: 0.34, w: 9, h: 0.26,
    fontSize: 9, fontFace: FONT, color: p.accent, bold: true, charSpacing: 3,
  });
  slide.addText(title, {
    x: 0.45, y: 0.66, w: 9.2, h: 0.72,
    fontSize: 26, fontFace: FONT_TITLE, color: p.text, bold: true,
  });
  slide.addShape("rect", {
    x: 0.45, y: 1.42, w: 2.2, h: 0.055,
    fill: { color: p.accent },
  });
}

function addTable(
  slide: PptxGenJS.Slide,
  p: Palette,
  headers: string[],
  rows: string[][],
  opts: { x: number; y: number; w: number; colW: number[] },
) {
  const hRow = headers.map((h) => ({
    text: h,
    options: {
      bold: true,
      color: p.headerText,
      fill: { color: p.headerBg },
      fontFace: FONT, fontSize: 11,
      valign: "middle" as const,
    },
  }));
  const dRows = rows.map((row, ri) =>
    row.map((cell, ci) => ({
      text: cell,
      options: {
        color: ci === 0 ? p.text : p.muted,
        fill: { color: ri % 2 === 0 ? p.surface : p.surfaceAlt },
        fontFace: FONT, fontSize: 10,
        valign: "middle" as const,
        bold: ci === 0,
      },
    })),
  );
  slide.addTable([hRow, ...dRows], {
    x: opts.x, y: opts.y, w: opts.w, colW: opts.colW,
    border: { pt: 0.5, color: p.border },
    rowH: 0.42,
  });
}

/**
 * Geometric placeholder with a "camera" icon made of shapes + label
 */
function addImagePlaceholder(
  slide: PptxGenJS.Slide,
  p: Palette,
  x: number, y: number, w: number, h: number,
  label: string,
  imageUrl?: string,
) {
  if (imageUrl) {
    slide.addImage({ x, y, w, h, path: imageUrl, sizing: { type: "cover", w, h } });
    return;
  }
  // Outer rounded box
  slide.addShape("roundRect", {
    x, y, w, h,
    fill: { color: p.surface },
    line: { color: p.border, width: 1.2, dashType: "dash" },
    rectRadius: 0.08,
  });

  // Decorative grid lines
  const cols = 3; const rows = 2;
  for (let c = 1; c < cols; c++) {
    slide.addShape("rect", {
      x: x + (c / cols) * w, y, w: 0.005, h,
      fill: { color: p.border, transparency: 60 },
    });
  }
  for (let r = 1; r < rows; r++) {
    slide.addShape("rect", {
      x, y: y + (r / rows) * h, w, h: 0.005,
      fill: { color: p.border, transparency: 60 },
    });
  }

  // Camera body
  const cx = x + w / 2 - 0.35;
  const cy = y + h / 2 - 0.22;
  slide.addShape("roundRect", {
    x: cx, y: cy, w: 0.7, h: 0.48,
    fill: { color: p.surfaceAlt },
    line: { color: p.muted, width: 1 },
    rectRadius: 0.04,
  });
  // Lens
  slide.addShape("ellipse", {
    x: cx + 0.2, y: cy + 0.1, w: 0.3, h: 0.3,
    fill: { color: p.muted, transparency: 40 },
    line: { color: p.accent, width: 1 },
  });
  // Viewfinder bump
  slide.addShape("roundRect", {
    x: cx + 0.22, y: cy - 0.1, w: 0.26, h: 0.12,
    fill: { color: p.surfaceAlt },
    line: { color: p.muted, width: 0.75 },
    rectRadius: 0.03,
  });

  // Label
  slide.addText(label, {
    x, y: y + h * 0.68, w, h: 0.38,
    align: "center", fontSize: 9, fontFace: FONT,
    color: p.muted, italic: true,
  });
}

/**
 * Avatar placeholder: coloured circle + initials
 */
function addAvatarPlaceholder(
  slide: PptxGenJS.Slide,
  p: Palette,
  x: number, y: number, size: number,
  initials: string,
  colorHex: string,
  imageUrl?: string,
) {
  if (imageUrl) {
    slide.addImage({ x, y, w: size, h: size, path: imageUrl, rounding: true, sizing: { type: "cover", w: size, h: size } });
    return;
  }
  slide.addShape("ellipse", {
    x, y, w: size, h: size,
    fill: { color: colorHex, transparency: 30 },
    line: { color: colorHex, width: 2 },
  });
  slide.addText(initials.slice(0, 2).toUpperCase(), {
    x, y: y + size * 0.28, w: size, h: size * 0.45,
    align: "center", fontSize: size * 16,
    fontFace: FONT, bold: true, color: p.text,
  });
}

// ─── Main export ─────────────────────────────────────────────────────────────
export async function buildPptx(
  slides: PitchSlide[],
  themeId: DeckThemeId,
  fileName = "repo2pitch-deck.pptx",
): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.defineLayout({ name: "WIDESCREEN", width: SLIDE_W, height: SLIDE_H });
  pptx.layout = "WIDESCREEN";
  pptx.author = "Repo2Pitch x402";
  pptx.title = "Repo2Pitch Investor Deck";
  pptx.company = "Repo2Pitch";
  pptx.subject = "Investor Pitch Deck — Generated by Repo2Pitch x402";

  const p = derivePalette(themeId);
  const total = slides.length;

  slides.forEach((data, index) => {
    const s = pptx.addSlide();
    const tag = SLIDE_LABELS[data.type];
    applyBackground(s, p, index, total);

    switch (data.type) {
      // ── 01 COVER ────────────────────────────────────────────────────────────
      case "cover": {
        // Large accent block top-right
        s.addShape("rect", {
          x: 6.5, y: 0, w: 3.5, h: SLIDE_H,
          fill: { color: p.surface },
        });
        // Decorative diagonal
        s.addShape("rect", {
          x: 6.2, y: 0, w: 0.35, h: SLIDE_H,
          fill: { color: p.accent, transparency: 70 },
        });

        // Logo badge
        slide_logoBox(s, p, data.logoPlaceholder);

        s.addText(data.companyName, {
          x: 0.45, y: 1.2, w: 5.8, h: 1.1,
          fontSize: 44, fontFace: FONT_TITLE, bold: true, color: p.text,
        });
        s.addShape("rect", {
          x: 0.45, y: 2.4, w: 2.8, h: 0.055,
          fill: { color: p.accent },
        });
        s.addText(data.tagline, {
          x: 0.45, y: 2.6, w: 5.8, h: 0.55,
          fontSize: 18, fontFace: FONT, color: p.accent, bold: true,
        });
        s.addText(data.description, {
          x: 0.45, y: 3.25, w: 5.6, h: 1.1,
          fontSize: 12, fontFace: FONT, color: p.muted, lineSpacingMultiple: 1.3,
        });

        // Founders bar
        s.addShape("roundRect", {
          x: 0.45, y: 4.6, w: 5.6, h: 0.6,
          fill: { color: p.surface },
          line: { color: p.border, width: 0.75 },
          rectRadius: 0.05,
        });
        s.addText(`${data.founders}   ·   ${data.contact}`, {
          x: 0.65, y: 4.75, w: 5.2, h: 0.3,
          fontSize: 10, fontFace: FONT, color: p.muted,
        });

        // Right panel: "Powered by Algorand"
        s.addText("POWERED BY", {
          x: 6.6, y: 1.5, w: 3, h: 0.25,
          fontSize: 8, fontFace: FONT, color: p.muted, charSpacing: 3,
        });
        s.addText("ALGORAND", {
          x: 6.6, y: 1.8, w: 3, h: 0.6,
          fontSize: 28, fontFace: FONT_TITLE, bold: true, color: p.accent,
        });
        s.addText("x402 · TestNet", {
          x: 6.6, y: 2.45, w: 3, h: 0.3,
          fontSize: 10, fontFace: FONT, color: p.muted,
        });
        slide_logoBox(s, p, data.logoPlaceholder);
        if (data.imageUrl) {
          addImagePlaceholder(s, p, 6.65, 3.0, 2.9, 2.1, "App Screenshot", data.imageUrl);
        } else {
          addImagePlaceholder(s, p, 6.65, 3.0, 2.9, 2.1, "App Screenshot");
        }
        break;
      }

      // ── 02 VISION ──────────────────────────────────────────────────────────
      case "vision": {
        addHeader(s, p, tag, data.headline);
        s.addShape("roundRect", {
          x: 0.45, y: 1.65, w: 9.1, h: 3.1,
          fill: { color: p.surface },
          line: { color: p.border, width: 0.75 },
          rectRadius: 0.1,
        });
        // Quote mark decoration
        s.addText("\u201c", {
          x: 0.7, y: 1.7, w: 0.8, h: 0.9,
          fontSize: 72, fontFace: FONT_TITLE, color: p.accent,
          bold: true,
        });
        s.addText(data.body, {
          x: 1.25, y: 2.05, w: 8.0, h: 2.5,
          fontSize: 16, fontFace: FONT, color: p.muted, lineSpacingMultiple: 1.4,
        });
        break;
      }

      // ── 03 PROBLEM ─────────────────────────────────────────────────────────
      case "problem": {
        addHeader(s, p, tag, data.headline);
        data.painPoints.forEach((point, i) => {
          const y = 1.65 + i * 0.96;
          s.addShape("roundRect", {
            x: 0.45, y, w: 9.1, h: 0.8,
            fill: { color: i % 2 === 0 ? p.surface : p.surfaceAlt },
            line: { color: p.border, width: 0.75 },
            rectRadius: 0.07,
          });
          // Number badge
          s.addShape("ellipse", {
            x: 0.65, y: y + 0.18, w: 0.44, h: 0.44,
            fill: { color: p.accent },
          });
          s.addText(String(i + 1), {
            x: 0.65, y: y + 0.23, w: 0.44, h: 0.28,
            align: "center", fontSize: 13, fontFace: FONT, bold: true, color: p.bg,
          });
          s.addText(point, {
            x: 1.25, y: y + 0.2, w: 7.8, h: 0.45,
            fontSize: 12, fontFace: FONT, color: p.text,
          });
        });
        s.addText(`⚡ Impact: ${data.impact}`, {
          x: 0.45, y: 4.82, w: 9.1, h: 0.28,
          fontSize: 10, fontFace: FONT, color: p.accent, italic: true,
        });
        break;
      }

      // ── 04 EXISTING SOLUTIONS ──────────────────────────────────────────────
      case "existing-solutions": {
        addHeader(s, p, tag, data.headline);
        addTable(s, p,
          ["Existing Solution", "Limitation"],
          data.rows.map((r) => [r.solution, r.limitation]),
          { x: 0.45, y: 1.62, w: 9.1, colW: [3.4, 5.7] },
        );
        break;
      }

      // ── 05 OUR SOLUTION ────────────────────────────────────────────────────
      case "our-solution": {
        addHeader(s, p, tag, data.headline);
        const stepW = Math.min(2.1, 9.1 / data.steps.length - 0.1);
        data.steps.forEach((step, i) => {
          const x = 0.45 + i * (stepW + 0.15);
          s.addShape("roundRect", {
            x, y: 1.7, w: stepW, h: 3.1,
            fill: { color: p.surface },
            line: { color: p.border, width: 1 },
            rectRadius: 0.1,
          });
          s.addShape("ellipse", {
            x: x + stepW / 2 - 0.3, y: 1.95, w: 0.6, h: 0.6,
            fill: { color: p.chartColors[i % p.chartColors.length] ?? p.accent },
          });
          s.addText(String(i + 1), {
            x: x + stepW / 2 - 0.3, y: 2.1, w: 0.6, h: 0.3,
            align: "center", fontSize: 14, fontFace: FONT, bold: true, color: p.bg,
          });
          s.addText(step, {
            x: x + 0.12, y: 2.75, w: stepW - 0.24, h: 1.8,
            align: "center", fontSize: 10, fontFace: FONT, color: p.muted, lineSpacingMultiple: 1.2,
          });
          // Arrow connector
          if (i < data.steps.length - 1) {
            s.addText("→", {
              x: x + stepW - 0.05, y: 3.0, w: 0.2, h: 0.3,
              fontSize: 14, color: p.accent, align: "center",
            });
          }
        });
        break;
      }

      // ── 06 PRODUCT DEMO ────────────────────────────────────────────────────
      case "product-demo": {
        addHeader(s, p, tag, data.headline);
        // Large screenshot placeholder
        addImagePlaceholder(s, p, 0.45, 1.6, 5.5, 3.5, data.screenshotNote, data.imageUrl);
        // Workflow panel
        s.addShape("roundRect", {
          x: 6.15, y: 1.6, w: 3.4, h: 3.5,
          fill: { color: p.surface },
          line: { color: p.border, width: 0.75 },
          rectRadius: 0.08,
        });
        s.addText("USER WORKFLOW", {
          x: 6.3, y: 1.78, w: 3.1, h: 0.28,
          fontSize: 8, fontFace: FONT, bold: true, color: p.accent, charSpacing: 2,
        });
        data.workflow.forEach((w, i) => {
          s.addShape("ellipse", {
            x: 6.35, y: 2.22 + i * 0.72, w: 0.28, h: 0.28,
            fill: { color: p.chartColors[i % p.chartColors.length] ?? p.accent },
          });
          s.addText(w, {
            x: 6.75, y: 2.2 + i * 0.72, w: 2.6, h: 0.35,
            fontSize: 10, fontFace: FONT, color: p.text,
          });
          if (i < data.workflow.length - 1) {
            s.addShape("rect", {
              x: 6.48, y: 2.5 + i * 0.72, w: 0.02, h: 0.44,
              fill: { color: p.border },
            });
          }
        });
        break;
      }

      // ── 07 TECHNOLOGY ──────────────────────────────────────────────────────
      case "technology": {
        addHeader(s, p, tag, data.headline);
        Object.entries(data.stack).forEach(([key, val], i) => {
          const y = 1.65 + i * 0.57;
          // Label pill
          s.addShape("roundRect", {
            x: 0.45, y: y + 0.04, w: 1.5, h: 0.36,
            fill: { color: p.chartColors[i % p.chartColors.length] + "30" },
            line: { color: p.chartColors[i % p.chartColors.length] + "80", width: 0.75 },
            rectRadius: 0.06,
          });
          s.addText(key.toUpperCase(), {
            x: 0.45, y: y + 0.09, w: 1.5, h: 0.26,
            align: "center", fontSize: 9, fontFace: FONT, bold: true,
            color: p.chartColors[i % p.chartColors.length] ?? p.accent,
          });
          s.addText(val, {
            x: 2.1, y: y + 0.08, w: 4.1, h: 0.3,
            fontSize: 12, fontFace: FONT, color: p.text,
          });
        });
        addImagePlaceholder(s, p, 6.7, 1.6, 2.8, 3.35, data.architectureNote, data.imageUrl);
        break;
      }

      // ── 08 MARKET OPPORTUNITY — Bar Chart ──────────────────────────────────
      case "market": {
        addHeader(s, p, tag, data.headline);

        // Real PptxGenJS bar chart
        s.addChart(pptx.ChartType.bar, [
          {
            name: "Market Size (USD)",
            labels: ["TAM", "SAM", "SOM"],
            values: [data.tamValue, data.samValue, data.somValue],
          },
        ], {
          x: 0.45, y: 1.62, w: 5.5, h: 3.6,
          chartColors: [p.chartColors[0] ?? p.accent, p.chartColors[1] ?? p.accent, p.chartColors[2] ?? p.accent],
          showLegend: false,
          showValue: true,
          valAxisLabelColor: p.muted,
          catAxisLabelColor: p.muted,
          valGridLine: { style: "none" },
          plotAreaBkgdColor: p.bg,
          valAxisLineShow: false,
          catAxisLineShow: false,
          dataLabelFontSize: 10,
          dataLabelColor: p.text,
          barGapWidthPct: 55,
        });

        // Side summary cards
        const items = [
          { label: "TAM", value: data.tam, color: p.chartColors[0] ?? p.accent },
          { label: "SAM", value: data.sam, color: p.chartColors[1] ?? p.accent },
          { label: "SOM", value: data.som, color: p.chartColors[2] ?? p.accent },
        ];
        items.forEach((item, i) => {
          const y = 1.65 + i * 1.2;
          s.addShape("roundRect", {
            x: 6.15, y, w: 3.4, h: 1.05,
            fill: { color: p.surface },
            line: { color: item.color + "60", width: 1 },
            rectRadius: 0.08,
          });
          s.addShape("rect", {
            x: 6.15, y, w: 0.08, h: 1.05,
            fill: { color: item.color },
          });
          s.addText(item.label, {
            x: 6.35, y: y + 0.1, w: 3.0, h: 0.35,
            fontSize: 15, fontFace: FONT, bold: true, color: item.color,
          });
          s.addText(item.value, {
            x: 6.35, y: y + 0.48, w: 3.0, h: 0.42,
            fontSize: 10, fontFace: FONT, color: p.muted, lineSpacingMultiple: 1.1,
          });
        });
        break;
      }

      // ── 09 BUSINESS MODEL ──────────────────────────────────────────────────
      case "business-model": {
        addHeader(s, p, tag, data.headline);
        data.streams.forEach((stream, i) => {
          const y = 1.65 + i * 1.1;
          s.addShape("roundRect", {
            x: 0.45, y, w: 9.1, h: 0.94,
            fill: { color: i % 2 === 0 ? p.surface : p.surfaceAlt },
            line: { color: p.border, width: 0.75 },
            rectRadius: 0.08,
          });
          s.addShape("rect", {
            x: 0.45, y, w: 0.1, h: 0.94,
            fill: { color: p.chartColors[i % p.chartColors.length] ?? p.accent },
          });
          s.addText(stream.name, {
            x: 0.75, y: y + 0.1, w: 8.5, h: 0.35,
            fontSize: 14, fontFace: FONT, bold: true, color: p.text,
          });
          s.addText(stream.detail, {
            x: 0.75, y: y + 0.5, w: 8.5, h: 0.3,
            fontSize: 11, fontFace: FONT, color: p.muted,
          });
        });
        break;
      }

      // ── 10 COMPETITION ─────────────────────────────────────────────────────
      case "competition": {
        addHeader(s, p, tag, data.headline);
        addTable(s, p,
          ["Feature", "Us ✓", data.competitorAName, data.competitorBName],
          data.features.map((f, i) => [
            f,
            data.us[i] ?? "—",
            data.competitorA[i] ?? "—",
            data.competitorB[i] ?? "—",
          ]),
          { x: 0.45, y: 1.62, w: 9.1, colW: [2.5, 1.9, 2.35, 2.35] },
        );
        break;
      }

      // ── 11 GO-TO-MARKET ────────────────────────────────────────────────────
      case "gtm": {
        addHeader(s, p, tag, data.headline);
        // Funnel shape (manual trapezoids)
        data.funnel.forEach((stage, i) => {
          const tw = 8.2 - i * 1.2;
          const x = (9.5 - tw) / 2;
          const y = 1.65 + i * 0.82;
          s.addShape("roundRect", {
            x, y, w: tw, h: 0.72,
            fill: { color: p.chartColors[i % p.chartColors.length] + "CC", transparency: 10 },
            line: { color: p.border, width: 0.5 },
            rectRadius: 0.04,
          });
          s.addText(`${String(i + 1).padStart(2, "0")}  ${stage}`, {
            x, y: y + 0.18, w: tw, h: 0.36,
            align: "center", fontSize: 12, fontFace: FONT, bold: true,
            color: p.isLight ? p.bg : p.text,
          });
        });
        break;
      }

      // ── 12 TRACTION ────────────────────────────────────────────────────────
      case "traction": {
        addHeader(s, p, tag, data.headline);
        data.items.forEach((item, i) => {
          s.addShape("roundRect", {
            x: 0.45, y: 1.65 + i * 0.82, w: 9.1, h: 0.68,
            fill: { color: i % 2 === 0 ? p.surface : p.surfaceAlt },
            line: { color: p.border, width: 0.5 },
            rectRadius: 0.07,
          });
          s.addShape("ellipse", {
            x: 0.65, y: 1.82 + i * 0.82, w: 0.3, h: 0.3,
            fill: { color: p.chartColors[i % p.chartColors.length] ?? p.accent },
          });
          s.addText(item, {
            x: 1.1, y: 1.8 + i * 0.82, w: 8.1, h: 0.38,
            fontSize: 12, fontFace: FONT, color: p.text,
          });
        });
        break;
      }

      // ── 13 ROADMAP ─────────────────────────────────────────────────────────
      case "roadmap": {
        addHeader(s, p, tag, data.headline);
        data.milestones.forEach((m, i) => {
          const x = 0.45 + i * 2.35;
          s.addShape("roundRect", {
            x, y: 1.7, w: 2.15, h: 3.15,
            fill: { color: p.surface },
            line: { color: p.chartColors[i % p.chartColors.length] + "80", width: 1.2 },
            rectRadius: 0.1,
          });
          // Phase header band
          s.addShape("roundRect", {
            x, y: 1.7, w: 2.15, h: 0.55,
            fill: { color: p.chartColors[i % p.chartColors.length] + "30" },
            rectRadius: 0.1,
          });
          s.addText(m.phase, {
            x, y: 1.82, w: 2.15, h: 0.32,
            align: "center", fontSize: 13, fontFace: FONT, bold: true,
            color: p.chartColors[i % p.chartColors.length] ?? p.accent,
          });
          s.addText(m.detail, {
            x: x + 0.12, y: 2.48, w: 1.9, h: 2.15,
            align: "center", fontSize: 10, fontFace: FONT, color: p.muted, lineSpacingMultiple: 1.2,
          });
          if (i < data.milestones.length - 1) {
            s.addShape("rect", {
              x: x + 2.15, y: 3.2, w: 0.2, h: 0.055,
              fill: { color: p.accent },
            });
          }
        });
        break;
      }

      // ── 14 TEAM ────────────────────────────────────────────────────────────
      case "team": {
        addHeader(s, p, tag, data.headline);
        data.members.forEach((m, i) => {
          const x = 0.45 + i * 3.1;
          s.addShape("roundRect", {
            x, y: 1.65, w: 2.9, h: 3.65,
            fill: { color: p.surface },
            line: { color: p.border, width: 0.75 },
            rectRadius: 0.1,
          });
          // Avatar placeholder with initials
          addAvatarPlaceholder(
            s, p,
            x + 0.9, 1.95, 1.1,
            m.name.split(" ").map((n) => n[0] ?? "").join(""),
            p.chartColors[i % p.chartColors.length] ?? p.accent,
            m.imageUrl
          );
          s.addText(m.name, {
            x, y: 3.2, w: 2.9, h: 0.38,
            align: "center", fontSize: 13, fontFace: FONT, bold: true, color: p.text,
          });
          s.addText(m.role, {
            x, y: 3.6, w: 2.9, h: 0.28,
            align: "center", fontSize: 10, fontFace: FONT,
            color: p.chartColors[i % p.chartColors.length] ?? p.accent,
          });
          s.addText(`${m.experience}\n${m.skills}`, {
            x: x + 0.15, y: 4.0, w: 2.6, h: 1.1,
            align: "center", fontSize: 9, fontFace: FONT, color: p.muted, lineSpacingMultiple: 1.25,
          });
        });
        break;
      }

      // ── 15 INVESTMENT ASK — Pie Chart ──────────────────────────────────────
      case "ask": {
        addHeader(s, p, tag, data.headline);

        s.addText(data.amount, {
          x: 0.45, y: 1.58, w: 4.0, h: 0.72,
          fontSize: 34, fontFace: FONT_TITLE, bold: true, color: p.accent,
        });

        // Real PptxGenJS pie chart
        s.addChart(pptx.ChartType.pie, [
          {
            name: "Allocation",
            labels: data.breakdown.map((b) => b.label),
            values: data.breakdown.map((b) => b.percent),
          },
        ], {
          x: 5.15, y: 1.5, w: 4.4, h: 3.8,
          chartColors: p.chartColors,
          showLegend: true,
          legendPos: "b",
          legendFontSize: 9,
          legendColor: p.muted,
          dataLabelFontSize: 10,
          dataLabelColor: p.text,
          showPercent: true,
          plotAreaBkgdColor: p.bg,
        });

        // Bar breakdown (left side)
        data.breakdown.forEach((b, i) => {
          const y = 2.5 + i * 0.62;
          s.addText(b.label, {
            x: 0.5, y, w: 2.4, h: 0.34,
            fontSize: 11, fontFace: FONT, color: p.text,
          });
          // Track
          s.addShape("roundRect", {
            x: 2.95, y: y + 0.06, w: 1.9, h: 0.24,
            fill: { color: p.surfaceAlt },
            rectRadius: 0.05,
          });
          // Fill
          s.addShape("roundRect", {
            x: 2.95, y: y + 0.06, w: Math.max(0.1, (b.percent / 100) * 1.9), h: 0.24,
            fill: { color: p.chartColors[i % p.chartColors.length] ?? p.accent },
            rectRadius: 0.05,
          });
          s.addText(`${b.percent}%`, {
            x: 4.9, y, w: 0.65, h: 0.34,
            fontSize: 10, fontFace: FONT, color: p.muted, align: "right",
          });
        });
        break;
      }
    }
  });

  await pptx.writeFile({ fileName });
}

// ─── Small helper ────────────────────────────────────────────────────────────
function slide_logoBox(slide: PptxGenJS.Slide, p: Palette, text: string) {
  slide.addShape("roundRect", {
    x: 0.45, y: 0.42, w: 1.8, h: 0.65,
    fill: { color: p.surface },
    line: { color: p.border, width: 0.75 },
    rectRadius: 0.08,
  });
  slide.addText(text, {
    x: 0.45, y: 0.57, w: 1.8, h: 0.35,
    align: "center", fontSize: 10, fontFace: FONT, bold: true, color: p.muted,
  });
}
