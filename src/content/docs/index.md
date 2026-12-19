---
title: FTW Documentation
description: Local-first home energy management for solar inverters, batteries, EV chargers, heat pumps, and smart meters.
---

Welcome to the **FTW** documentation — user guides, device setup instructions, troubleshooting, and an agent-friendly Markdown reference in English and Swedish.

## Start here

- [Install FTW](/docs/getting-started/install/) — Home Assistant OS, Raspberry Pi, or any 64-bit Linux computer
- [Pairing the FTW App](/docs/getting-started/pairing/) — Connect the iOS, Android, or web app to your box
- [Supported Devices Catalog](/docs/devices/catalog/) — All 78 manufacturers and 188 model families synced from `srcfl/device-drivers`
- [Modbus TCP General Guide](/docs/devices/modbus-tcp/) — Networking, static IPs, ports, Unit ID, and verification
- [Troubleshooting & FAQ](/docs/troubleshooting/) — Quick fixes for Modbus errors, stale sockets, IP changes, and myUplink OAuth

## Device setup guides

- **Batteries & inverters:** [Pixii](/docs/devices/pixii/) · [Growatt](/docs/devices/growatt/) · [SolarEdge](/docs/devices/solaredge/) · [Sungrow](/docs/devices/sungrow/) · [Ferroamp](/docs/devices/ferroamp/) · [Fronius](/docs/devices/fronius/) · [Huawei](/docs/devices/huawei/) · [SMA](/docs/devices/sma/) · [Solis](/docs/devices/solis/) · [Deye](/docs/devices/deye/) · [Victron Energy](/docs/devices/victron/)
- **EV chargers:** [Zaptec](/docs/devices/zaptec/) · [Easee](/docs/devices/easee/)
- **Heat pumps & meters:** [NIBE (Local & myUplink)](/docs/devices/nibe/) · [Sourceful Zap](/docs/devices/sourceful-zap/)

## Built for humans, AI agents, and LLMs

Every page on this site is also published as clean Markdown with no HTML wrapper:

- **LLM index (EN + SV):** [`/docs/llms.txt`](/docs/llms.txt) · [`/docs/llms-en.txt`](/docs/llms-en.txt) · [`/docs/llms-sv.txt`](/docs/llms-sv.txt)
- **Single-file full reference:** [`/docs/llms-full.txt`](/docs/llms-full.txt) · [`/docs/llms-full-en.txt`](/docs/llms-full-en.txt) · [`/docs/llms-full-sv.txt`](/docs/llms-full-sv.txt)
- **Any page as Markdown:** Append `.md` to its URL (for example `/docs/devices/pixii.md`).

Want to add or improve a guide? Click **Edit page** on any page or read [For AI Agents & LLMs](/docs/contributing/agents/).
