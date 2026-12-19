---
title: Solis
description: Så kopplar du Solis hybrid- (S6-EH3P, S6-EH1P) och strängväxelriktare (S5/S6-GR3P, C&I) till FTW över Modbus TCP.
manufacturer: Solis
protocols:
  - modbus
driver_ids:
  - solis
  - solis_string
control_supported: true
der_types:
  - battery
  - meter
  - pv
---

FTW stöder **Solis** (Ginlong Solis) hybrid- och strängväxelriktare lokalt över **Modbus TCP**.

## Stödda drivrutiner

| Drivrutin | Modeller | Styrning |
| --- | --- | --- |
| `solis` | S6-EH3P (testad), S6-EH1P, S5-GR3P, S6-GR3P, Solis C&I (80–110K-5G) | Ja |
| `solis_string` | Rena PV-strängväxelriktare (1P-G4, 3P-G4, S5-GC, S6-GR1P) | Endast läsning |

## Förutsättningar & viktigt om Wi-Fi-dongel

- Ge din Solis-växelriktare/logger (eller RS-485-till-Modbus TCP-gateway) en **statisk IP-adress** i routern.
- **En-anslutningsgräns på Wi-Fi-dongel:** Många av Solis Wi-Fi-donglar tillåter bara **en aktiv TCP-anslutning åt gången**. Medan FTW är ansluten via Wi-Fi-dongeln kan uppdateringar till **Solis Cloud** pausas — det är ett förväntat beteende hos dongeln, inte ett fel. En separat lokal RS-485-till-Modbus TCP-gateway undviker detta.

## Installation i FTW

1. Öppna **Inställningar → Enheter** i FTW och lägg till **Solis** (`solis` för hybrid/stödda strängmodeller, eller `solis_string` för ren PV-sträng).
2. Ange lokal IP-adress, TCP-port (oftast `502` eller `8899` beroende på gateway/logger) och Unit ID (`1`).

Se även [Modbus TCP — allmän guide](/docs/sv/devices/modbus-tcp/).
