---
name: afjaimes
description: Living IDE portfolio — VS Code–inspired, Fira Code, syntax color, tactile micro-motion
colors:
  bg-main: "#1e1e1e"
  bg-strong: "#252526"
  bg-light: "#2d2d30"
  text-primary: "#d4d4d4"
  text-secondary: "#969696"
  terminal-teal: "#4ec9b0"
  terminal-teal-dark: "#6a9955"
  keyword-blue: "#569cd6"
  prop-blue: "#9cdcfe"
  import-purple: "#c586c0"
  string-yellow: "#dcdcaa"
  error-coral: "#f48771"
  error-coral-dark: "#d16969"
  comment-green: "#6a9955"
  chip-bg: "#252526"
  popup-border: "#3e3e42"
  popup-link: "#4ec9b0"
  popup-link-hover: "#6ee7b7"
typography:
  display:
    fontFamily: "Fira Code, monospace"
    fontSize: "36px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "normal"
  headline:
    fontFamily: "Fira Code, monospace"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "normal"
  title:
    fontFamily: "Fira Code, monospace"
    fontSize: "21px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "normal"
  body:
    fontFamily: "Fira Code, monospace"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "Fira Code, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "normal"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  card: "24px"
  pill: "50%"
spacing:
  xs: "6px"
  sm: "12px"
  md: "18px"
  lg: "24px"
  xl: "36px"
  2xl: "48px"
  3xl: "72px"
components:
  button-theme:
    backgroundColor: "{colors.bg-light}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "6px 12px"
    typography: "{typography.label}"
  button-theme-hover:
    backgroundColor: "{colors.terminal-teal}"
    textColor: "{colors.bg-strong}"
    rounded: "{rounded.md}"
    padding: "6px 12px"
  chip-skill:
    backgroundColor: "{colors.chip-bg}"
    textColor: "{colors.terminal-teal}"
    rounded: "{rounded.md}"
    padding: "4.8px 7.2px"
    typography: "{typography.label}"
  card-project:
    backgroundColor: "{colors.bg-light}"
    textColor: "{colors.import-purple}"
    rounded: "{rounded.card}"
    padding: "12px"
  popup-modal:
    backgroundColor: "{colors.bg-strong}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: "24px"
  skip-link:
    backgroundColor: "{colors.keyword-blue}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
---

# Design System: afjaimes

## Overview

**Creative North Star: "The Living Editor"**

The portfolio reads as an open IDE: Fira Code, syntax-colored copy, JSON/JSX-shaped sections, and VS Code–familiar chrome. The point is not a static theme mock — it is to prove senior UX/UI craft through polish and micro-animation so the editor feels alive, not dull.

Atmosphere is a deliberate mix: playful-nerd personality (cat lover, keyboard toys, playgrounds) held inside a sober technical frame. Surfaces stay calm; interaction is where the work shows off.

Reject flat, lifeless “résumé templates.” Reject generic recruiter-card portfolios and SaaS landing tropes (stock heroes, pill clusters, empty stat strips). Prefer technically impressive motion and visual punch that still respects the editor metaphor.

**Key Characteristics:**
- IDE / VS Code visual language as the durable identity
- Monospace-only type (Fira Code) with syntax-role color
- Four themes (`dark` default, `light`, `walnut`, `grape`) sharing the same roles
- Flat layout surfaces; lift and micro-motion on interactive elements
- Tactile, immediate hover/focus feedback

## Colors

Default documented values are the `dark` theme (site default). Other themes remap the same semantic roles.

### Primary
- **Terminal Teal** (`#4ec9b0` / `--color-accent-green`, `--color-component`): Active borders, skill chips, component-name accents, ThemeBar hover fill, primary interactive highlight. Rarity still matters — it marks “alive” affordances, not whole backgrounds.

