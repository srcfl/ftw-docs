#!/usr/bin/env node
/**
 * Generates LLM- and agent-friendly Markdown artifacts into dist/:
 *  - dist/llms.txt (llmstxt.org compliant index for EN + SV)
 *  - dist/llms-en.txt, dist/llms-sv.txt
 *  - dist/llms-full.txt, dist/llms-full-en.txt, dist/llms-full-sv.txt
 *  - Clean per-page .md exports at dist/<slug>.md (e.g. dist/devices/pixii.md, dist/sv/devices/pixii.md)
 *
 * Pass --dry-run to validate parsing and generation without writing to dist/.
 */
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

const ROOT = process.cwd();
const DOCS_DIR = path.join(ROOT, 'src', 'content', 'docs');
const DIST_DIR = path.join(ROOT, 'dist');
const BASE_URL = 'https://ftw.energy/docs';

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) out.push(full);
  }
  return out.sort();
}

export function parseDocFile(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    throw new Error(`Missing YAML frontmatter in ${path.relative(ROOT, filePath)}`);
  }
  const frontmatter = yaml.load(match[1]) || {};
  const body = match[2].trim();
  const rel = path.relative(DOCS_DIR, filePath).replace(/\\/g, '/');
  const noExt = rel.replace(/\.mdx?$/, '');
  const lang = noExt === 'sv' || noExt.startsWith('sv/') ? 'sv' : 'en';
  const mdRelPath = `${noExt}.md`;
  const url = `${BASE_URL}/${mdRelPath}`;

  const stripped = lang === 'sv' ? noExt.replace(/^sv\/?/, '') : noExt;
  const parts = stripped.split('/').filter(Boolean);
  let section = 'overview';
  if (parts.length > 1) section = parts[0];

  return {
    filePath,
    rel,
    noExt,
    lang,
    section,
    mdRelPath,
    url,
    frontmatter,
    body,
  };
}

function cleanBodyForMarkdown(body) {
  return body.replace(/<!--[\s\S]*?-->\s*/g, '').trim();
}

function renderSinglePageMarkdown(doc) {
  const lines = [`# ${doc.frontmatter.title}`, ''];
  if (doc.frontmatter.description) {
    lines.push(`> ${doc.frontmatter.description}`, '');
  }
  const meta = [];
  if (doc.frontmatter.manufacturer) meta.push(`- **Manufacturer:** ${doc.frontmatter.manufacturer}`);
  if (Array.isArray(doc.frontmatter.protocols) && doc.frontmatter.protocols.length) {
    meta.push(`- **Protocols:** ${doc.frontmatter.protocols.join(', ')}`);
  }
  if (Array.isArray(doc.frontmatter.driver_ids) && doc.frontmatter.driver_ids.length) {
    meta.push(`- **Drivers:** ${doc.frontmatter.driver_ids.join(', ')}`);
  }
  if (typeof doc.frontmatter.control_supported === 'boolean') {
    meta.push(`- **Control supported:** ${doc.frontmatter.control_supported ? 'Yes' : 'No (read-only)'}`);
  }
  meta.push(`- **Source URL:** ${doc.url}`);
  lines.push(...meta, '', cleanBodyForMarkdown(doc.body), '');
  return lines.join('\n');
}

const SECTION_ORDER = ['overview', 'getting-started', 'devices', 'contributing'];
const SECTION_LABELS = {
  en: {
    overview: 'Overview',
    'getting-started': 'Getting Started',
    devices: 'Devices & Setup Guides',
    contributing: 'Contributing & AI Agents',
  },
  sv: {
    overview: 'Översikt',
    'getting-started': 'Kom igång',
    devices: 'Enheter & konfigurationsguider',
    contributing: 'Bidra & AI-agenter',
  },
};

function renderSectionList(docs, lang) {
  const out = [];
  for (const sec of SECTION_ORDER) {
    const items = docs.filter((d) => d.section === sec);
    if (!items.length) continue;
    out.push(`## ${SECTION_LABELS[lang][sec] || sec}`, '');
    for (const d of items) {
      const desc = d.frontmatter.description ? `: ${d.frontmatter.description}` : '';
      out.push(`- [${d.frontmatter.title}](${d.url})${desc}`);
    }
    out.push('');
  }
  return out.join('\n');
}

