---
title: Contributing to FTW Docs
description: How to edit pages, add new device guides, and translate documentation via GitHub PRs.
---

This documentation works like an open wiki backed by GitHub: anyone (or their AI agent) can propose improvements via a pull request.

## Edit an existing page

1. Click **Edit page** at the bottom of any page.
2. Make your change in Markdown and open a pull request on GitHub.

## Add a new device setup guide

1. Check the [Supported Devices Catalog](/docs/devices/catalog/) (synced from `srcfl/device-drivers`) for the exact driver IDs and protocols.
2. Create `src/content/docs/devices/<brand>.md` (English) and `src/content/docs/sv/devices/<brand>.md` (Swedish).
3. Add the required frontmatter (`title`, `description`, `manufacturer`, `protocols`, `driver_ids`, `control_supported`).
4. Add the new guide to `astro.config.mjs` so it appears in the sidebar.
5. Run `npm run check && npm run build` and open a pull request.

Need help? Ask in [Discord](https://ftw.energy/discord) or check [`CONTRIBUTING.md`](https://github.com/srcfl/ftw-docs/blob/main/CONTRIBUTING.md).
