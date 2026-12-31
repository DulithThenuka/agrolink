---
name: impeccable
description: >-
  Opinionated frontend design system toolkit with DESIGN.md context grounding,
  directional refinement dials (/polish, /bolder, /quieter, /distill, /typeset),
  and deterministic anti-pattern guardrails.
---

# Impeccable — Opinionated Frontend Design System & Guardrails

Inspired by `pbakaus/impeccable`. Use this skill when initiating new UI surfaces,
establishing a project `DESIGN.md`, or refining aesthetic intensity across an application.

## 1. Context-First Initialization
Before writing UI code, ensure a `DESIGN.md` exists documenting:
- **Product Point of View (POV):** The unmistakable visual thesis of the product.
- **Color Tokens:** Semantic surface, ink, accent, and border tokens (never raw uncurated utility colors).
- **Type Scale:** Display, body, and monospace/tabular data roles.
- **Structural Rules:** Border discipline, surface elevation hierarchy, and motion restraint.

## 2. Refinement Dials
Steer any screen deliberately using these dials:
- **Polish:** Fix alignment, padding consistency, contrast ratios, hover/focus states, and hairline crispness.
- **Bolder:** Increase typographic contrast, editorial scale, asymmetric composition, and visual confidence.
- **Quieter:** Strip excess borders, badges, shadows, and decorative gradients; let whitespace and type lead.
- **Distill:** Compress verbose copy and collapse redundant UI chrome into crisp single-line metadata.
- **Typeset:** Enforce optical display sizing, tight headline tracking, comfortable measure (`max-w-xl`/`max-w-2xl`), and `tabular-nums` on all numeric telemetry.

## 3. Deterministic Guardrails
Never ship screens containing:
- Nested cards (a bordered card inside another bordered card without structural need).
- Low-contrast gray text on colored or translucent backgrounds.
- Unaligned mixed icon styles or decorative emojis in serious operational UI.
- Double navigation headers (e.g., an auth page rendering its own header inside a layout that already renders a global Navbar).
- Uncontrolled animations that ignore `prefers-reduced-motion`.
