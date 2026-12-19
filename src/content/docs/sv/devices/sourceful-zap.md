---
title: Sourceful Zap
description: Så använder du Sourceful Zap som lokal P1/HAN-elmätare i FTW.
manufacturer: Sourceful
protocols:
  - http
driver_ids:
  - zap
control_supported: false
der_types:
  - meter
  - pv
  - battery
---

FTW läser **Sourceful Zap** lokalt över HTTP som din **P1/HAN-huvudmätare**. Drivrutinen pratar direkt med Zaps lokala API och fungerar helt utan molnanslutning.

## Rekommendation

- Använd Zap som **huvudmätare** (standardläget).
- Om Zap även ser en växelriktare, ett batteri eller en laddbox bör du i första hand **lägga till den enheten med sin egen FTW-drivrutin**.
- Slå bara på `read_pv` eller `read_battery` under **Inställningar → Enheter** om FTW inte kan prata direkt med växelriktaren (t.ex. om Modbus är stängt eller Zap redan äger RS-485-bussen). Låt dem vara avstängda när en egen drivrutin finns så att energin inte räknas dubbelt.
- Drivrutinen `zap` är **endast läsning** (telemetri, ingen styrning).

## Konfiguration

Öppna **Inställningar → Enheter**, lägg till **Sourceful Zap** (`zap`) och ange `zap.local` eller Zaps lokala statiska IP-adress (använd IP-adressen om mDNS inte når fram i ditt nätverk). Om flera mätare finns kopplade kan du ange `meter_serial` för att låsa huvudmätaren.
