# HANDOFF

Read this first in a fresh chat, then `ROADMAP.md`, then `design/guide/motion-interaction-content-guide.md.md` if touching motion. Writing any content: read `docs/WRITING-GUIDE.md`.

## State (2026-12-02, redesign)

Site is feature-complete and intended to go live now; content is updated as it grows. `pnpm build` passes.

Routes: `/` (hero, intro and glance, ledger, roles, contact; rules and interests live on `/about` only), `/work` (experience + tooling built at work), `/projects` (side projects + open source), `/projects/[slug]` (case study), `/open-source/[slug]`, `/about`, `/logs`, `/logs/[slug]`, `/logs/rss.xml`, `/resume` (redirect), `/work/:slug` (redirect to `/projects/:slug`), `/keystatic`, 404, sitemap, robots, OG images.

## Decisions (do not re-litigate)

- Positioning (2026-12-29, matches the résumés): "Full-Stack Software Engineer", looking for Full-Stack, Software and Forward Deployed Engineer roles, without "Senior". Experience keeps the real titles: Forward Deployed Engineer I, Software Engineer I, Software Engineer II.
- Employer work is shown as results with no names: say "a rule builder" and "a design system", never the product, platform or customer names. The résumé PDF may name them. Tooling built at work and open-sourced (schemafied, depman) is on the Work page.
- The store is called Project Atrium on the site and its page follows the résumé (Express, PostgreSQL, Redis). It is being rebuilt from the ground up, and the page says so. Don't move the page to the new design until Nadeem says so. Old brand names stay out. `/projects/h-h` redirects.
- Process is always shown as spec first, then tests, then code, with engineering skills and AI as a tool. No "vibe-coding" or blind generation anywhere.
- Stealth and personal details stay out of every file (see `docs/WRITING-GUIDE.md` rules 5 and 6).
- Work preference: remote with hours that overlap US Eastern, or on-site and hybrid in morning shifts. Relocation: UAE, Saudi Arabia, Singapore, Malaysia. Sponsorship required outside India.
- Recruiter sheet: email (hover "Click to copy"), looking for, stack, notice, work, relocation, visa, three selling qualities. No buttons, no résumé repeats.
- Five Cal.com links; Technical discussion is 45 min. Only the master résumé is public; the India, remote and Gulf versions stay local.
- Analytics: Vercel Analytics + Speed Insights + PostHog (cookieless). Keystatic storage is `local` unless `NEXT_PUBLIC_KEYSTATIC_STORAGE=github`.
- Visual world (2026-12-02 redesign): "Dusk Almanac". The sky follows the visitor's local clock in flat bands (`lib/sky.ts`, `styles/tokens.css` phases); a day dial scrubs it; `?sky=19.5` opens at an hour. Rumi sits on the roofline (click to meow; WebAudio). Every page ends in a night close. Direction contract: `.impeccable/surfaces/app-site-page-tsx.md`. Product truth: `PRODUCT.md`.
- Recruiter summary is the "At a glance" sheet in the header (`components/Glance.tsx`), shaped in `lib/site.ts`.
- All copy lives in Keystatic singletons (`/keystatic`): Profile, Recruiter summary, Home and section copy, About (principles, stack, interests), Interface strings.

## Please verify

- Numbers on tool pages come from the repos (test counts are grepped, line counts approximate). Re-check if repos change.
- slayply v2 fills forms but never submits them. It is a case study (`content/projects/slayply.mdx`); `/open-source/slayply` redirects there. The v1 tool page is kept in `content-drafts/slayply-v1/`.
- "What I'd change" sections on schemafied, depman and the theme editor are my suggestions; edit to your real view.
- AI-workflow post: tool one-liners (Cursor, Antigravity) are generic; Graphify is described from public docs, not hands-on use.
- Shadcn theme editor live URL (`shadcnui-theme-editor.nadeemashraf.dev`) did not respond, so it is not linked.
- `[48 hours]` promise removed from the contact lead.

## 2026-12-04: Build log pipeline

