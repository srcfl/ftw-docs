---
title: Growatt
description: Koppla Growatt sträng- och hybridväxelriktare till FTW över Modbus TCP.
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

## Checklista för installation

1. Se till att din Growatt-växelriktare (eller lokal Modbus TCP-gateway kopplad till RS-485) går att nå på ditt lokala nätverk med statisk IP-adress.
2. Följ [Modbus TCP — allmän guide](/docs/sv/devices/modbus-tcp/) för att verifiera IP-adress, port och Unit ID, och kontrollera att ingen annan klient pollar samtidigt.
3. Öppna **Inställningar → Enheter** i FTW och lägg till drivrutinen **Growatt** (`growatt`).

Har du testat Growatt på riktig hårdvara? Dela gärna dina erfarenheter i [Discord](https://ftw.energy/sv/discord) eller öppna en PR.
