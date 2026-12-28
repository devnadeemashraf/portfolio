---
version: 1
slug: "app-site-page-tsx"
primary_target: "app/(site)/page.tsx"
related_targets: ["app/(site)/logs/[slug]/page.tsx"]
---

# Surface brief: portfolio site (home first, all routes share the world)

Mode: Experience. Audience: hiring teams first, engineers reading logs second. Action: book a call or email; recruiter summary reachable from every page. Proof: real experience, projects, tools and logs from content/. Constraints: Next.js, Keystatic as the one place to edit all copy, WCAG 2.2 AA, reduced motion honoured, mobile first.

## Direction contract

THESIS: The site is an almanac of one engineer's sky. It is set to the visitor's local hour, and every project, decision and log is a dated entry under it. Refuses the category default of a dark hero, big name, project-card grid.

OWN-WORLD: Sky drawn as flat hard-edged horizontal bands (no soft gradients), five phases (night, dawn, day, golden, dusk), each a fixed band palette. Below the horizon the page is the silhouette ink of a rooftop line (water tanks, neem tree, power line, parapet with Rumi; owls on the wire at night): deep aubergine-indigo ground, moon-white text, ember accent taken from the current phase. Almanac tables on one strict tabular grid carry entries, dates, kinds.

STORY: The visitor sees their own sky and mine (Lucknow), learns who I am in one line, reads conditions at a glance (recruiter summary), browses the ledger of entries, reads a log, books a call.

FIRST VIEWPORT: Full-bleed sky bands at local time; name set large across the bands; one-line role; almanac line (your time and phase, my time and phase, sunset in Lucknow); a sun dial slider to scrub the day; roofline silhouette at the bottom with Rumi on the parapet; "Conditions at a glance" and "Book a call" in the header, visible above the fold.

FORM: Dusk Almanac, candidate 6 of 7 on my ordered list (field sketchbook, survey atlas, RPG quest log, football tactics board, vinyl liner notes, dusk almanac, nastaliq poetry booklet). seed:f10f54255b3ca5d4. Raises: events-not-loops (film), designed unlit states (seven-segment), one destination (quiz), one tabular grid (ASCII). Signature interaction: the day dial scrubs the sky band by band; windows light at dusk; owl arrives at night. Motion grammar: time passing, band-by-band staggered colour swaps, sun travel; blog reading progress is the sun crossing an arc and setting. Cross-document view transitions keep the sky between pages.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
