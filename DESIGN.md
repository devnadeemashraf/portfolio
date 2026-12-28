---
name: Dusk Almanac
description: An engineer's portfolio set under the visitor's own sky, with every entry dated on one tabular grid below a rooftop silhouette.
colors:
  ground: "#15121e"
  ground-2: "#1c1828"
  ground-3: "#241f33"
  line: "#322c43"
  line-soft: "#251f33"
  text: "#f1ebf6"
  text-2: "#bdb4cc"
  text-3: "#9389a6"
  band-1: "#1b1a36"
  band-2: "#2c2347"
  band-3: "#4b2b52"
  band-4: "#82364f"
  band-5: "#c94e3a"
  band-6: "#ef9a57"
  far-roofs: "#2a1d31"
  orb: "#ffd18a"
  accent: "#f6a565"
  accent-ink: "#241016"
  window-lit: "#ffc874"
  sky-text: "#fbf4f6"
  sky-text-2: "#f0d9e2"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.4rem, 1.2rem + 9.2vw, 9.5rem)"
    fontWeight: 720
    lineHeight: 0.88
    letterSpacing: "-0.04em"
    fontVariation: "'wdth' 92"
  headline:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 1.5rem + 3vw, 4rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)"
    fontWeight: 620
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Literata, ui-serif, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.45
  body-read:
    fontFamily: "Literata, ui-serif, Georgia, serif"
    fontSize: "clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.72
  body:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
  figure:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.9375rem"
    fontWeight: 400
    letterSpacing: "-0.01em"
    fontFeature: "'tnum' 1"
rounded:
  inline: "5px"
  panel: "10px"
  pill: "999px"
spacing:
  s-1: "0.25rem"
  s-2: "0.5rem"
  s-3: "0.75rem"
  s-4: "1rem"
  s-5: "1.5rem"
  s-6: "2rem"
  s-7: "3rem"
  s-8: "4.5rem"
  s-9: "clamp(4.5rem, 3rem + 6vw, 8.5rem)"
  gutter: "clamp(1.15rem, 0.6rem + 2.4vw, 3rem)"
components:
  button-sun:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.1rem"
    height: "2.75rem"
    typography: "{typography.body}"
  button-sun-large:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.6rem"
    height: "3.4rem"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "0 1.1rem"
    height: "2.75rem"
  button-line-hover:
    backgroundColor: "{colors.ground-2}"
    textColor: "{colors.text}"
  filter-chip:
    backgroundColor: "transparent"
    textColor: "{colors.text-2}"
    rounded: "{rounded.pill}"
    padding: "0 0.95rem"
    height: "2.5rem"
  filter-chip-pressed:
    backgroundColor: "{colors.text}"
    textColor: "{colors.ground}"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.text-2}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.6rem"
    typography: "{typography.label}"
  decision-card:
    backgroundColor: "{colors.ground-2}"
    textColor: "{colors.text}"
    rounded: "{rounded.panel}"
    padding: "1.5rem"
  almanac-panel:
    backgroundColor: "{colors.band-1}"
    textColor: "{colors.sky-text}"
    rounded: "{rounded.panel}"
    padding: "1rem 1rem 0.75rem"
---

# Design System: Dusk Almanac

## Overview

**Creative North Star: "The Dusk Almanac"**

The site is an almanac kept under one engineer's sky. Above the horizon, the sky is drawn as six flat, hard-edged horizontal bands whose colours are set by the visitor's local hour across five phases (night, dawn, day, golden, dusk). Below the horizon everything is the silhouette ink of a rooftop line: water tanks, a neem tree, a power line, a parapet with a cat on it, owls on the wire at night. The ground the content sits on is that same ink, so the page literally continues the roofline downward.

Content is kept the way an almanac keeps it: dated entries on one strict tabular grid, sentence-case column labels, figures in a monospaced face with tabular numerals, hairline rules between rows. Density is moderate and editorial; long reading happens in a serif, everything structural in a grotesque. The one warm colour on the ground is the accent, and it is borrowed from whatever phase the sky is in, so the whole site shifts temperature with the hour.

Motion is time passing. Sky bands swap colour one after another, top first; the sun travels an arc and sets behind the roofs; windows light at dusk; the owl arrives at night. Reading progress on long pages is the sun crossing a small arc and dropping below the horizon. The sky persists between routes through a view-transition morph. Every one of these respects reduced motion by collapsing to an instant swap.

**Key Characteristics:**
- Flat colour bands with hard edges; no gradients in the sky.
- One ground colour (silhouette ink) under all content, continuous with the rooftop SVG.
- Accent and sky colours are phase variables, never fixed hex in components.
- One tabular grid for all lists of entries: date column, main column, kind column, arrow.
- Three typefaces with fixed jobs: Bricolage Grotesque structures, Literata reads, JetBrains Mono counts.
- Motion grammar is staggered, band-by-band, on a 1400ms sky clock.

