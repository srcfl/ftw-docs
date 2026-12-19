---
title: Easee
description: Så kopplar du laddboxarna Easee Home och Easee Charge till FTW via Easee Cloud.
manufacturer: Easee
protocols:
  - http
driver_ids:
  - easee_cloud
control_supported: true
der_types:
  - ev
---

FTW kopplar till **Easee Home** och **Easee Charge** via **Easee Cloud REST API** (`easee_cloud`). Inget lokalt protokoll eller Modbus behövs.

## Stödda modeller

- **Easee Home**
- **Easee Charge**

Både avläsning och aktiv laddstyrning stöds.

## Så gör du

1. Kontrollera att din Easee-laddbox är online i Easee-appen.
2. Öppna **Inställningar → Enheter** i FTW och lägg till drivrutinen **Easee Cloud** (`easee_cloud`).
3. Ange inloggningsuppgifterna till ditt Easee-konto och välj din laddbox.
4. Spara och verifiera att laddstatus och styrning syns på dashboarden.
