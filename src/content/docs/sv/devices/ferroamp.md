---
title: Ferroamp
description: Så kopplar du Ferroamp EnergyHub och DC2 V2X till FTW över lokal MQTT (eller läsande Modbus).
manufacturer: Ferroamp
protocols:
  - mqtt
  - modbus
driver_ids:
  - ferroamp
  - ferroamp_modbus
  - ferroamp_dc2_v2x
control_supported: true
der_types:
  - battery
  - meter
  - pv
  - v2x_charger
---

FTW stöder **Ferroamp EnergyHub** och den dubbelriktade laddaren **Ferroamp DC2 V2X** lokalt över **MQTT**, samt en läsande **Modbus**-drivrutin för EnergyHub.

## Stödda drivrutiner

| Modellfamilj | Protokoll | Drivrutin | Enhetstyper | Styrning |
| --- | --- | --- | --- | --- |
| EnergyHub / EnergyHub XL | MQTT (rekommenderas) | `ferroamp` | batteri, mätare, solceller | Ja |
| EnergyHub / EnergyHub XL | Modbus TCP | `ferroamp_modbus` | batteri, mätare, solceller | Endast läsning |
| DC2 V2X (20 kW CCS2) | MQTT | `ferroamp_dc2_v2x` | v2x_charger | Ja |

## Checklista — EnergyHub

1. Placera EnergyHub och FTW-boxen på samma LAN och ge EnergyHub en statisk IP-adress i routern.
2. **Använd MQTT (`ferroamp`) för full styrning:** EnergyHub har en lokal MQTT-broker på **port `1883`** med autentisering.
3. Öppna **Inställningar → Enheter** i FTW, lägg till **Ferroamp** (`ferroamp`) och ange EnergyHubs IP-adress, port `1883` och inloggningsuppgifter.
4. Använd bara `ferroamp_modbus` om du specifikt vill ha enbart läsning via Modbus.

## Checklista — DC2 V2X

- Alltid parad med en Ferroamp EnergyHub på Ferroamps DC-nanogrid.
- Ansluter via laddarens lokala MQTT-broker på **port `1883`** med autentisering.
- Laddaren **måste stå i manuellt läge (Manual mode)** för att ta emot MQTT-styrning från FTW.
