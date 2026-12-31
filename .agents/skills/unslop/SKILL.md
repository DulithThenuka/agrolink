---
name: unslop
description: >-
  Audits and systematically refactors generic "AI slop" UI into character-driven,
  product-specific frontend craft using a strict 9-pass workflow (Spacing, Color,
  Icons, Copy, Typography, Layout, Details, Visuals, Motion).
---

# Unslop — 9-Pass Anti-Slop Frontend Refactoring System

Inspired by `heydamir/unslop`. Use this skill whenever auditing or redesigning an
existing screen, landing page, or dashboard that looks generic or "vibe-coded."

## 1. The Template Check
Before touching code, ask:
> *If you swapped the product name for a completely different startup, would this screen still fit?*

If yes, the design lacks domain specificity. Establish a **5-line Creative Direction**
before editing:
1. **World:** What physical or cultural world does this product belong to?
2. **Surface & Material:** Paper, stone, lacquer, metal, glass?
3. **Color Moments:** Where does color carry real meaning (never random decoration)?
4. **Typography Pair:** One expressive voice + one disciplined UI voice + tabular mono for data.
5. **Signature Detail:** One unmistakable craft motif (e.g., hairline grids, topographic contours, hand-inked stroke).

## 2. The Slop Audit (What to Strip)
- Generic `Inter`/`Outfit` + `slate-900` + purple/neon-emerald SaaS gradients.
- Repetitive rounded-square icon tiles (`w-10 h-10 rounded-xl bg-slate-100`) above every heading.
- Numbered feature headings (`1. Feature`, `2. Feature`, `3. Feature`).
- Decorative emojis inside data tables, tickers, or dashboard headings.
- Blurry ambient background orbs (`blur-3xl bg-emerald-100/30`).
- Nested card-inside-card boxes with redundant borders and shadows.

## 3. The 9 Ordered Passes
Execute strictly in this sequence:
1. **Spacing:** Establish vertical rhythm and generous negative space first.
2. **Color:** Restrict palette to semantic, natural, or pigment-grounded roles.
3. **Icons:** Remove decorative icons; keep only icons that clarify action or status.
4. **Copy:** Tighten headlines and labels before sizing type — word count dictates layout.
5. **Typography:** Apply clear optical hierarchy (`display` serif/editorial + `sans` + `tabular-nums` mono).
6. **Layout:** Replace monotonous equal-card grids with asymmetric editorial layouts and hairline dividers.
7. **Details:** Refine borders (`1px` hairlines), focus rings, hover transitions, and active states.
8. **Visuals:** Replace generic blobs with domain-authentic photography, shaders, or diagrams.
9. **Motion:** Add restrained, choreographed entrance/scroll motion last (`prefers-reduced-motion` aware).