## Colors

A deep aubergine-indigo ground with moon-white text, under a sky whose six bands and single warm accent are re-keyed by the hour.

### Primary
- **Phase Ember** (`accent`): the single action colour. Fills the primary "sun" button, marks the current menu item, the reading-progress sun, filter and row hover dots, blockquote rules, focus outlines and text selection. It changes with the phase: dusk ember (frontmatter value), night lavender `#c6bfff`, dawn peach `#f7b39a`, golden amber `#f7c060`, day marigold `#f4c95d`. Text on it is always the matching `accent-ink`.
- **Ember Ink** (`accent-ink`): near-black tinted to each phase's accent, used only for text on accent fills.

### Secondary
- **The Six Bands** (`band-1` to `band-6`): the sky, top (`band-1`, deepest) to horizon (`band-6`, brightest). Dusk values are in the frontmatter. Per phase:
  - Night: `#08081a #0d0c22 #13122d #1a1838 #232045 #2e2a55`
  - Dawn: `#23234d #3a3566 #5e4878 #9a6488 #d9858b #f6be98`
  - Day: `#245d9f #326cae #4277b4 #6c9cce #98bfe0 #c9def0`
  - Golden: `#2b4a80 #4a5b8f #775f8d #b86a6f #e8904f #f7bd5e`
- **Far Roofs** (`far-roofs`): the distant silhouette row, one step lighter than ground and tinted to the phase.
- **Sun / Moon** (`orb`) with two flat halos (`halo-1`, `halo-2`, per phase); at night the orb becomes a crescent cut by an inset shadow.

### Tertiary
- **Lit Window** (`window-lit`): warm window squares in the near roofline at dusk, dawn and night. In golden and day the window token is set to the ground ink (`#3a2f4a`, `#2b2638`) so windows are designed to be unlit, not hidden.

### Neutral
- **Silhouette Ink** (`ground`): page background, near-roof silhouette, owl and cat fills, sheet backgrounds, theme colour.
- **Raised Ink** (`ground-2`): hover band behind ledger rows, decision blocks, line-button hover, sun-arc pill.
- **Deep Ink** (`ground-3`): inline code background, copy-button hover.
- **Rule** (`line`): table top rules, button and chip borders, sheet edge.
- **Soft Rule** (`line-soft`): row dividers inside tables and lists.
- **Moon White** (`text`): primary text on the ground.
- **Haze** (`text-2`): summaries, secondary copy, tag text.
- **Dim** (`text-3`): column labels, dates, metadata, arrows at rest.
- **Sky Text** (`sky-text`, `sky-text-2`): text set on the bands; per-phase, always light.

### Named Rules
**The Phase Variable Rule.** Components never hard-code an accent or sky colour; they read `--accent`, `--b1`..`--b6`, `--orb`, `--sky-text`. A new surface must look right in all five phases.

**The Flat Band Rule.** The sky is solid bands with hard edges. Halos are hard-edged rings, not blurs. The only gradient permitted is the functional fill of the dial track.

**The One Ember Rule.** The accent is the only warm colour on the ground. It marks action and state; it is never a section background or a decorative fill.

## Typography

**Display Font:** Bricolage Grotesque (variable, opsz and wdth axes), with ui-sans-serif fallback
**Body Font:** Literata (variable opsz, roman and italic), with Georgia fallback
**Label/Mono Font:** JetBrains Mono, with ui-monospace fallback

**Character:** A slightly condensed, heavy grotesque does the naming and structure; a bookish serif carries every sentence meant to be read; a mono sets dates, counts and times like an almanac's figures.

### Hierarchy
- **Display** (720, fluid 3.4 to 9.5rem, 0.88, -0.04em, width 92%): the name across the hero bands only. Words rise in on a clipped mask, staggered 110ms.
- **Headline** (680 to 700, fluid 2.2 to 4rem, 0.98, -0.035em): page titles and the closing line. Max about 18 to 22ch.
- **Section** (700, fluid 1.75 to 2.5rem, -0.035em): section titles on the ground, a clear step below the page title.
- **Title** (620, fluid 1.25 to 1.5rem, 1.2, -0.02em): ledger entry titles, timeline roles, rule headings, prose h3. Prose h2 steps up to the 1.6 to 2.35rem size at 660.
- **Lead** (Literata 400, fluid 1.25 to 1.5rem, 1.4 to 1.5): the hero role line, page leads, section leads, intro paragraph (at the larger 1.6 to 2.35rem step). 34 to 52ch.
- **Body (reading)** (Literata 400, 1.0625 to 1.1875rem, 1.72): logs and case studies, 42rem column.
- **Body (interface)** (Bricolage 400, 1.0625rem, 1.55): everything structural: tables, buttons (560), nav (520).
- **Label** (Bricolage 400, 0.8125 to 0.9375rem, sentence case, no tracking): column heads, glance terms, facts terms, in Dim.
- **Figure** (JetBrains Mono, tabular numerals, -0.01em): dates in the ledger and stints, times in the almanac, meeting minutes, filter counts, dial ticks, code.

