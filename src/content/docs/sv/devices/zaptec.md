---
title: Zaptec
description: Så kopplar du Zaptec Go, Go 2 och Pro till FTW via Zaptec Cloud.
manufacturer: Zaptec
protocols:
  - http
driver_ids:
  - zaptec_cloud
control_supported: true
der_types:
  - ev
---

FTW kopplar till **Zaptec Go**, **Zaptec Go 2** och **Zaptec Pro** via **Zaptec Cloud REST API** (`zaptec_cloud`). Inget lokalt protokoll eller Modbus behövs.

> **Obs:** Styrningen i `zaptec_cloud` är skriven utifrån Zaptecs API-dokumentation och är markerad som ännu ej bekräftad på hårdvara i `srcfl/device-drivers`. Ha Zaptec-appen redo första gången du slår på styrning.

## Så gör du

1. Se till att din Zaptec-laddare är online på ditt Zaptec-konto.
2. Öppna **Inställningar → Enheter** i FTW och lägg till drivrutinen **Zaptec Cloud** (`zaptec_cloud`).
3. Fyll i **e-postadress** och **lösenord** för ditt Zaptec-konto.
4. Har du flera laddare på kontot kan du ange **laddarens serienummer** för att välja rätt enhet.
5. Spara och kontrollera att värden dyker upp på FTW:s dashboard.
