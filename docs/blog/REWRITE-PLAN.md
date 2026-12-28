# Rewrite plan for the existing build logs

Both posts go through `docs/blog/PLAYBOOK.md` ("Rewriting an existing post"). Keep each slug and `date`; set `updated` on publish. Today both fail `pnpm check:logs` on the missing `tldr`, which is the first acceptance check.

Order: **1. Building my portfolio** (it is now wrong, not just old), then **2. How I use AI**.

---

## 1. `building-nadeemashraf-cyou` (Building my portfolio)

### Why it needs more than a polish

The post describes the November version. The December "Dusk Almanac" redesign deleted most of what it explains. Checked against the code on 2026-12-04:

| Claim in the post | Today |
| --- | --- |
| Scroll-filled sentence on each home preview (`story.css`, IntersectionObserver fallback) | Gone: `components/Story.tsx`, `ScrollFallback.tsx` deleted |
| Hero headline morphs between roles | Gone: `HeroHeading.tsx` deleted |
| Sticky stacking cards per section | Gone: `Sheets.tsx`, `Rows.tsx` deleted |
| Glass overlays and the `backdrop-filter` minifier bug | No `backdrop-filter` left in `styles/` |
| Rumi as a cursor-following character | Now a seal-point Siamese on the roofline, speech bubble, WebAudio meow |
| 22 prerendered pages, ~190 KB first-load JS, Lighthouse 99 to 100 | Measured on the old build; must be re-run |
| "Open to roles" checkbox drives pill, card and pulse | Drives the availability line in the recruiter sheet and build logs |

Still true and worth keeping: content as files in Keystatic, static rendering, the metadata, sitemap, OG and JSON-LD work, the resting-state-is-readable rule, cookieless PostHog, Web Audio instead of audio files.

### The new story

**Kind:** deep dive, with the redesign as the twist. A post that says "I built it, then threw most of it away, and here's why" shows more judgment than one that only lists features.

**Working title (a claim):** "I rebuilt my portfolio around one idea: the sky is your local time" `[placeholder: confirm the angle with Nadeem]`

**TL;DR lines to aim for:**
- A static Next.js portfolio, every word editable in Keystatic, where the sky follows the visitor's local clock.
- The hard part was making a living background cost nothing: CSS scroll-driven parallax and flat colour bands instead of a canvas.
- `[number from phase 4, e.g. first-load JS or Lighthouse on the new build]`.

**Chapters (headings as claims, to be confirmed in the story map):**

1. **The stake:** recruiters skim in 30 seconds, engineers read for 10 minutes; the first version served the skim and felt like every other portfolio.
2. **What done meant:** goals (two reading speeds, all copy editable, fast on a phone) and non-goals (no database, no CMS bill, no JS-driven scroll).
3. **The shape of it:** `<Flow>` content files → Keystatic reader → static pages → sky computed from `lib/sky.ts` on the client.
4. **Why I threw out the first design:** the November version and what it taught (stacking cards, scroll fill, glass) → the redesign. `<BuildTimeline>` from the commits (8 to 9 Nov build, the glass blur bug, the profiling commit, the 2 Dec redesign). `<Decision considered="keep and polish v1">`.
5. **A sky that follows your clock:** phases and flat bands in `styles/tokens.css`, `lib/sky.ts` from city latitude and longitude, the day dial and `?sky=19.5`. `<Code>` of the phase calculation. `<Decision>` on flat bands vs a canvas or WebGL sky.
6. **Parallax without a scroll handler:** pure CSS scroll-driven parallax in `styles/sky.css`, separate far-roof layer, reduced-motion and unsupported browsers get the still sky. `<Callout kind="gotcha">` for whatever broke while building it `[placeholder: ask Nadeem or find in the diff]`.
7. **Every word is content:** Keystatic singletons for all copy, the `{experience}` token from `careerStart`, socials from a username, local-only admin in production (`lib/keystatic-enabled.ts`). `<Decision>` on Git-based CMS (keep the existing one, add `considered`).
8. **Rumi:** short. Siamese colours per sky phase, WebAudio meow, speech bubble from content. Keep it to one paragraph; it shows craft, not depth.
9. **How I measured it:** re-run everything below. `<Compare>` old vs new where the same metric exists for both builds.
10. **What I'd change:** from Nadeem.

### Measurements to run (phase 4)

On the production build (`pnpm build && pnpm start`), same machine, median of 5:

- `next build` route table: pages prerendered, first-load JS per route (gzipped).
- Lighthouse mobile on each page type: home, work, projects, a case study, a tool page, logs index, a log post. Performance, accessibility, LCP, CLS, TBT.
- DevTools trace, 4x CPU throttle, scrolling the home page: long tasks, frame times, script and layout time. (This also closes "DevTools 4x CPU profile" in `ROADMAP.md`.)
- CSS size and HTML size per page.
- Old numbers for `<Compare>`: from the current post, labelled as measured on the November build. Only compare metrics measured the same way.

### Questions for Nadeem before drafting

1. Why the redesign? What was wrong with v1 in your words?
2. Anything that broke while building the sky or the parallax?
3. What you'd change now.

---

## 2. `how-i-use-ai-in-my-production-workflow` (How I use AI)

### What's wrong with it

It is mostly accurate and well voiced. It reads as an essay, though: no TL;DR, no numbers, three chapters in a row with no block, and the tools chapter is a generic list (`HANDOFF.md` already flags Cursor and Antigravity one-liners as generic and Graphify as described from docs only). The `<Decision>` blocks have no `considered`.

### The rewrite

**Kind:** how I work. Keep the loop `<Flow>` and the spec and hooks decisions; add evidence from slayply, and from this repo now that it has its own pipeline.

**Changes:**

1. Add `tldr`: the rule (I own what ships), the loop, the one guardrail that matters most (hooks).
2. Add `considered` to both `<Decision>` blocks (e.g. spec review vs "review the PR only"; hooks vs prompt rules vs CI-only checks).
3. **Add evidence from slayply** (phase 4 on the slayply repo, read only):
   - ADR count (the post says 23: re-count), test count from the runner, the hook rules from the hook script, commits and active days from `git log`.
   - `<Metrics>` with those three or four numbers, each labelled with its source.
   - `<Code>`: 10 to 15 lines of the real hook that blocks commits to `main` or edits to the spec.
4. **Add a `<Callout kind="gotcha">`:** a time an agent invented an API or a hook caught something. `[placeholder: a real example from Nadeem]`
5. **Tools chapter:** cut to what Nadeem actually uses daily and what each is for, in his words. Move Antigravity to "still learning" unless he says otherwise. `[placeholder: confirm]`
6. **New short chapter:** this playbook as an example of the loop applied to writing (spec = `PLAYBOOK.md`, guardrail = `check:logs`, evidence = `evidence.md`). Only if Nadeem agrees; it's meta.
7. "What I'd change": keep, it's honest and his.
8. Keep Sources.

### Questions for Nadeem before drafting

1. Is slayply's repo the one to measure, and is it public?
2. One real incident where a guardrail or a test caught an agent.
3. Which tools you use every day versus tried.

---

## Done means

- `pnpm check:logs` passes on both with no unexplained warnings.
- Every number traces to `content-drafts/<slug>/evidence.md`.
- Seniority score of five or more signals in each `audit.md`.
- `pnpm build` passes; both render in dev with TL;DR and blocks.
- Nadeem has resolved every placeholder and switched status to Published in Keystatic.