### Named Rules
**The Three Jobs Rule.** Grotesque structures, serif reads, mono counts. A date or time is always mono; a paragraph meant to be read is always Literata; a heading is never serif.

**The Sentence Case Rule.** Labels and column heads are sentence case in the Dim neutral at normal tracking. No uppercase tracked labels, no eyebrow lines above headings.

## Layout

Content sits in a single wrap (1240px max) with a fluid gutter (1.15 to 3rem). Section rhythm uses the space scale, with `s-9` (4.5 to 8.5rem) between ground sections and `s-7` under section heads. The home hero is at least the full viewport; inner pages get a shorter sky strip (22 to 30rem) whose bands collect at the horizon so the title always sits on the deepest band.

All lists of entries use the ledger grid: an 8.5rem date column, a flexible main column, an 11rem kind column and a 1.5rem arrow column, with a 1.5rem gap and baseline alignment. Experience stints reuse the same 8.5rem date column. The recruiter summary is a two-column definition table (term at about 30%). Below 760px, ledger rows restack to date and arrow on top, then title and summary, then kind.

Reading pages use a three-column grid (side, 42rem text, balance) with a sticky table of contents in the left column; below 1100px it collapses to one column and the contents drop away.

Breakpoints observed: 560, 640, 760, 860, 900, 1100px.

### Named Rules
**The One Grid Rule.** Anything dated is a row on the ledger grid with hairline dividers. No card grids for projects or logs. Lists that contain windows use 8.5rem, main, 17rem, 9rem, 1.5rem.

## Elevation & Depth

The system is flat. Depth is told by the scene, not by shadows: the sky sits behind (z -3 bands, -2 stars, -1 orb), the rooftop silhouette in front, and the ground continues the silhouette's ink. Surfaces lift by a tonal step (`ground` to `ground-2`) and by hairline rules, never by drop shadows.

### Shadow Vocabulary
- **Halo rings** (`box-shadow: 0 0 0 calc(size*0.22) halo-1 at 55%, 0 0 0 calc(size*0.5) halo-2 at 30%`): the sun's two flat halos; zero blur.
- **Thumb halo** (`box-shadow: 0 0 0 5px halo-1 at 50%`, 8px on hover): the dial's sun thumb.
- **Header rule** (`box-shadow: 0 1px 0 line-soft`): the scrolled header's bottom hairline.

### Named Rules
**The Zero Blur Rule.** Every box-shadow in the system has zero blur. Depth comes from layering the scene and from tonal steps.

## Shapes

