---
name: Claudia Vergara — Abogada
description: "Sistema editorial oscuro y cálido para una abogada que atiende penal, laboral y familia en Chile."
colors:
  ink: "#0b0a08"
  surface: "#12100d"
  surface-raised: "#181510"
  bone: "#f4efe6"
  mist: "#b8b0a3"
  ash: "#9c9385"
  ember: "#dd8f43"
  ember-bright: "#f0a75f"
  ember-ink: "#8a4c16"
  line: "rgba(244, 239, 230, 0.12)"
  line-strong: "rgba(244, 239, 230, 0.22)"
  ink-line: "rgba(11, 10, 8, 0.14)"
  ink-soft: "#5c554a"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.8rem, 6vw, 5.75rem)"
    fontWeight: 400
    lineHeight: 0.99
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.15rem, 4.2vw, 3.4rem)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.98rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0em"
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.14em"
rounded:
  control: "8px"
  panel: "16px"
spacing:
  pad: "clamp(1.25rem, 4vw, 3.5rem)"
  gap: "1.5rem"
  section: "clamp(4.5rem, 8vw, 7rem)"
  measure: "74rem"
components:
  button-primary:
    backgroundColor: "{colors.ember}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "14px 20px"
  button-primary-hover:
    backgroundColor: "{colors.ember-bright}"
    textColor: "{colors.ink}"
  field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.bone}"
    rounded: "{rounded.control}"
    padding: "14px 16px"
  panel:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bone}"
    rounded: "{rounded.panel}"
    padding: "clamp(1.5rem, 3vw, 2.25rem)"
  nav-link:
    textColor: "{colors.mist}"
    typography: "{typography.label}"
---

# Design System: Claudia Vergara — Abogada

## Overview

**Creative North Star: "The Quiet Dossier"**

The system is the visual equivalent of a closed office at dusk: warm near-black, a sheet of bone paper, and one ember line of attention. It is editorial rather than corporate — large quiet headlines, hairline rules, generous negative space, and facts set as text rather than badges. Nothing glows, bounces, or decorates for its own sake; authority comes from spacing and restraint.

Three tonal fields carry the page: ink for the hero, practice areas and biography; raised charcoal for method and contact; one bone band that breaks the darkness like paper laid on a desk. Ember appears only where the visitor should look or act — the primary CTA, small consult links, one key phrase per headline, and the marks for data still to be confirmed.

Motion is minimal and decelerating: a short entrance in the hero, a soft underline in navigation, a 300ms color shift on controls. The mobile menu is the single orchestrated moment, opening like a drawer rather than a modal.

**Key Characteristics:**
- Warm charcoal, bone and a single burnt-amber accent.
- Archivo only; hierarchy from scale, tracking and line breaks, never from a second family.
- Structure drawn with 1px hairlines, not cards.
- One light band as rhythm; the rest of the page stays dark.
- Word-based facts instead of invented statistics.
- Flat surfaces; shadow reserved for the mobile menu overlay.

## Colors

A warm, low-light palette with one ember accent; all neutrals share an earth/amber bias so nothing reads as blue-grey.

