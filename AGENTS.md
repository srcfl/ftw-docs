# AGENTS.md — FTW Documentation

This repository powers the public FTW documentation at `https://ftw.energy/docs` (English and Swedish).
It is designed from day one to be **AI- and LLM-friendly both to read and to contribute to**.

## Reading FTW Docs as an AI Agent / LLM

Every page is published as clean Markdown with zero HTML noise:

- **Structured index (EN + SV):** `https://ftw.energy/docs/llms.txt`
- **Language-specific indexes:** `https://ftw.energy/docs/llms-en.txt`, `https://ftw.energy/docs/llms-sv.txt`
- **Full single-file Markdown bundles:**
  - `https://ftw.energy/docs/llms-full.txt` (EN + SV)
  - `https://ftw.energy/docs/llms-full-en.txt` (English only)
  - `https://ftw.energy/docs/llms-full-sv.txt` (Swedish only)
- **Individual page Markdown:** Append `.md` to any documentation URL, e.g.:
  - `https://ftw.energy/docs/devices/pixii.md`
  - `https://ftw.energy/docs/sv/devices/pixii.md`
  - `https://ftw.energy/docs/getting-started/install.md`

## Contributing via Pull Request

### Ground-truth rules (strict)
1. **Never invent hardware details.** Do not guess Modbus register numbers, ports, Unit IDs, menu paths, or wiring steps. Verify against [`srcfl/device-drivers`](https://github.com/srcfl/device-drivers) (`devices.yaml`), [`srcfl/ftw/docs`](https://github.com/srcfl/ftw/tree/master/docs), or confirmed hardware.
2. **Public repository.** Never include customer data, usernames, serial numbers, email addresses, private network addresses, or secrets.
3. **Never edit generated catalog files by hand.** Run `npm run sync:devices` to refresh `src/data/devices.generated.json` and `devices/catalog.md` (EN + SV).

### File layout
- English pages: `src/content/docs/<section>/<slug>.md`
- Swedish pages: `src/content/docs/sv/<section>/<slug>.md`
- Auto-generated device catalog: `src/content/docs/devices/catalog.md` and `src/content/docs/sv/devices/catalog.md`

### Device guide frontmatter schema
Every device guide under `devices/<brand>.md` (and `sv/devices/<brand>.md`) must include:

```yaml
---
title: Pixii
description: How to connect a Pixii PowerShaper to FTW over Modbus TCP and MQTT.
manufacturer: Pixii
protocols:
  - modbus
  - mqtt
driver_ids:
  - pixii
  - pixii_pv
control_supported: true
der_types:
  - battery
  - meter
  - pv
---
```

### Validation before opening a PR

```bash
npm ci
npm run check
npm run build
```

`npm run check` validates all frontmatter, checks device guide schemas, and verifies that `llms.txt` generation succeeds.
`npm run build` builds the Astro Starlight site and generates `dist/llms*.txt` plus per-page `.md` exports.

## Continuous maintenance (MilliWatt & agents)

MilliWatt has a standing mandate to continuously maintain and improve `srcfl/ftw-docs`:

- **On FTW or driver updates:** Whenever `srcfl/ftw` or `srcfl/device-drivers` ships a new device, protocol change, or setup flow, run `npm run sync:devices` and open a PR updating the affected English and Swedish guides.
- **From recurring support questions:** Turn recurring, resolved Discord/support questions into general, anonymized documentation updates via PR (never include personal data, usernames, serial numbers, or private network details).
- **Direct support links & stable anchors:** Use `llms.txt`, `llms-en.txt`, or `llms-sv.txt` to find both the canonical web URL (`https://ftw.energy/docs/...`) and section anchors so users can be sent directly to the exact page and section in their language.
- **Recommended stable H2 anchors for new/updated guides:**
  - English: `#prerequisites`, `#setup`, `#troubleshooting`
  - Swedish: `#forutsattningar`, `#installation`, `#felsokning`
