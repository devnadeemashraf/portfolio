# Build log playbook

The brief for any AI writing a build log for this site: from a project repo to a finished, audited `.mdx` file that drops into `content/logs/`. Follow every phase in order. Each phase has an output file; do not skip one because the next looks easy.

`docs/WRITING-GUIDE.md` still governs voice, privacy and facts. Where this playbook is stricter, this playbook wins. Where they conflict, stop and ask.

## The prompt to paste

> Read `docs/blog/PLAYBOOK.md` and `docs/WRITING-GUIDE.md` in my portfolio repo (`C:/__NADEEM__/projects/portfolio`). Write a build log about **{project}** from the repo at **{path or URL}**. Context only I know: {anything not in the repo: why I started it, who uses it, what's private, what I'd change}. Target reader: {e.g. a hiring manager for a senior full-stack role}. Run the whole pipeline, stop at the story-map checkpoint, and deliver the post with status `review`.

In Claude Code the same thing is `/write-build-log {path}` (`.claude/skills/write-build-log`).

---

## The format: why it looks like this

Engineering blogs that senior reviewers actually finish (Stripe, Cloudflare, Netflix, Uber, Discord, the Google SRE postmortems) share one shape, and it is borrowed from two internal documents big companies already trust:

- **The design doc** (as written at Google and most large companies): context, goals and non-goals, the design, **alternatives considered**, trade-offs. It proves judgment, not effort.
- **The blameless postmortem** (Google SRE): a timeline, what went wrong, the root cause found with evidence, what went well, what changes. It proves honesty and debugging depth.

A build log here is those two documents told as a story by the person who did the work: **lead with the result, show the shape, then go deep on two or three hard problems, each closed by a decision and a number.** Reviewers skim the top, the headings and the boxes first; the prose is for the ones who got hooked. So the boxes must carry the argument on their own.

### What "senior" looks like on the page

A reviewer reads for these signals. Every post must hit at least five; the audit scores them.

| Signal | What it looks like in a post | Weak version to avoid |
| --- | --- | --- |
| Scope judgment | A non-goal stated and defended | Everything I built, listed |
| Alternatives | `<Decision considered="…">` names what lost and why | "I chose X because it's the best" |
| Trade-offs owned | The cost of the choice, in the same breath | Only upsides |
| Evidence | A number with method, machine and limits | "Much faster", "highly scalable" |
| Failure modes | What breaks, under what load, and what I did about it | Happy path only |
| Debugging depth | Symptom → wrong first guess → how I found the real cause | "I fixed a bug" |
| Second-order cost | Maintenance, ops, money, DX, onboarding | Ignored |
| Transferable lesson | Something the reader can do on Monday | A summary of the post |
| Honest status | Pre-launch, side project, experiment, said plainly | Implied production scale |

### The skeleton

Every post follows this order. Headings are written as **claims or findings**, never topics: "Locks were the wrong tool" beats "Concurrency".

| # | Part | Length | Must contain |
| --- | --- | --- | --- |
| 0 | Frontmatter `tldr` | 2 to 4 lines | What I built (and status), the hardest problem, the number that proves it |
| 1 | **The stake** | 80 to 150 words | The problem in the first two sentences. Who it hurts, why it's harder than it looks |
| 2 | **What done meant** | 60 to 120 words | Goals and **non-goals** as a short list (the design-doc move) |
| 3 | **The shape of it** | 40 to 120 words | One `<Flow>` with the hardest node highlighted |
| 4–6 | **One chapter per hard problem** (2 to 4) | 120 to 250 words each | Symptom → first attempt → what I built → proof → `<Decision>` with `considered` |
| opt | **How it came together** | short | `<BuildTimeline>` from the commit history, 4 to 8 entries |
| 7 | **How I measured it** | 80 to 200 words | `<Metrics>` or `<Compare>`, plus the machine, tool, runs and limits |
| 8 | **What I'd change** | 40 to 120 words | Honest. Never invented regrets |
| opt | **Sources** | list | Only for posts that lean on outside material |