### Primary
- **Ember** (#dd8f43): the action color. Primary buttons, active links, list dots, focus rings and one emphasized phrase per headline. Used on ≤10% of any screen.
- **Ember Bright** (#f0a75f): the hover/attention step for ember, and emphatic text on dark surfaces.
- **Ember Ink** (#8a4c16): the accessible amber substitute on bone. Never use ember itself for text on the light band.

### Neutral
- **Warm Ink** (#0b0a08): page background and dark control interiors.
- **Surface** (#12100d): raised section background; default field background.
- **Surface Raised** (#181510): second raised step for field focus and nested surfaces.
- **Bone** (#f4efe6): primary text on dark and the single light section background.
- **Mist** (#b8b0a3): body copy on dark, one step quieter than bone.
- **Ash** (#9c9385): labels, meta text and legal smallprint; never body reading text.
- **Ink Soft** (#5c554a): body copy on the bone band.
- **Hairline** (`rgba(244,239,230,0.12)`) and **Hairline Strong** (`rgba(244,239,230,0.22)`): all rules, table borders and control strokes.
- **Ink Line** (`rgba(11,10,8,0.14)`): hairline used on bone.

### Named Rules
**The One Ember Rule.** There is no second accent. Ember is for action, one emphasized phrase, and small functional marks; large fills of ember are limited to primary buttons.

**The Ruled Page Rule.** Structure comes from spacing and 1px lines. If a block can be separated by a rule instead of a card, use the rule.

## Typography

**Display Font:** Archivo (with Helvetica Neue, Arial, sans-serif)
**Body Font:** Archivo (same stack)
**Label Font:** Archivo, medium, uppercase and tracked

**Character:** One family, two voices: large tight-tracked display lines that feel typeset, and small tracked capitals that read as file labels. The sans-serif is a deliberate break from law-firm serif convention; seriousness comes from proportion, not from a classical face.

### Hierarchy
- **Display** (400, `clamp(2.8rem, 6vw, 5.75rem)`, 0.99): hero headline only. Tight tracking (`-0.035em`), maximum ~12.5ch per line.
- **Headline** (400, `clamp(2.15rem, 4.2vw, 3.4rem)`, 1.06): section openers. Statement band scales slightly larger (`clamp(2.15rem, 4.8vw, 3.6rem)`).
- **Title** (400, `1.25rem`, 1.15): method steps and compact subheads; practice-area names step up to `clamp(1.45rem, 2.1vw, 1.8rem)`.
- **Body** (400, `0.94–1rem`, 1.65–1.75): reading copy; capped at 46–58ch. Mist on dark, Ink Soft on bone.
- **Label** (500, `0.7rem`, `0.12–0.16em`, uppercase): navigation, buttons, field labels, table terms, card meta. Never below 11px.
- **Legal** (400, `0.74–0.82rem`, 1.6): footer disclaimer, pending-data notes, privacy smallprint.

### Named Rules
**The 11px Floor Rule.** Functional text never goes below 11px (`0.7rem`); legal smallprint never below 10px. Tiny tracked capitals are a label style, not a license for illegibility.

**The Two-Voice Rule.** Display and body stay at 400; only labels, navigation and buttons use 500. No bold headlines, no faux emphasis through weight alone.

## Layout

A centered 74rem measure on a 12-column grid with a 1.5rem gutter and fluid page padding (`clamp(1.25rem, 4vw, 3.5rem)`). Every section uses the same grid, so left edges align from the header to the footer even as internal splits change.

Desktop sections run on a full-bleed background with content inside the measure; vertical rhythm is `clamp(4.5rem, 8vw, 7rem)`. The hero fills `calc(100svh - 4.5rem)` at `lg` and collapses to content height on smaller screens. The facts strip sits at the bottom edge of the hero as a three-column rule-separated band, stacking on mobile.

Breakpoints follow Tailwind defaults: `sm` 640px, `md` 768px (desktop navigation and mobile-menu boundary), `lg` 1024px (multi-column editorial splits), `xl` 1280px. Mobile is the base: single column, full-width CTAs, 16px minimum field text to avoid iOS zoom.

The light statement band is the only full inversion. It separates the hero from the practice areas and resets the eye before the longest dark stretch.

## Elevation & Depth

Flat by default. Depth is tonal, not shadowed: Ink → Surface → Surface Raised step forward by a few percent lightness, and hairlines do the separating work. There are no floating cards in the main flow.

The single exception is the mobile menu panel, which overlays content and uses `box-shadow: 0 24px 48px rgba(0,0,0,0.45)` to detach from the header. Sticky header and menu both sit above content via z-index, not elevation.

The hero's amber radial glow is a background veil for the future portrait placeholder, not a decorative gradient; it stays behind the dark scrim so text remains the figure.

### Shadow Vocabulary
- **Menu overlay** (`0 24px 48px rgba(0,0,0,0.45)`): mobile navigation only.

### Named Rules
**The Flat Dusk Rule.** No shadows on buttons, fields or sections. If a surface needs to separate, change its tone or add a hairline.

## Shapes

Rectilinear and quiet. Controls use an 8px radius; the contact form panel is the only 16px container. Everything else — sections, rows, tables, the hero facts strip — is square, bounded by 1px rules. Buttons are not pills. Circular geometry appears only as 3px list dots and icon strokes.

Icons are 16–20px line SVGs with 1.5px strokes, round caps and joins, drawn from the same visual family. No filled or two-tone icons.

## Components

### Buttons
- **Shape:** 8px radius, 1px border, minimum 48px height.
- **Primary:** Ember background with Ink text; uppercase 0.7rem label, 0.13em tracking; 20px horizontal padding; arrow icon that shifts up-right on hover.
- **Hover / Focus:** background and border move to Ember Bright; focus-visible adds a 2px Ember Bright outline with 3px offset.
- **Secondary:** text link with a bottom hairline, uppercase label and a directional arrow; hover moves the border and text to ember.

### Inputs / Fields
- **Style:** Surface background, 1px Hairline Strong stroke, 8px radius, 14px/16px padding, Bone text, Ash uppercase label above.
- **Focus:** border shifts to Ember and the field background steps to Surface Raised; the global 2px focus ring remains for keyboard use.
- **Error:** border and message in Ember Bright; message is 0.72rem, wired with `aria-invalid` and `role="alert"`.

### Contact Panel
- **Corner Style:** 16px radius, the only large-radius container.
- **Background:** Ink on a Surface Raised section, with a 1px Hairline border.
- **Internal Padding:** `clamp(1.5rem, 3vw, 2.25rem)`; fields in a two-column grid at `sm`, single column on mobile.
- **Note:** the pending-data note is legal smallprint separated by a top hairline, not a warning badge.

### Navigation
- **Header:** sticky, 72px minimum height, Ink background, bottom hairline. Wordmark at 1.05rem with a tracked "Abogada" descriptor on `sm+`.
- **Desktop links:** 0.7rem uppercase, Mist, 0.14em tracking; hover turns Bone and grows a 1px ember underline from the left over 300ms.
- **Mobile:** below `md`, a "Menú" text button with a two-line hamburger that becomes an X. The panel animates `grid-template-rows` from `0fr` to `1fr`, fades in and is `inert` when closed; Escape, outside pointer and link activation close it.

### Practice Rows
- **Structure:** a full-width hairline-separated row; icon + area name on the left, description and consult link in the middle, frequent matters on the right. Collapses to one column on mobile.
- **Hover:** row background rises to 50% Surface; icon and consult link shift to Ember Bright. Focus-within receives the same treatment.
- **Matters:** compact two-column list at `sm`, one column at `md`, two again at `xl`; 3px ember dots.

### Hero Facts
- **Structure:** three word-based figures (Tres / Una / Cero) on a rule-separated strip at the hero's foot.
- **Type:** figures at `clamp(1.9rem, 3vw, 2.4rem)`; labels 0.7rem uppercase Mist; detail 0.86rem Ash.
- **Rule:** no invented numbers. If a fact cannot be stated truthfully, it is omitted.

## Do's and Don'ts

### Do:
- **Do** keep ember as the only accent and use it on ≤10% of any screen.
- **Do** separate blocks with 1px hairlines and whitespace before reaching for a card.
- **Do** use exactly one bone section per page for rhythm; keep every other section dark.
- **Do** set body copy in Mist at 46–58ch and reserve Bone for headlines and primary reading emphasis.
- **Do** keep all functional text at 11px or larger, and all field text at 16px on mobile.
- **Do** use word-based facts (Tres / Una / Cero) instead of invented statistics.
- **Do** preserve the "Reemplazar por imagen" marker until a real portrait exists.

### Don't:
- **Don't** introduce a second accent, a gradient button, or a colored card.
- **Don't** add shadows to controls or sections; the mobile menu is the only overlay shadow.
- **Don't** switch to a serif display face; the single-family sans is the point.
- **Don't** invent results, testimonials, credentials, client counts or contact data to fill a layout.
- **Don't** replace the portrait placeholder with stock photography or generated imagery.
- **Don't** use pill buttons, large decorative radii or centered body copy.
- **Don't** exceed 75ch on legal or body paragraphs.
