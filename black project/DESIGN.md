---
name: Woodex Interior — Homepage
description: Monochrome design-build studio site whose point of view is "drawn, then built" — a room is drawn as a blueprint, then becomes the finished space.
colors:
  black: "#111111"
  white: "#ffffff"
  gray: "#888888"
  surface: "#E6E6E6"
  line: "rgba(17,17,17,.14)"
  line-inv: "rgba(255,255,255,.16)"
  wash: "rgba(17,17,17,.55)"
  ink-soft: "#333333"
  ink-body: "#444444"
  on-dark-soft: "rgba(255,255,255,.70)"
  on-dark-mute: "rgba(255,255,255,.72)"
  wood: "#6b6258"
  wood-deep: "#48433b"
  wood-edge: "#2a2620"
  knob: "#cfc6b8"
  panel: "#2b2b2b"
  shadow: "rgba(0,0,0,.4)"
  swatch-dark: "#222222"
  hero-bg-1: "#161616"
  hero-bg-2: "#0f0f0f"
  hero-bg-3: "#0b0b0b"
  hero-bg-4: "#0e0e0e"
  hero-bg-5: "#2a2a2a"
  hero-bg-6: "#141414"
  wood-wall-1: "#33312f"
  wood-wall-2: "#161514"
typography:
  display:
    fontFamily: "\"Switzer\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "clamp(44px, 8.2vw, 112px)"
    fontWeight: 300
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  h2:
    fontFamily: "\"Switzer\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "clamp(34px, 5vw, 60px)"
    fontWeight: 300
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  foot-cta:
    fontFamily: "\"Switzer\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "clamp(34px, 6vw, 76px)"
    fontWeight: 300
    letterSpacing: "-0.03em"
    lineHeight: 1.0
  mobile-link:
    fontFamily: "\"Switzer\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "clamp(26px, 7vw, 40px)"
    fontWeight: 300
    letterSpacing: "-0.02em"
  body:
    fontFamily: "\"Switzer\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "\"Switzer\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "clamp(18px, 2.4vw, 24px)"
    fontWeight: 300
  input:
    fontFamily: "\"Switzer\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "16px"
    fontWeight: 400
  card-title:
    fontFamily: "\"Switzer\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "22px"
    fontWeight: 400
  mono:
    fontFamily: "\"IBM Plex Mono\", ui-monospace, \"SFMono-Regular\", Menlo, monospace"
    fontSize: "11px"
    fontWeight: 500
    letterSpacing: "0.12em"
    textTransform: "uppercase"
  mono-step:
    fontFamily: "\"IBM Plex Mono\", ui-monospace, \"SFMono-Regular\", Menlo, monospace"
    fontSize: "12px"
    fontWeight: 400
  nav-link:
    fontSize: "14px"
  sub-link:
    fontSize: "15px"
  fine:
    fontSize: "13px"
  micro:
    fontSize: "12px"
  hero-word:
    fontFamily: "\"Switzer\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "clamp(64px, 18vw, 200px)"
    fontWeight: 500
    letterSpacing: "-0.04em"
  hero-support:
    fontFamily: "\"Switzer\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "clamp(19px, 2.4vw, 26px)"
    fontWeight: 300
  svc-title:
    fontFamily: "\"Switzer\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "clamp(20px, 2.6vw, 30px)"
    fontWeight: 400
  mat-word:
    fontFamily: "\"Switzer\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "clamp(40px, 9vw, 128px)"
    fontWeight: 300
    letterSpacing: "-0.03em"
  proof-title:
    fontFamily: "\"Switzer\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "23px"
    fontWeight: 400
  support-17:
    fontSize: "17px"
  support-19:
    fontSize: "19px"
  mobile-link:
    fontSize: "clamp(26px, 7vw, 40px)"
  hero-lead:
    fontSize: "clamp(19px, 2.4vw, 26px)"
  svc-title:
    fontSize: "clamp(20px, 2.6vw, 30px)"
  mat-word:
    fontSize: "clamp(40px, 9vw, 128px)"
  foot-cta:
    fontSize: "clamp(34px, 6vw, 76px)"
  stat-number:
    fontSize: "clamp(34px, 4vw, 56px)"
rounded:
  pill: "999px"
spacing:
  maxw: "1320px"
  pad-x: "clamp(20px, 5vw, 72px)"
  sec-y: "clamp(72px, 11vh, 150px)"
  gap-grid: "18px"
components:
  pill:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
    fontWeight: 500
  pill-ghost:
    backgroundColor: "transparent"
    textColor: "currentColor"
    border: "1px solid currentColor"
  sheet-label:
    fontFamily: "{typography.mono.fontFamily}"
    fontSize: "{typography.mono.fontSize}"
    letterSpacing: "{typography.mono.letterSpacing}"
    textTransform: "uppercase"
    color: "{colors.gray}"
  svc-item:
    display: "flex"
    padding: "22px 4px"
    borderBottom: "1px solid {colors.line}"
    transition: "transform 220ms {ease.cubic}, color 220ms"
  svc-item-selected:
    transform: "translateX(14px)"
  compare-wipe:
    position: "relative"
    aspectRatio: "16 / 9"
    background: "{colors.black}"
    overflow: "hidden"
    border: "1px solid {colors.line}"
  compare-knob:
    backgroundColor: "{colors.white}"
    color: "{colors.black}"
    borderRadius: "{rounded.pill}"
    size: "46px"
    cursor: "ew-resize"