**Rhythm rules (what makes it a dev log, not an essay):**

- A block (`Decision`, `Code`, `Figure`, `Flow`, `Compare`, `Callout`, `BuildTimeline`, `Metrics`) at least every second chapter.
- Paragraphs of 1 to 4 sentences. A list when there are three or more parallel items.
- One `<Callout kind="gotcha">` per post for the thing that bit me. It is usually the most-read part.
- Code only when the code *is* the insight: 5 to 20 lines, the interesting part, a real file name.
- 600 to 1,500 words. Over 1,500 means it is two posts: make a series.

### Post kinds

The skeleton bends a little by kind. Pick one in the story map.

- **Deep dive** (default): one project, two to four hard problems. Full skeleton.
- **Incident**: one failure. Stake = the impact; chapters follow the postmortem: timeline, the wrong first guess, root cause, fix, what changed so it can't recur.
- **How I work**: a process or toolchain. Replace "the shape of it" with the loop as a `<Flow>`; separate **what I use** from **what I'm still learning**.
- **Series part**: one problem from a bigger project. Set `series`, link the other parts in the first chapter, keep the full skeleton.

---

## The pipeline

Work in `content-drafts/<slug>/` (git-ignored scratch is fine, but it must exist while working). Every phase writes one file there.

```
content-drafts/<slug>/
  facts.md        phase 1  every fact, with its source
  history.md      phase 2  commit arcs and the timeline
  story-map.md    phase 3  candidate posts, scored; the chosen one
  evidence.md     phase 4  every command run, raw output, environment
  audit.md        phase 6  the audit results
```

### Phase 0: Intake

Collect before reading code. If any of these is unknown, ask once, in one message:

- Repo path or URL, and which branch is the truth.
- **Private or off-limits:** customers, employer systems, stealth work. (Writing guide rules 3 and 6. When in doubt, leave it out.)
- Project status and origin: side project, built at work and open-sourced, experiment.
- Why it exists: the itch or the incident. AI can't read this from code.
- Target reader and role.

### Phase 1: Orient → `facts.md`

Read in this order and stop when the picture is clear: README, manifest files (`package.json`, `pyproject.toml`, `go.mod`, `Cargo.toml`), docs and ADRs, the entry points, the tests, CI config, infra files.

Write `facts.md` as a list where **every line ends with its source**: a file and line, a commit hash, or "Nadeem said". Include: what it does, the stack with versions, the architecture in one paragraph, test count and kind, deploy target, size (`tokei` or `cloc` if available, else "approximate").

Nothing goes into the post that isn't in `facts.md` or `evidence.md`.

### Phase 2: Mine the history → `history.md`

Skip if the repo has no history. Otherwise:

```sh
git log --reverse --date=short --pretty='%h %ad %s' | head -400   # the arc
git log --shortstat --pretty='%h %s' | head -600                    # where the effort went
git log --diff-filter=A --name-only --pretty='%h %ad' -- '*.md'     # when docs/ADRs appeared
git log -S'<keyword>' --oneline                                     # when an idea entered
git log --grep='revert\|fix\|perf\|race\|flaky\|leak' -i --oneline  # the twists
git shortlog -sn                                                    # solo or team (decides "I" vs "we")
```

Look for **arcs**, because arcs are stories:

- `feat` then several `fix` on the same files: a twist. What did the first version get wrong?
- A `revert`, or a rewrite of the same module: a decision that changed. Why?
- `perf` commits: a before/after waiting to be measured.
- A test file added after a fix: a bug that was taken seriously.
- A long gap, then a burst: a re-think.

Write each arc as: dates, commits, files, one line of what happened, one line of what it might teach. Then a dated timeline of 4 to 8 milestones for `<BuildTimeline>`. Only commit subjects and diffs are evidence; never guess intent from a message alone, read the diff.

### Phase 3: Chunk into stories → `story-map.md`

List every candidate post: one hard problem or one arc each. Score each 0 to 2 on:

| Criterion | 2 means |
| --- | --- |
| Stake | Something real breaks or costs if it's wrong |
| Twist | The first approach failed, and the history shows it |
| Evidence | It can be measured or demonstrated now, locally |
| Judgment | There were real alternatives and a trade-off |
| Transferable | A reader learns something they can reuse |
| Safe | Nothing private, nothing employer-internal |

`Safe` is a gate, not a score: a 0 drops the candidate. A post needs a total of 8 or more. If two or more candidates pass, propose a **series** and an order (the one with the best number first).

**Checkpoint.** In an interactive session, stop here and show Nadeem the story map: the chosen post, its title as a claim, its three TL;DR lines, its chapters as headings, and the numbers it will need. Wait for a yes. In a non-interactive run, take the top score and say so in the report.

### Phase 4: Measure → `evidence.md`

Only measure what the chosen story claims. Every number in the post must come from here, with the command and the raw output pasted in.

**Rules for every measurement:**

- Local or a disposable environment only. Never load-test production, a third-party API or anything Nadeem doesn't own.
- Record the machine (CPU, RAM, OS), runtime versions, date, and whether it was a dev or production build.
- Warm up, then run at least 5 times; report the median, and p95 where latency is the point. Never the best run.
- Measure before and after on the same machine in the same session, or don't compare.
- If a number can't be reproduced, it doesn't go in. Mark it `[placeholder: …]` and say what's needed.
- Write each number as: **value, what, how.** "p95 of 38 ms on `POST /orders`, autocannon, 50 connections for 30 s, local production build, median of 5 runs."

**What to measure, by surface.** Pick only what the story needs.