### Secondary
- **Keyword Blue** (`#569cd6` / `--color-accent-blue`): Section titles, project headings, focus rings, skip-link background.
- **Prop Blue** (`#9cdcfe` / `--color-accent-blue-light`): Property names, subheader “props,” `const`-style labels — lighter blue for identifiers.

### Tertiary
- **Import Purple** (`#c586c0` / `--color-accent-purple`): Import-like labels, card body tint, skills section titles.
- **String Yellow** (`#dcdcaa` / `--color-accent-yellow`): About body / string-content passages.
- **Error Coral** (`#f48771` / `--color-accent-red`): Destructive hover (modal close), warning accents — never primary branding.

### Neutral
- **Editor Main** (`#1e1e1e` / `--color-bg-main`): Primary panel / experience background.
- **Editor Strong** (`#252526` / `--color-bg-strong`): About, projects band, ThemeBar, chip fill.
- **Editor Light** (`#2d2d30` / `--color-bg-light`): Page body / skills / card surfaces.
- **Code Text** (`#d4d4d4` / `--color-text-primary`): Primary readable text.
- **Muted Code** (`#969696` / `--color-text-secondary`): Secondary labels, soft header chrome.
- **Panel Border** (`#3e3e42` / `--popup-border`): Modal and IDE chrome edges.

### Named Rules
**The Syntax Role Rule.** Color encodes code grammar (keyword, prop, string, component, import), not arbitrary decoration. Reuse the role; do not invent a fifth accent for a new section.

**The Terminal Teal Spotlight Rule.** Terminal Teal marks interactive or “component” moments. It should not flood large background fields.

## Typography

**Display Font:** Fira Code (local TTF family; monospace fallback)
**Body Font:** Fira Code
**Label/Mono Font:** Fira Code (single stack for the whole product)

**Character:** One monospace voice — résumé-as-source-file. Hierarchy comes from size, weight, and syntax color, not from mixing families.

### Hierarchy
- **Display** (500, 36px / `spacing(6)`, ~1.2): Name lockup in the header (`<Name/>`).
- **Headline** (700, 24px / `spacing(4)`, ~1.3): Projects section titles and strong section cues.
- **Title** (500, 21px / `spacing(3.5)`, ~1.4): Skills JSON title, modal title (~1.25rem).
- **Body** (400, ~15px / `spacing(2.5)`, 1.6): About copy, job descriptions, skill lines.
- **Label** (400, 12–13px / `spacing(2)`–`spacing(2.2)`, ~1.4): ThemeBar controls, chips, compact UI.

### Named Rules
**The One Stack Rule.** No Inter, system UI, or display serif. If it is not Fira Code (or monospace fallback), it is out of system.

**The Code-As-Content Rule.** Section chrome may literally look like code (`const About`, JSON braces, JSX tags). Preserve that metaphor when extending.

## Layout

Spatial unit is `spacing(n)` where **1 unit = 6px** (`$baseSpacing: 6`). Common steps: 6 / 12 / 18 / 24 / 36 / 48 / 72px.

Main composition: Material-UI Grid — about + experience (~9 cols) beside skills (~3 cols), projects full width below. ThemeBar is fixed top, max content width ~1200px. Header is centered column with generous vertical padding (`spacing(12)` / `spacing(10)`).

Experience timeline: three-column job row (dates | icon rail | copy) that stacks under ~650px. Cards and sections use `spacing(3)` padding as the default breath.

**The Six-Pixel Grid Rule.** Prefer multiples of 6px from the `spacing()` helper; avoid one-off rem stacks that break the IDE rhythm.

## Elevation & Depth

Layout panels are flat tonal layers (`bg-main` / `bg-strong` / `bg-light`), not shadowed stacks. Depth arrives on interaction and overlays: ThemeBar dropdown (`0 4px 12px rgba(0,0,0,0.3)`), project modal (`0 8px 32px rgba(0,0,0,0.4)` plus 1px border ring), backdrop blur on modal scrim, and hover lift (`translateY(-1px)`) on ThemeBar controls.

