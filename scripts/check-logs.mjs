#!/usr/bin/env node
/**
 * Build log linter: the mechanical half of the audit in docs/blog/PLAYBOOK.md.
 * Usage: node scripts/check-logs.mjs [file.mdx ...]   (default: every content/logs/*.mdx)
 * Exit 1 on any error. Warnings never fail the run, but each one needs a reason to stay.
 * No dependencies: the frontmatter parser handles the flat YAML Keystatic writes.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';

const LOGS = 'content/logs';
const DRAFTS = 'content-drafts';

const HYPE = [
  'revolutionary', 'seamless', 'seamlessly', 'cutting-edge', 'game-changing', 'game changer', 'passionate',
  'leverage', 'leveraged', 'leveraging', 'unlock', 'unlocks', 'delve', 'robust', 'blazing', 'supercharge',
  'world-class', 'best-in-class', 'synergy', 'empower', 'effortless', 'effortlessly', 'in today\'s',
  'fast-paced', 'it\'s worth noting', 'furthermore', 'moreover', 'tapestry', 'testament',
];
const BLOCKS = /<(Decision|Code|Figure|Metrics|Flow|Callout|BuildTimeline|Compare)\b/;
const METHOD_HINT = /\b(in|on|across|over|per|with|under|measured|local|test|run|runs|median|p\d\d|build|lighthouse|from)\b/i;

/** Unquoted values containing ": " or " #" turn into YAML maps or comments and break the build. */
function yamlTraps(src) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return [];
  const out = [];
  for (const line of m[1].split(/\r?\n/)) {
    const v = line.match(/^\s+-\s+(.*)$/)?.[1] ?? line.match(/^[A-Za-z][\w-]*:\s+(.*)$/)?.[1];
    if (v && !/^['"]/.test(v) && /:\s|\s#/.test(v)) out.push(`quote this YAML value (it contains ": " or " #"): ${line.trim()}`);
  }
  return out;
}

function parseFrontmatter(src) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: null, body: src };
  const data = {};
  let key = null;
  for (const raw of m[1].split(/\r?\n/)) {
    const item = raw.match(/^\s+-\s*(.*)$/);
    if (item && key) {
      if (!Array.isArray(data[key])) data[key] = [];
      data[key].push(unquote(item[1]));
      continue;
    }
    const kv = raw.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (kv) {
      key = kv[1];
      const v = kv[2].trim();
      data[key] = v === '' ? [] : v === '[]' ? [] : unquote(v);
    }
  }
  return { data, body: src.slice(m[0].length) };
}

function unquote(v) {
  v = v.trim();
  if ((v.startsWith("'") && v.endsWith("'")) || (v.startsWith('"') && v.endsWith('"'))) {
    return v.slice(1, -1).replace(/''/g, "'");
  }
  return v;
}

const words = (s) =>
  s
    .replace(/<[A-Z][\s\S]*?\/>/g, ' ') // self-closing blocks
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#*_`>|-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;

