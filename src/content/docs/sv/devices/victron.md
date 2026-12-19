---
title: Victron Energy
description: Så aktiverar du Modbus TCP eller MQTT på en Victron Venus OS GX-enhet (Cerbo GX, Ekrano GX, Venus GX) för FTW.
manufacturer: Victron Energy
protocols:
  - modbus
  - mqtt
driver_ids:
  - victron
  - victron_mqtt
control_supported: false
der_types:
  - pv
  - battery
  - meter
---

FTW läser **Victron Energy**-system — inklusive **Cerbo GX / Ekrano GX / Venus GX**, **MultiPlus-II**, **Quattro-II**, **SmartShunt** och **SmartSolar MPPT** — lokalt via din GX-enhet med **Venus OS**.

> **Stödstatus:** Både `victron` (Modbus TCP) och `victron_mqtt` (MQTT) är för närvarande **endast läsning** (`control: false`) i `srcfl/device-drivers`.

## Aktivera Modbus TCP på GX-enheten (Venus OS)

1. Öppna GX-enhetens skärm eller **Remote Console** i webbläsaren på ditt lokala nätverk.
2. Gå till **Settings → Services → Modbus TCP**.
3. Slå på **Modbus TCP** (lyssnar på TCP-port **`502`**).
4. Ge GX-enheten en **statisk IP-adress** i routern.

## Installation i FTW

1. Öppna **Inställningar → Enheter** i FTW.
2. Lägg till **Victron** (`victron` för Modbus TCP på port `502`, eller `victron_mqtt` om MQTT är aktiverat i Venus OS) med GX-enhetens lokala IP-adress.