**Frontend (web)**
- Core Web Vitals and scores: `npx lighthouse <url> --output=json --quiet --chrome-flags="--headless"` (mobile is the default; add `--preset=desktop` for desktop). Report LCP, CLS, TBT, and the score per page type.
- JavaScript cost: the route table from the production build (`next build`, `vite build`), gzipped first-load JS per route; what dominates it (`npx source-map-explorer` or the bundler's analyzer).
- Runtime: a DevTools Performance trace with 4x CPU throttling on the heaviest interaction; long tasks over 50 ms, frames, layout and script time.
- Accessibility: Lighthouse accessibility score and `npx @axe-core/cli <url>` violations.
- Render work: React Profiler commits for the interaction that matters.

**Backend (API, services)**
- Throughput and latency: `npx autocannon -c 50 -d 30 <url>` or `k6 run script.js`; requests per second, p50, p97.5/p99. State connections, duration and payload.
- Correctness under concurrency: a script that fires N parallel requests and asserts the invariant (no double charge, no oversell, no lost update). Report "0 violations across R rounds of N".
- Database: `EXPLAIN (ANALYZE, BUFFERS)` before and after an index or query change; rows scanned and execution time.
- Failure handling: kill a dependency or inject latency, show what the service does; retries, timeouts, idempotency.
- Tests: the count by kind (unit, integration, property, e2e) from the runner's own output, and coverage if it's reported.

**Library, CLI or package**
- Speed: `hyperfine --warmup 3 '<cmd>'` against the previous version or the obvious alternative.
- Size: `npm pack --dry-run` (or the built wheel or binary size), install size, dependency count.
- API surface and tests: public functions, test count, any property or fuzz tests.
- Compatibility: the runtime and OS matrix that CI actually runs.

**Data and pipelines**
- Rows or events per second on a fixed sample, peak memory, end-to-end time.
- Correctness: row counts in vs out, duplicates, a checksum.

**Infra and delivery**
- Build and deploy time from CI logs (median of the last 10 runs), image size, cold start.
- Cost, only if Nadeem gives the bill or the pricing math is shown.

**Mobile**
- Cold start time, app size per platform, frame drops on the main list, from the platform profiler.

**AI and LLM features**
- An eval set: N cases, pass rate before and after a prompt or model change.
- Tokens and cost per task, latency per call, from the provider's usage output.
- Failure cases: what it gets wrong, shown honestly.

**Code and process (any project)**
- Size: `tokei` or `cloc`. Commits, active days, first and last commit date from `git log`.
- Decisions recorded: count of ADRs. CI gates: what runs on every push.

### Phase 5: Draft → `content/logs/<slug>.mdx`

Start from `docs/blog/template.mdx` (the same skeleton Keystatic uses for a new entry). Write in the voice in `docs/WRITING-GUIDE.md` section 1: Nadeem speaking, first person, short sentences, no hype, no em dashes.

Frontmatter:

```yaml
title: Zero oversells under 50 parallel buyers   # a claim or a result
status: review                                     # AI never sets published
date: 2026-12-04
summary: One sentence, under 160 characters, with the result in it.
tldr:
  - What I built, for whom, and its status.
  - The hardest problem, in plain words.
  - The number that proves it, with how it was measured.
stack: [ordered by importance]
tags: [1 to 3, reuse existing ones: see content/logs]
series: optional-project-name
repoUrl: optional
```

Chapter craft:

- **First two sentences of the post** state the problem and why it's hard. No background, no "In this post".
- **Each hard-problem chapter** runs: what broke (or would) → what I tried first → what I built → the proof → the decision. Five beats, often five short paragraphs or fewer.
- **Every `<Decision>`** names `considered`: the alternatives and the reason each lost. This is the single strongest seniority signal on the page.
- **Every number** carries its method in the same sentence or in the block label.
- **Link, don't repeat.** Other posts in the series, the repo, the open-source page.
- **What I'd change** comes from Nadeem. If he hasn't said, write `[placeholder: what I'd change]`; never invent regrets.

MDX blocks: exact syntax is in `docs/WRITING-GUIDE.md` section 6.

### Phase 6: Audit → `audit.md`

Do this as an adversarial reviewer, not as the author. Re-read the post cold.

1. **Run the linter:** `pnpm check:logs content/logs/<slug>.mdx`. Zero errors. Every warning either fixed or justified in `audit.md`.
2. **Trace every fact.** Make a table: each claim and number in the post → its line in `facts.md` or `evidence.md`. Anything without a row is cut or becomes a placeholder.
3. **Privacy pass.** Search the post and the drafts folder for customer names, employer names, internal hostnames, stealth projects, people. Writing guide rules 3, 5 and 6.
4. **Seniority score.** Mark each signal from the table above present or absent, with the sentence that shows it. Fewer than five present: revise.
5. **Skim test.** Read only the title, the TL;DR, the headings and the blocks. Does that alone tell the story and show the judgment? If not, the headings aren't claims yet, or a decision is buried in prose.
6. **Voice pass.** Read it aloud. Cut every sentence Nadeem wouldn't say. No "we" unless a team did it.
7. **Claim strength.** Find every superlative, every "fast", "scalable", "secure". Each one gets a number or goes.

### Phase 7: Verify

- `pnpm check:logs`, `pnpm typecheck` and `pnpm build` pass.
- `pnpm dev`, open `/logs/<slug>`: the draft flag shows, the TL;DR renders, every block renders, the table of contents matches the headings, nothing overflows on a 375 px wide window.
- Every link resolves.

### Phase 8: Deliver

Leave `status: review` in the file. Then reply to Nadeem with exactly these parts:

1. **The post:** the path, the title, the TL;DR lines.
2. **Placeholders:** every `[placeholder: …]` and the fact that would resolve it.
3. **Numbers:** a table of every number, its command, and its environment.
4. **Assumptions:** anything inferred rather than read.
5. **Seniority score:** which signals are present.
6. **Next posts:** the rest of the story map as one-line outlines, if any.

Nadeem publishes by opening the entry in `/keystatic`, resolving the placeholders, and switching **Status** to **Published**. Only published posts reach the live site, the RSS feed and the sitemap.

---

## Rewriting an existing post

Same pipeline, with two changes. Phase 1 starts from the current post: list every claim in it and check each against the code as it is **today**; anything no longer true is cut or updated. Keep the slug (links and search depend on it), keep the original `date`, set `updated` to today.