function checkFile(file, knownTags) {
  const errors = [];
  const warns = [];
  const src = readFileSync(file, 'utf8');
  const slug = basename(file, '.mdx');
  const { data, body } = parseFrontmatter(src);
  if (!data) return { errors: ['no frontmatter'], warns };
  const status = data.status || 'published';
  const live = status === 'published';
  const err = (m) => errors.push(m);
  for (const t of yamlTraps(src)) err(t);
  const liveErr = (m) => (live ? errors : warns).push(m); // strict only for what ships

  // frontmatter
  if (!data.title) err('title is missing');
  if (!data.date) liveErr('date is missing');
  if (!data.summary) err('summary is missing');
  else {
    const sentences = data.summary.split(/(?<=[.!?])\s+(?=[A-Z])/).length;
    if (sentences > 1) warns.push('summary should be one sentence');
    if (data.summary.length > 200) warns.push(`summary is ${data.summary.length} characters; keep it under 200`);
  }
  const tags = Array.isArray(data.tags) ? data.tags : [];
  if (tags.length < 1 || tags.length > 3) liveErr(`tags: ${tags.length}, want 1 to 3`);
  for (const t of tags) if (knownTags.size && !knownTags.has(t)) warns.push(`tag "${t}" is new; reuse an existing tag if one fits`);
  const tldr = Array.isArray(data.tldr) ? data.tldr : [];
  if (tldr.length < 2 || tldr.length > 4) liveErr(`tldr: ${tldr.length} lines, want 2 to 4`);
  if (!Array.isArray(data.stack) || data.stack.length === 0) warns.push('stack is empty');

  // whole-text rules (frontmatter included: it ships too)
  const all = src;
  if (/\[placeholder:/i.test(all)) liveErr('unresolved [placeholder: ...] (never ship one)');
  if (/—/.test(all)) err('em dash found; use a colon, comma or full stop');
  if (/\s–\s/.test(all)) err('en dash used as a dash; use a colon, comma or full stop');
  if (/\p{Extended_Pictographic}/u.test(all)) err('emoji found; no decoration in content');
  const lower = all.toLowerCase();
  for (const w of HYPE) {
    const re = new RegExp(`(^|[^a-z])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z]|$)`, 'i');
    if (re.test(lower)) warns.push(`hype or filler word: "${w}"`);
  }
  if (/^#\s/m.test(body)) err('# heading in body; the title is the only h1');
  if (/\b(we|our|us)\b/i.test(body.replace(/<[\s\S]*?\/>/g, ''))) warns.push('"we/our/us" found; first person singular unless a team did the work');

  // structure
  const total = words(body);
  if (total < 600) liveErr(`${total} words; a build log is 600 to 1,500`);
  if (total > 1800) warns.push(`${total} words; over 1,500, consider splitting into a series`);
  const parts = body.split(/^##\s+/m).slice(1);
  if (parts.length < 4) warns.push(`${parts.length} chapters; want at least 4`);
  let sinceBlock = 0;
  for (const part of parts) {
    const [headingLine, ...rest] = part.split(/\r?\n/);
    const heading = headingLine.trim();
    const text = rest.join('\n');
    const n = words(text);
    const closing = /^(what i'd change|sources)/i.test(heading);
    if (closing) continue; // short by design, and never needs a block
    if (n > 300) warns.push(`chapter "${heading}" is ${n} words; keep chapters to 80 to 250`);
    if (n < 40 && !BLOCKS.test(text)) warns.push(`chapter "${heading}" is ${n} words and has no block; merge it`);
    sinceBlock = BLOCKS.test(text) ? 0 : sinceBlock + 1;
    if (sinceBlock >= 3) warns.push(`three chapters in a row without a block, ending at "${heading}"; add a Decision, Code, Figure, Compare or Callout`);
    if (/^(introduction|background|overview|conclusion|summary)$/i.test(heading)) warns.push(`chapter "${heading}" is a generic heading; make it a claim`);
  }
  const last = parts.at(-1)?.split(/\r?\n/)[0]?.trim() ?? '';
  if (!/^what i'd change/i.test(last) && !/^sources$/i.test(last)) err(`last chapter is "${last}"; end with "What I'd change" (Sources may follow)`);
  if (!parts.some((p) => /^what i'd change/i.test(p))) err('no "What I\'d change" chapter');
  if (!/<Decision\b/.test(body)) liveErr('no <Decision> block; a senior post shows at least one choice');
  if (!/<(Metrics|Compare)\b/.test(body)) warns.push('no <Metrics> or <Compare>; is there really nothing to measure?');

  // metrics need a method
  for (const m of body.matchAll(/label:\s*"([^"]*)"/g)) {
    if (!METHOD_HINT.test(m[1])) warns.push(`metric label "${m[1]}" does not say how it was measured`);
  }

  // every number in Metrics/Compare should be in the evidence log, when there is one
  const evidence = join(DRAFTS, slug, 'evidence.md');
  if (existsSync(evidence)) {
    const ev = readFileSync(evidence, 'utf8');
    const values = [...body.matchAll(/(?:value|before|after):\s*"([^"]*)"/g)].map((m) => m[1]);
    for (const v of values) {
      for (const num of v.match(/\d[\d.,]*/g) ?? []) {
        if (!ev.includes(num)) warns.push(`"${num}" (in "${v}") is not in ${evidence}`);
      }
    }
  } else if (live && /<(Metrics|Compare)\b/.test(body)) {
    warns.push(`no ${evidence}; numbers cannot be traced`);
  }

  return { errors, warns, status };
}

const files = process.argv.slice(2).length
  ? process.argv.slice(2)
  : readdirSync(LOGS).filter((f) => f.endsWith('.mdx')).map((f) => join(LOGS, f));

const knownTags = new Set();
for (const f of readdirSync(LOGS).filter((f) => f.endsWith('.mdx'))) {
  const { data } = parseFrontmatter(readFileSync(join(LOGS, f), 'utf8'));
  if (data?.status && data.status !== 'published') continue;
  for (const t of Array.isArray(data?.tags) ? data.tags : []) knownTags.add(t);
}

let failed = false;
for (const f of files) {
  const { errors, warns, status } = checkFile(f, knownTags);
  const mark = errors.length ? 'FAIL' : 'ok  ';
  console.log(`${mark} ${f}${status ? ` (${status})` : ''}`);
  for (const e of errors) console.log(`  error  ${e}`);
  for (const w of warns) console.log(`  warn   ${w}`);
  if (errors.length) failed = true;
}
process.exit(failed ? 1 : 0);
