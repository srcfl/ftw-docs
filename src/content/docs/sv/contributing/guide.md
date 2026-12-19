---
title: Bidra till dokumentationen
description: Så redigerar du sidor, lägger till nya enhetsguider och översätter via GitHub-PR:er.
---

Dokumentationen fungerar som en öppen wiki i GitHub: vem som helst (eller deras AI-agent) kan föreslå förbättringar via en pull request.

## Redigera en befintlig sida

1. Klicka på **Redigera sida** längst ner på valfri sida.
2. Gör din ändring i Markdown och öppna en pull request på GitHub.

## Lägg till en ny enhetsguide

1. Kontrollera exakta drivrutins-ID:n och protokoll i [Stödda enheter (katalog)](/docs/sv/devices/catalog/) (synkad från `srcfl/device-drivers`).
2. Skapa `src/content/docs/devices/<märke>.md` (engelska) och `src/content/docs/sv/devices/<märke>.md` (svenska).
3. Lägg in obligatorisk frontmatter (`title`, `description`, `manufacturer`, `protocols`, `driver_ids`, `control_supported`).
4. Lägg till guiden i sidomenyn i `astro.config.mjs`.
5. Kör `npm run check && npm run build` och öppna en pull request.

Behöver du hjälp? Fråga i [Discord](https://ftw.energy/sv/discord) eller läs [`CONTRIBUTING.md`](https://github.com/srcfl/ftw-docs/blob/main/CONTRIBUTING.md).