Three radii: pills (999px) for everything you press or filter (buttons, filter chips, tags, the dial's "back to now"), 10px panels for contained blocks (almanac panel, decision block, code block, figures, prev/next, byline, the collapsed contents box), and 5px for inline code. Circles mark points in time: the dot before each ledger date, the decision tag dot. The rooftop is a hand-drawn SVG silhouette with round line caps for poles, trunk and wire.

## Components

### Buttons
Round, warm and brief, in the interface face at 560.
- **Shape:** full pill (999px), 2.75rem tall; large 3.4rem.
- **Sun (primary):** phase accent fill with accent-ink text; its colour cross-fades on the 1400ms sky clock when the phase changes. Hover mixes 14% white into the accent.
- **Line (secondary):** 1px Rule border, Moon White text; hover raises to `ground-2` and lightens the border to Dim. On the sky it takes a darkened `band-1` fill so it reads on any band.
- **Quiet:** no border; hover tints with 12% of the current text colour. Used in the header and for copy actions.
- **Active:** all buttons nudge down 1px. Disabled at 45% opacity.

### Chips
- **Filter chips (ledger):** 2.5rem pill, 1px Rule border, Haze text, mono count at 70%. Pressed state inverts to Moon White fill with ground text.
- **Tags and stack chips:** small pill, 1px border, label text in the interface face, no dot. Stack chips sit on the sky, so they take a darkened ground fill.
- **Flow, callout, in short:** one 10px bordered block each, full border, never a bar down one side. Flow steps share a single strip, and a notch on each divider points along the path.

### Cards / Containers
- **Corner Style:** 10px.
- **Background:** `ground-2` for the decision block; transparent with a Rule border for byline and prev/next; code block on a deeper fixed ink.
- **Shadow Strategy:** none (see Elevation).
- **Internal Padding:** 1.5rem (`s-5`).

### Inputs / Fields
- **Day dial:** the one input. A native range with a 2px track filled in accent up to the current value, and a round thumb drawn as the sun (`orb` with a halo ring). Mono hour ticks beneath; a small pill "back to now" beside it. Focus shows a 2px sky-text outline on the thumb.

### Navigation
- **Header:** fixed, transparent over the sky in sky-text; once scrolled it takes 94% ground with a hairline below. Wordmark 700. Desktop links 520 at 86% opacity with an underline that draws in from the left on hover and stays for the current page. "Conditions at a glance" (quiet button) and "Book a call" (sun button) always visible.
- **Mobile:** below 860px a full-screen menu sheet with large headline-size links that rise in, staggered 50ms; current item in accent.
- **Glance sheet:** a native dialog sliding in from the right, 34rem, ground background, Rule left edge.

### Ledger Row (signature)
The almanac table of entries. Mono date with a small circle marker, title and Haze summary, kind and note, and a diagonal arrow icon. On hover a `ground-2` band scales in behind the row, the date dot turns ember and grows, and the arrow turns ember and nudges up-right. Rows rise slightly as they scroll into view where scroll timelines are supported.

A project with a capture gets a **window** in its row: a 16:10 crop of its live page in a 17rem column between title and kind, 10px radius, 1px Rule border. At rest it is dimmed, like an unlit room. Hover or focus on the row lights it (420ms) and pans down the page (2600ms, back in 900ms). Touch devices always show it lit. Below 760px it sits full width under the row's text. Tools without a capture give the space to the text.

### Unbuilt card (signature)
A project with nothing public to show gets a dotted card in the window's place, and at the top of its case study: a house on the roofline drawn only as a dotted plan, 2px dotted Dim border. A crane sets it down one storey at a time over a 16s loop, windows light in the accent as each lands, and a cat watches. The caption says why there is nothing to see ("Being rebuilt from the ground up"). It runs only on screen. Paused, without JavaScript or with reduced motion, it rests with two storeys up. Never use it for a project that has a real screenshot.

Published work with no screen to photograph (a library, a command-line tool) gets the standing version: the same dotted frame and cat, but a finished house with no plan and no crane, its lamps going on and off. Heights and lamps differ from row to row. Never put the crane on finished work. The caption comes from `cardNote`.

### Almanac Panel (signature)
A 10px panel on the hero sky, filled with `band-1` darkened toward black, holding a dashed-rule table of your time and phase, my time and phase, and sunset, with the day dial below. Scrubbing the dial re-keys the whole sky.

### Sky and Skyline (signature)
Six flex bands (34/17/13/11/10/15 on the hero) that swap colour with a 90ms stagger per band, stars whose opacity is set by the phase, a sun or crescent moon travelling an arc, and the SVG roofline: far roofs in the phase tint, near roofs, tank, tree, wire, owls and the cat in ground ink, windows that light with a 110ms stagger.

### Sun Arc (reading progress)
On reading pages, a small pill-topped badge in the bottom-right where an ember dot crosses a dotted arc and drops below the horizon at the end of the page. On phones it becomes an ember line under the header.

## Do's and Don'ts

### Do:
- **Do** read every sky and accent colour from the phase variables so the surface works in night, dawn, day, golden and dusk.
- **Do** put dated content on the ledger grid (8.5rem date, flexible main, 11rem kind, arrow) with `line` top rule and `line-soft` row dividers.
- **Do** set dates, times and counts in JetBrains Mono with tabular numerals.
- **Do** set anything meant to be read in Literata; structure and controls in Bricolage Grotesque.
- **Do** time sky changes on the 1400ms `cubic-bezier(0.65, 0, 0.35, 1)` clock and stagger them band by band; UI responses use `cubic-bezier(0.16, 1, 0.3, 1)` at 200 to 420ms.
- **Do** collapse every motion to an instant change under reduced motion.
- **Do** draw icons as inline SVG.

### Don't:
- **Don't** put gradients or blurred glows in the sky; bands and halos are flat and hard-edged.
- **Don't** use drop shadows to lift surfaces; step from `ground` to `ground-2` instead.
- **Don't** introduce a second warm colour on the ground or use the accent as a section background.
- **Don't** lay projects or logs out as a card grid.
- **Don't** use uppercase tracked labels or eyebrow text above headings.
- **Don't** use text glyphs (arrows, ticks) as icons.
