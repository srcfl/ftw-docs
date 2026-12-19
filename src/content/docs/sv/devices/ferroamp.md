---
title: Ferroamp
description: Så aktiverar du MQTT eller Modbus TCP på Ferroamp EnergyHub och kopplar EnergyHub + DC2 V2X till FTW.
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

FTW stöder **Ferroamp EnergyHub** och den dubbelriktade laddaren **Ferroamp DC2 V2X** lokalt över **MQTT** (rekommenderas för full styrning), samt en läsande **Modbus TCP**-drivrutin för EnergyHub.

## Stödda drivrutiner

| Modellfamilj | Protokoll | Drivrutin | Enhetstyper | Styrning |
| --- | --- | --- | --- | --- |
| EnergyHub / EnergyHub XL | MQTT (rekommenderas) | `ferroamp` | batteri, mätare, solceller | Ja |
| EnergyHub / EnergyHub XL | Modbus TCP | `ferroamp_modbus` | batteri, mätare, solceller | Endast läsning |
| DC2 V2X (20 kW CCS2) | MQTT | `ferroamp_dc2_v2x` | v2x_charger | Ja |

## Förutsättningar — aktivera via Ferroamp Support

Lokal MQTT- eller Modbus TCP-åtkomst på EnergyHub aktiveras av Ferroamp Support:

1. Hitta din EnergyHub i routern och ge den en **statisk IP-adress** (DHCP-reservation).
2. Kontakta **Ferroamp Support** och begär aktivering av **MQTT** (rekommenderas för full styrning i FTW) eller **Modbus TCP** (endast läsning, standardport `502`) för din EnergyHub.
3. Invänta bekräftelse från Ferroamp Support innan du lägger till enheten i FTW.

## Installation — EnergyHub

1. Öppna **Inställningar → Enheter** i FTW och lägg till **Ferroamp** (`ferroamp`).
2. Ange EnergyHubs lokala IP-adress, MQTT-**port `1883`** och inloggningsuppgifter.
3. Använd bara `ferroamp_modbus` (port `502`) om du specifikt vill ha enbart läsning via Modbus.

## Installation — DC2 V2X

- Alltid parad med en Ferroamp EnergyHub på Ferroamps DC-nanogrid.
- Ansluter via laddarens lokala MQTT-broker på **port `1883`** med autentisering.
- Laddaren **måste stå i manuellt läge (Manual mode)** för att ta emot MQTT-styrning från FTW.
