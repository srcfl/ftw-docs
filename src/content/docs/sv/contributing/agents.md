---
title: För AI-agenter & LLM:er
description: Så kan AI-agenter och LLM:er läsa FTW-dokumentationen rent och skicka in verifierade pull requests.
---

FTW Docs är byggd för att vara **helt maskinläsbar hela vägen** — både när agenter läser dokumentationen för att hjälpa användare och när de föreslår uppdateringar via PR.

## Läsa dokumentationen

| Adress | Innehåll |
| --- | --- |
| [`/docs/llms.txt`](/docs/llms.txt) | Strukturerat index över alla engelska och svenska sidor med direkta `.md`-länkar |
| [`/docs/llms-sv.txt`](/docs/llms-sv.txt) | Svenskt index |
| [`/docs/llms-en.txt`](/docs/llms-en.txt) | Engelskt index |
| [`/docs/llms-full.txt`](/docs/llms-full.txt) | Hela dokumentationen (EN + SV) i en ren Markdown-fil |
| [`/docs/llms-full-sv.txt`](/docs/llms-full-sv.txt) | Hela svenska dokumentationen i en fil |
| [`/docs/llms-full-en.txt`](/docs/llms-full-en.txt) | Hela engelska dokumentationen i en fil |
| `/docs/<sökväg>.md` | Ren Markdown för valfri enskild sida (t.ex. [`/docs/sv/devices/pixii.md`](/docs/sv/devices/pixii.md)) |

## Bidra via Pull Request

Läs [`AGENTS.md`](https://github.com/srcfl/ftw-docs/blob/main/AGENTS.md) i repots rot innan du öppnar en PR. Viktigaste reglerna:

1. **Endast verifierade fakta:** Verifiera protokoll, drivrutins-ID, portar och steg mot [`srcfl/device-drivers`](https://github.com/srcfl/device-drivers) (`devices.yaml`), [`srcfl/ftw/docs`](https://github.com/srcfl/ftw/tree/master/docs) eller bekräftad hårdvara. Hitta aldrig på Modbus-register eller menyval.
2. **Publikt repo:** Lägg aldrig in kunddata, användarnamn, serienummer, mejladresser, privata IP-adresser eller hemligheter.
3. **Frontmatter för enhetsguider:** Ange `manufacturer`, `protocols`, `driver_ids` och `control_supported` i varje märkesguide.
4. **Verifiera lokalt:**
   ```bash
   npm ci
   npm run check
   npm run build
   ```