- `docs/blog/PLAYBOOK.md` is the brief for any AI writing a build log (repo → facts → commit arcs → story map → measurements → draft → audit → verify → deliver). Claude Code: `/write-build-log <repo>`.
- `docs/blog/REWRITE-PLAN.md` plans the rewrite of both existing logs. "Building my portfolio" describes the pre-redesign site and is now inaccurate: rewrite it before or soon after going live.
- Logs have `status` (draft | review | published; only published ship), `tldr`, `updated`, `series`, `repoUrl`. New entries in `/keystatic` start from `docs/blog/template.mdx`.
- New MDX blocks: `Callout`, `BuildTimeline`, `Compare`; `Decision` takes optional `considered`.
- `pnpm check:logs` lints posts (voice, structure, placeholders, metric methods, numbers vs `content-drafts/<slug>/evidence.md`). Both current posts fail it on the missing `tldr` until rewritten.

## Not yet tested

Real Firefox fallback, Safari, real devices, keyboard-only pass by a human, DevTools 4x CPU profile.

## 2026-12-02: Siamese Rumi, résumé button, editable text

- Rumi is a seal-point Siamese. Per-phase colours live in `styles/tokens.css` (`--rumi-coat/-shade/-chest/-point/-eye/-pupil`); pupils widen at night.
- Hovering, focusing or tapping Rumi shows a speech bubble (`.rumi-says`, portalled to body). Lines come from `content/ui.yaml` → `rumi`; the first is his greeting, then random with no repeats.
- `components/ResumeButton.tsx`: one résumé = a download link, two or more = a menu (Esc / outside click close). Résumés live in `profile.resumes` (pick PDFs from `public/resume`). New PDFs must be un-ignored in `.gitignore` to deploy.
- All interface text is in the nested `ui` singleton (nav, actions, almanac, glance, pages, reading, close, rumi). Unused profile fields and `recruiter.highlights` were removed.
- Keystatic is local-only: `lib/keystatic-enabled.ts` makes `/keystatic` and `/api/keystatic` 404 in production unless `NEXT_PUBLIC_KEYSTATIC_STORAGE=github`.
- Experience is live: `profile.careerStart` + `{experience}` / `{years}` tokens (lib/experience.ts); site pages revalidate daily.
- Socials: pick a network + username/email in Keystatic (lib/socials.ts builds the link); icon-only buttons in the footer only. Hero primary CTA is the résumé (booking stays in the header). Roles render as a shared Timeline (home + /work).
- Parallax: pure CSS scroll-driven (styles/sky.css, end of file). Far roofs are their own SVG layer (.skyline-far). Reduced motion and unsupported browsers get the still sky.

## 2026-12-29: Hatstand, clean-up, log rewrite

- Hatstand case study added (`content/projects/hatstand.mdx`). Its tests were run for the numbers.
- Raavi case study added (`content/projects/raavi.mdx`, order 3). Its tests were run for the numbers. Its website is live at https://devnadeemashraf.github.io/raavi/ and supplies the cover.
- MochiJS case study added (`content/projects/mochijs.mdx`, order 5). Its screenshot is the grid starter game.
- Home shows the latest 4 ledger entries without filters; "Off the clock" was rewritten as a list with one line each.
- `building-nadeemashraf-cyou` was rewritten for the redesign and is in `review`, so it is off the live site until published in `/keystatic`. Evidence is in `content-drafts/building-nadeemashraf-cyou/`.
- Site content was rebuilt from the December 2026 résumés: three roles, new stack, Project Atrium, and a Tapestry case study (order 6; its reader, rules and update tests were run: 100 pass). The old text and PDFs are in `content-drafts/before-2026-12-29/`.
- Project rows show a real screenshot. `cover` on a project (`public/screens/<slug>/cover.webp`) is a tall capture, top 2100 px of the live page at 1440 wide, saved 1040 wide. The row crops it to 16:10 and pans down it on hover or focus. No cover means the text takes the space. Recapture when a live site changes.
- Depth pass: every case study has "How I built it", every one but Atrium has a code sample, every Decision names what was turned down. Role entries can hold several paragraphs; Home shows only the first (`<Timeline brief>`).
- Projects with no `cover` show the dotted building card (`components/Unbuilt.tsx`), captioned by `privateNote`. Give the project a `cover` and the card goes away.
- Rules and interests now live on `/about` only. Close-sky bands keep text on the three deep bands (`styles/sky.css`).