### Shadow Vocabulary
- **Menu float** (`box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3)`): Dropdown menus.
- **Modal float** (`box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4), 0 0 0 1px panel-border`): Project detail popup.
- **Playground key** (multi-stop neon shadows on CssKey): Signature toy — allowed as local delight, not a global card style.

### Named Rules
**The Flat Layout / Living Interaction Rule.** Page structure stays flat. Lift, blur, and travel animations belong on interactive elements and overlays so the editor feels alive without becoming a card festival.

## Shapes

Corners are modest IDE radii: **4px** (close, skip-link), **6px** (buttons, chips, menus), **8px** (modal shell), **24px** (project card outer clip), **50%** (circular key/control toys). Borders are 1–2px solid in Terminal Teal or panel-border — “window chrome,” not soft marketing outlines.

**The Chrome Border Rule.** Prefer crisp 1–2px borders in theme tokens over heavy radius or gradient strokes for primary UI chrome.

## Components

Character line: **tactile and alive** — clear hover, micro-motion, immediate feedback, still readable as IDE chrome.

### Buttons (ThemeBar select)
- **Shape:** Gently rounded (`6px`)
- **Primary:** `bg-light` fill, `text-primary`, 1px Terminal Teal border, Fira Code label, padding `6px 12px`
- **Hover / Focus:** Fill Terminal Teal, text `bg-strong`, `translateY(-1px)`; focus ring 2px Keyword Blue + 2px offset
- **Active menu item:** Inverted — `bg-strong` with Terminal Teal text

### Chips (skill tokens)
- **Style:** `chip-bg` fill, Terminal Teal text, `6px` radius, compact padding
- **State:** Static by default; when made interactive, inherit ThemeBar hover invert pattern

### Cards / Containers (project cards)
- **Corner Style:** Generous clip (`24px` outer); image inner `12px`
- **Background:** `bg-light`
- **Shadow Strategy:** Flat at rest; motion/popup carries elevation
- **Border:** 2px Terminal Teal
- **Internal Padding:** `12px` container; body text Import Purple

### Inputs / Fields
- No dedicated text-field system in the incumbent UI. New fields should mimic ThemeBar chrome: `bg-light`, Terminal Teal border, Fira Code, Keyword Blue focus ring.

### Navigation
- ThemeBar fixed top with bottom Terminal Teal hairline; social icons in header use Keyword Blue / Terminal Teal token colors. Skip-link uses Keyword Blue fill and Terminal Teal focus outline.

### Signature: IDE Popup
- 80vw × 80vh modal, `8px` radius, editor header bar, custom scrollbar, link color Terminal Teal → `#6ee7b7` on hover, close hover Error Coral. Entry: fade + slight scale/slide.

### Signature: CssKey / playground toys
- Physical key metaphor with multi-shadow “pressed” states and hue-rotate accent — local delight that proves motion craft without rewriting the global system.

## Do's and Don'ts

### Do:
- **Do** keep the IDE metaphor (syntax color roles, monospace, editor chrome) as the system spine.
- **Do** use Terminal Teal for interactive/component accents and Keyword Blue for titles/focus.
- **Do** animate interaction (hover lift, menu slide, modal entrance, GSAP where already used) so surfaces feel alive.
- **Do** space with the 6px `spacing()` scale and theme CSS variables (`--color-*`, `--popup-*`).
- **Do** support all four themes by changing tokens, not one-off hex in components.

### Don't:
- **Don't** ship flat, static blocks with no hover/focus/entry motion — boredom is an explicit anti-goal.
- **Don't** introduce a second type family or a generic SaaS/recruiter card aesthetic.
- **Don't** invent case studies, metrics, or contact channels outside PRODUCT.md evidence.
- **Don't** flood backgrounds with Terminal Teal or Error Coral; keep accents sparse and semantic.
- **Don't** rely on layout drop shadows for section stacking; reserve elevation for overlays and interactive lift.
