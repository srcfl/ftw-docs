---
title: Growatt
description: Koppla Growatt sträng- och hybridväxelriktare till FTW över Modbus TCP, inklusive känd felsökning.
manufacturer: Growatt
protocols:
  - modbus
driver_ids:
  - growatt
control_supported: false
der_types:
  - pv
  - battery
  - meter
---

FTW har en community-drivrutin för **Modbus TCP** (`growatt`) för flera av Growatts sträng- och hybridväxelriktare.

> **Stödstatus:** Community-drivrutin, för närvarande **endast läsning** (`control: false`) och markerad som otestad i `srcfl/device-drivers`.

## Stödda modellfamiljer

Samtliga familjer nedan använder Modbus-drivrutinen `growatt` (solceller, batteri, mätare, endast läsning):

- **MAX-serien** (trefas kommersiell): MAX50 – MAX125
- **MIC-serien** (mikro): MIC600 – MIC3000
- **MIN-serien** (enfas sträng): MIN2500 – MIN6000
- **MOD-serien** (trefas sträng): MOD3000 – MOD10000
- **SPH-serien** (enfas hybrid): SPH3000 – SPH6000
- **SPH-TL3-serien** (trefas hybrid): SPH5000TL3 – SPH10000TL3

## Installation

1. Se till att din Growatt-växelriktare (eller lokal RS-485-till-Modbus TCP-gateway) går att nå på ditt lokala nätverk med statisk IP-adress.
2. Följ [Modbus TCP — allmän guide](/docs/sv/devices/modbus-tcp/) för att verifiera IP-adress, port och Unit ID, och kontrollera att ingen annan klient pollar samtidigt.
3. Öppna **Inställningar → Enheter** i FTW och lägg till drivrutinen **Growatt** (`growatt`).

## Felsökning

- **Delvis misslyckade Modbus-läsningar (`driver_poll: N of 19 modbus reads failed`):** Om enstaka registerläsningar misslyckas kan PV-noden tillfälligt markeras offline. När solcellerna tappas bort kan beräknad husförbrukning se ut att falla (energibalans utan solproduktion) utan att huset faktiskt ändrat förbrukning. Säkerställ att ingen annan klient pollar samtidigt och att du kör senaste versionen av `growatt`-drivrutinen.
