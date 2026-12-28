# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: hiring teams (recruiters and engineering managers) assessing Nadeem for Full-Stack, Software and Forward Deployed Engineer roles, in India or abroad. They arrive from a résumé link, LinkedIn or a referral, often on a phone, and decide in under a minute whether to keep reading.

Secondary: engineers who come to read the build logs (blog) and open-source pages, and who judge depth of thinking.

## Product Purpose

A personal site that shows who Nadeem is as an engineer, a teammate and a person, and gets the right hiring team to book a call. The blog ("build logs") publishes how he thinks: decisions, trade-offs, evidence. Success: a hiring manager books a call or emails; an engineer finishes a log and subscribes or follows.

The site itself is a demonstration of frontend craft: motion, accessibility and performance are part of the evidence, not decoration.

## Positioning

An engineer who writes his decisions down. Five years owning freight software for US brokers end to end, from the customer call to the deploy, with the paper trail (specs, ADRs, handoff notes) to show for it. The site is the trail made visible.

## Operating Context

- Next.js (App Router) on Vercel. Content edited from one place (a CMS) so Nadeem can rewrite every piece of copy himself.
- Blog posts are MDX, need RSS, OG images, structured data and clean reading on mobile.
- Booking via Cal.com links; email contact.
- The recruiter summary (the "30-second version": roles sought, experience, stack, notice period, work preference, relocation, visa, qualities) stays as an idea; its form can change.

## Capabilities and Constraints

- Stack: Next.js is fixed. Everything else may be rebuilt from scratch.
- All site copy must be editable from one interface. Nadeem will rewrite content later; placeholders are acceptable until then but must be clearly marked.
- Analytics: Vercel Analytics, Speed Insights, PostHog (cookieless) are in use today.
- One résumé PDF is public (`public/resume/Nadeem_Ashraf_Resume.pdf`, the master).

## Brand Commitments

- Rumi, a Siamese cat, is a recurring character on the site.
- "Writing decisions down" is a defining trait.
- Interests shown publicly (updated 2026-12-29): cats (Rumi), food spots and new places, nature and space, collecting sticks, building ideas with AI, cooking, games. Also cleared earlier, not shown now: owls, horses, caring for strays, poetry, music, sketching, maps, calligraphy and type.
- Content voice: see `docs/WRITING-GUIDE.md` (first person, plain, facts only, no hype, no em dashes). The guide's grayscale rule no longer binds the redesign.
- Employer work appears as results only, with no product, platform or customer names. No stealth work, family or relationship details anywhere.

## Evidence on Hand

- Experience: `content/experience/*.yaml` (three roles, 2021 to now).
- Side project case studies: `content/projects/` (slayply, Project Atrium, Raavi, Hatstand, MochiJS, Tapestry).
- Screenshots of the live projects: `public/screens/<slug>/cover.webp`.
- Open-source tools: `content/tools/` (schemafied, depman, shadcn/ui theme editor).
- Build logs: `content/logs/` (two posts).
- No testimonials, press or client logos exist; none may be invented.

## Product Principles

1. Show the thinking, not only the output: every project leads to its decisions.
2. A recruiter gets the facts in 30 seconds; an engineer gets depth on demand.
3. Personality is real and specific, never filler: one person's interests, used with restraint.
4. The site proves the craft it claims: accessible, fast, and motion that respects the reader.

## Accessibility & Inclusion

WCAG 2.2 AA. Full keyboard use, visible focus, `prefers-reduced-motion` honoured everywhere, readable on small phones, no meaning carried by motion or colour alone.
