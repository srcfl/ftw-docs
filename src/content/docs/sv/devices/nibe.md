---
title: NIBE (lokal & myUplink)
description: Koppla NIBE S-serien lokalt via REST API eller F-/S-serien via myUplink OAuth.
manufacturer: NIBE
protocols:
  - http
driver_ids:
  - nibe_local
  - myuplink
control_supported: true
der_types:
  - heatpump
---

FTW stöder NIBE-värmepumpar via två drivrutiner beroende på modell:

| Drivrutin | Modeller | Protokoll | Styrning |
| --- | --- | --- | --- |
| `nibe_local` | NIBE S-serien (t.ex. S735, S1255, S1155, S320) | Lokalt HTTPS REST API (LAN) | Tillval: solöverskott (Solar PV surplus) |
| `myuplink` | NIBE F1145, F730, F750, S1255 (m.fl. myUplink-pumpar) | myUplink Cloud REST API v2 (OAuth) | Endast läsning |

## Alternativ 1: NIBE S-serien lokalt REST API (`nibe_local`)

Välj `nibe_local` om du har en S-serie: inget molnkonto, ingen OAuth och inget internetberoende.

- Ansluter lokalt över **HTTPS + Basic Auth** med pumpens självsignerade certifikat fäst via `tls_pin_sha256`.
- Läser kompressoreffekt, energiräknare och pumpens registerkarta.
- **Endast läsning som standard.** Det finns ett tillval för att mata pumpens inbyggda **solöverskottsingång** (Solar PV surplus):
  - På pumpen styrs skrivrättigheten av installatörens val för Local REST API (read-only / read-write i **installatörsmeny 7.5.15**) — *inte* "hjälpläge" (aid mode).
  - I FTW under **Inställningar → Enheter** slår du på **Solar PV surplus feed** och sätter ett maxtak över `0`.

## Alternativ 2: myUplink Cloud OAuth (`myuplink`)

Endast läsning (kompressoreffekt samt varmvatten-, inne- och utetemperatur) för F- och S-seriens pumpar via myUplink:

1. Öppna [dev.myuplink.com](https://dev.myuplink.com) och skapa en applikation.
2. Lägg till drivrutinen **MyUplink** under **Inställningar → Enheter** i FTW.
3. Kopiera **callback-URL:en** som FTW visar och klistra in den exakt i myUplink-portalen.
4. Kopiera **Client Identifier** och **Client Secret** från portalen till FTW och spara.
5. Klicka på **Connect to MyUplink**, logga in och godkänn behörighet.
   - Obs: myUplink kan kräva `WRITESYSTEM READSYSTEM offline_access` på samtyckessidan även om drivrutinen bara läser data.
   - Om webbläsaren inte når callback-adressen direkt: kopiera hela URL:en med `code` och `state`, klistra in den i reservfältet i inställningarna och klicka **Complete connection** inom **15 minuter**.
