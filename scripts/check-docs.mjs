#!/usr/bin/env node
/**
 * Validates all documentation files in src/content/docs/:
 *  - Valid YAML frontmatter with title and description
 *  - Device guide schema (manufacturer, protocols, driver_ids, control_supported)
 *  - Public-repo safety check (no accidental internal hostnames, private IPs, secrets)
 *  - Dry-run of llms.txt / llms-full.txt generation
 */
import fs from 'node:fs';
import path from 'node:path';
import { generateAll, parseDocFile } from './generate-llms.mjs';

const ROOT = process.cwd();
const DOCS_DIR = path.join(ROOT, 'src', 'content', 'docs');

const BANNED_PATTERNS = [
  { name: 'tailscale-hostname', re: /tail[a-z0-9]+\.ts\.net/i },
  { name: 'tailscale-ip', re: /\b100\.(?:6[4-9]|[7-9][0-9]|1[01][0-9]|12[0-7])\.\d+\.\d+\b/ },
  { name: 'internal-home-path', re: /\/home\/(?:milliwatt|fredde|box)\b/i },
  { name: 'internal-org-name', re: /\bresilion\b/i },
  { name: 'private-key', re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
];

const NON_BRAND_DEVICE_SLUGS = new Set(['index', 'catalog', 'modbus-tcp']);

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) out.push(full);
  }
  return out.sort();
}

function main() {
  const errors = [];
  const files = walk(DOCS_DIR);
  if (files.length === 0) {
    errors.push('No documentation files found under src/content/docs/');
  }

  for (const file of files) {
    const rel = path.relative(ROOT, file);
    let doc;
    try {
      doc = parseDocFile(file);
    } catch (err) {
      errors.push(err.message);
      continue;
    }

    const fm = doc.frontmatter;
    if (typeof fm.title !== 'string' || !fm.title.trim()) {
      errors.push(`${rel}: missing or empty frontmatter "title"`);
    }
    if (typeof fm.description !== 'string' || !fm.description.trim()) {
      errors.push(`${rel}: missing or empty frontmatter "description"`);
    }

    const stripped = doc.lang === 'sv' ? doc.noExt.replace(/^sv\//, '') : doc.noExt;
    if (stripped.startsWith('devices/')) {
      const slug = stripped.slice('devices/'.length);
      if (!NON_BRAND_DEVICE_SLUGS.has(slug)) {
        if (typeof fm.manufacturer !== 'string' || !fm.manufacturer.trim()) {
          errors.push(`${rel}: device guide must set frontmatter "manufacturer"`);
        }
        if (!Array.isArray(fm.protocols) || fm.protocols.length === 0) {
          errors.push(`${rel}: device guide must set non-empty array "protocols"`);
        }
        if (!Array.isArray(fm.driver_ids) || fm.driver_ids.length === 0) {
          errors.push(`${rel}: device guide must set non-empty array "driver_ids"`);
        }
        if (typeof fm.control_supported !== 'boolean') {
          errors.push(`${rel}: device guide must set boolean "control_supported"`);
        }
      }
    }

    const raw = fs.readFileSync(file, 'utf8');
    for (const pat of BANNED_PATTERNS) {
      if (pat.re.test(raw)) {
        errors.push(`${rel}: matched banned public-repo pattern (${pat.name})`);
      }
    }
  }

  try {
    const stats = generateAll({ dryRun: true });
    console.log(`Docs check OK: ${stats.totalPages} pages (${stats.enPages} EN, ${stats.svPages} SV), ${stats.outputFiles} LLM outputs verified.`);
  } catch (err) {
    errors.push(`generate-llms failed: ${err.message}`);
  }

  if (errors.length > 0) {
    console.error('Documentation check FAILED:');
    for (const e of errors) console.error('  - ' + e);
    process.exit(1);
  }
}

main();