---

# Woodex Interior — Homepage

## 1. Brand and voice

Woodex Interior is a design-build studio. The homepage's single job is to make a prospect (balanced residential + commercial audiences, Pakistan nationwide) feel three things in ten seconds: Woodex has a point of view, can execute detail, and starting is low-risk — then book a WhatsApp consultation. Voice is plain and outcome-led; specifics over cleverness. Do not invent client names, metrics, testimonials, or locations; the current case-study specifics and all photography are **approved placeholders to replace** before launch.

## 2. Layout and structure

Single-column vertical scroll inside a `1320px` max-width container, generous `clamp(72px,11vh,150px)` section rhythm. Each major section carries a **drawing-sheet label** (`Sheet 02 / Approach` … `Sheet 07 / Journal`) in mono uppercase, separated by a hairline rule — the label encodes that the site reads as a drawing set, not decoration. Section order: Hero → Approach → Services → Selected work (3D→Reality wipe) → Portfolio → Process → Material interlude → Journal → Footer.

- **Approach**: 3-attribute proof grid (`CLARITY / CONTROL / CRAFT`) — attributes, not a numbered sequence.
- **Services**: left tab list (6 core services) + right full-bleed image panel that cross-fades per selection.
- **Selected work**: signature **3D→Reality wipe** — a blueprint plan on the left, a real photo of the built room clipped in from the right; drag handle or arrow keys.
- **Portfolio (Sheet 05)**: responsive 3-up image grid (2-up ≤980px, 1-up ≤560px) of built rooms, each with a gradient caption (name + category tag).
- **Process**: 6-step grid (`Step 01`–`Step 06`) — genuine ordered sequence.
- **Material interlude**: full-bleed dark banded rows (`GRAIN / LIGHT / FORM / DETAIL`, tagged `fig. 01`–`fig. 04`) with real detail crops.
- **Journal**: 3-article card grid with hover-zoom covers.

## 3. Color

Strictly four values — **no accent hues, gradients-as-color, or gloss**: black `#111111`, white `#FFFFFF`, gray `#888888` (mono labels/secondary), light gray surface `#E6E6E6`. Dark sections invert text to white; hairlines use `rgba` tints of the base (`--line`, `--line-inv`). Images carry the only warmth. This monochrome constraint is **binding** — do not introduce color.

## 4. Typography

Two families only. **Switzer** (300/400/500) for display, headings, and body — display and h2 set at weight 300 with tight negative tracking for an editorial, restrained feel. **IBM Plex Mono** (500) is the utility voice for sheet labels, dimensions, annotations, tags, and read-times. Type scale: hero `clamp(44px,8.2vw,112px)`, h2 `clamp(34px,5vw,60px)`, body 18px, eyebrow/mono 11–12px. Headings use `text-wrap: balance`.

## 5. Motion

One authored moment plus quiet reveals. Hero: on load the room draws itself (SVG stroke `dashoffset`→0 over ~1.7s), then the built layer fades in; headline lines slide up. Scroll reveals use a single `translateY(34px)`→0 + opacity transition (IntersectionObserver), gated by `prefers-reduced-motion`. The wipe auto-advances once on load then is user-driven. Hovers use **transform/opacity only** (service items `translateX(14px)`, image zooms `scale(1.04)`) — never animate layout properties. Easing: `cubic-bezier(.2,.7,.2,1)`.

## 6. Components and states

- **Pill** (white solid / ghost outline) — primary CTAs; hover lifts `translateY(-1px)`, arrow nudges.
- **Sheet label** — mono eyebrow + hairline rule per section.
- **Service switcher** — `role="tablist"`; `aria-selected` drives the cross-fade; arrow keys move between tabs.
- **3D→Reality wipe** — pointer-drag + keyboard knob (`aria-label` describes arrow-key use); `clip-path: inset()` reveals the photo.
- **Header** — fixed, transparent over hero then solid black past 70vh; desktop mega-menu on Services (hover/focus), mobile full-screen overlay with `aria-expanded`/`aria-controls`, Escape-to-close, scroll lock.
- **Browser surfaces themed**: `::selection` inverted per surface, thin dark scrollbar, visible focus rings (2px, offset 3px), underline offset on text links.

## 7. Accessibility

Target WCAG 2.2 AA. Keyboard focus visible everywhere; the wipe knob, service tabs, and mobile menu are all operable by keyboard. `prefers-reduced-motion` disables the draw-in, reveals, and wipe auto-advance (content shown in final state). Decorative SVG (hero blueprint, compare plan) is `aria-hidden`. Images use descriptive `alt` (placeholders described, not attributed to real clients). Tap targets ≥44px; text contrast ≥4.5:1 (body/secondary) and ≥3:1 (large). Note: a full a11y audit was not run (detector ran in degraded mode); confirm contrast/selector specifics before public launch.

## 8. Internationalization

Single-language (English) homepage for a Pakistan-wide market. No RTL or multi-locale logic yet. Copy is concise; long strings (sheet labels, captions) should not wrap awkwardly at ≤560px — keep labels short.
