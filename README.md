# FTW Documentation (`srcfl/ftw-docs`)

Bilingual (English & Swedish) user documentation and device setup guides for [FTW](https://ftw.energy), built with [Astro Starlight](https://starlight.astro.build/).

- **Live URL target:** `https://ftw.energy/docs`
- **LLM / Agent endpoints:**
  - `/docs/llms.txt` (index, EN + SV)
  - `/docs/llms-en.txt`, `/docs/llms-sv.txt`
  - `/docs/llms-full.txt`, `/docs/llms-full-en.txt`, `/docs/llms-full-sv.txt`
  - Every page is also published as clean Markdown at `/docs/<path>.md`

## Commands

```bash
npm ci
npm run sync:devices   # Refresh device catalog from srcfl/device-drivers
npm run check          # Validate frontmatter, schemas & llms generation
npm run build          # Build Starlight site + llms*.txt + per-page .md
npm run dev            # Local dev server
```

See [`AGENTS.md`](./AGENTS.md) for AI agent instructions and [`CONTRIBUTING.md`](./CONTRIBUTING.md) for human contributors.
