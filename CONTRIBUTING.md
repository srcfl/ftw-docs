# Contributing to FTW Documentation

Thank you for helping improve the FTW documentation! Whether you are fixing a typo, adding a new device setup guide, or translating a page between English and Swedish, pull requests are welcome.

## Quick start

1. Click **"Edit page"** at the bottom of any page on [ftw.energy/docs](https://ftw.energy/docs), or fork this repository.
2. Edit or add Markdown files under `src/content/docs/` (English) and `src/content/docs/sv/` (Swedish).
3. Run checks locally:
   ```bash
   npm ci
   npm run check
   npm run build
   ```
4. Open a pull request against `main`.

## Adding a device guide

1. Check `src/data/devices.generated.json` (synced from `srcfl/device-drivers/devices.yaml`) for the exact `manufacturer`, `protocols`, `driver_ids`, and `control_supported` values.
2. Create `src/content/docs/devices/<brand>.md` (English) and `src/content/docs/sv/devices/<brand>.md` (Swedish).
3. Include only verified setup steps (how to enable Modbus TCP / MQTT / Cloud API, ports, prerequisites, known quirks). Never guess register maps or unsupported settings.
4. Add the new slug to the sidebar in `astro.config.mjs`.

## Syncing the device catalog

The full supported-device tables (`devices/catalog.md`) are generated from [`srcfl/device-drivers`](https://github.com/srcfl/device-drivers):

```bash
npm run sync:devices
```

## Using an AI agent to contribute

See [`AGENTS.md`](./AGENTS.md) for the exact frontmatter schema, validation commands, and machine-readable endpoints (`llms.txt`, `llms-full.txt`, and per-page `.md` files).