function renderLlmsIndex(docs, mode) {
  if (mode === 'en') {
    return [
      '# FTW Documentation (English)',
      '',
      '> Official English documentation for FTW — a local-first home energy management system (EMS). Every page is available as clean Markdown by appending .md to its URL.',
      '',
      '## Bundles',
      '',
      `- [Full English documentation (single file)](${BASE_URL}/llms-full-en.txt)`,
      `- [Bilingual index (EN + SV)](${BASE_URL}/llms.txt)`,
      `- [Swedish index](${BASE_URL}/llms-sv.txt)`,
      '',
      renderSectionList(docs, 'en'),
    ].join('\n');
  }
  if (mode === 'sv') {
    return [
      '# FTW Dokumentation (Svenska)',
      '',
      '> Officiell svensk dokumentation för FTW — lokal energistyrning för hemmet. Varje sida finns som ren Markdown genom att lägga till .md på adressen.',
      '',
      '## Samlingsfiler',
      '',
      `- [Hela svenska dokumentationen (en fil)](${BASE_URL}/llms-full-sv.txt)`,
      `- [Tvåspråkigt index (EN + SV)](${BASE_URL}/llms.txt)`,
      `- [Engelskt index](${BASE_URL}/llms-en.txt)`,
      '',
      renderSectionList(docs, 'sv'),
    ].join('\n');
  }
  const enDocs = docs.filter((d) => d.lang === 'en');
  const svDocs = docs.filter((d) => d.lang === 'sv');
  return [
    '# FTW Documentation',
    '',
    '> Official documentation for FTW (Forty-Two Watts) — local-first home energy management for solar inverters, batteries, EV chargers, heat pumps, and meters. Available in English and Swedish, with clean Markdown at every URL (.md).',
    '',
    '## Quick Links for LLMs & Agents',
    '',
    `- [English index](${BASE_URL}/llms-en.txt)`,
    `- [Swedish index](${BASE_URL}/llms-sv.txt)`,
    `- [Full documentation — EN + SV](${BASE_URL}/llms-full.txt)`,
    `- [Full documentation — English only](${BASE_URL}/llms-full-en.txt)`,
    `- [Full documentation — Swedish only](${BASE_URL}/llms-full-sv.txt)`,
    '- [Contributing & agent instructions (AGENTS.md)](https://github.com/srcfl/ftw-docs/blob/main/AGENTS.md)',
    '',
    '# English',
    '',
    renderSectionList(enDocs, 'en'),
    '# Svenska',
    '',
    renderSectionList(svDocs, 'sv'),
  ].join('\n');
}

function renderLlmsFull(docs, heading) {
  const parts = [`# ${heading}`, ''];
  for (const d of docs) {
    parts.push('---', '', renderSinglePageMarkdown(d));
  }
  return parts.join('\n');
}

export function generateAll({ dryRun = false } = {}) {
  const files = walk(DOCS_DIR);
  const docs = files.map(parseDocFile);
  const enDocs = docs.filter((d) => d.lang === 'en');
  const svDocs = docs.filter((d) => d.lang === 'sv');

  const outputs = new Map();
  outputs.set('llms.txt', renderLlmsIndex(docs, 'all'));
  outputs.set('llms-en.txt', renderLlmsIndex(enDocs, 'en'));
  outputs.set('llms-sv.txt', renderLlmsIndex(svDocs, 'sv'));
  outputs.set('llms-full.txt', renderLlmsFull(docs, 'FTW Documentation — Full Reference (EN + SV)'));
  outputs.set('llms-full-en.txt', renderLlmsFull(enDocs, 'FTW Documentation — Full Reference (English)'));
  outputs.set('llms-full-sv.txt', renderLlmsFull(svDocs, 'FTW Dokumentation — Komplett referens (Svenska)'));

  for (const d of docs) {
    outputs.set(d.mdRelPath, renderSinglePageMarkdown(d));
  }

  if (!dryRun) {
    fs.mkdirSync(DIST_DIR, { recursive: true });
    for (const [relPath, content] of outputs) {
      const target = path.join(DIST_DIR, relPath);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, content, 'utf8');
    }
  }

  return { totalPages: docs.length, enPages: enDocs.length, svPages: svDocs.length, outputFiles: outputs.size };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const dryRun = process.argv.includes('--dry-run');
  const stats = generateAll({ dryRun });
  console.log(
    `${dryRun ? '[dry-run] ' : ''}Generated ${stats.outputFiles} LLM/Markdown files (${stats.enPages} EN, ${stats.svPages} SV, ${stats.totalPages} total pages).`
  );
}
