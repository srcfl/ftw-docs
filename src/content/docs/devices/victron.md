---
title: Victron Energy
description: How to enable Modbus TCP or MQTT on a Victron Venus OS GX device (Cerbo GX, Ekrano GX, Venus GX) for FTW.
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

FTW reads **Victron Energy** systems — including **Cerbo GX / Ekrano GX / Venus GX**, **MultiPlus-II**, **Quattro-II**, **SmartShunt**, and **SmartSolar MPPT** — locally through your GX device running **Venus OS**.

> **Support status:** Both `victron` (Modbus TCP) and `victron_mqtt` (MQTT) are currently **read-only** (`control: false`) in `srcfl/device-drivers`.

## Enable Modbus TCP on your GX device (Venus OS)

1. Open the GX device's touchscreen or **Remote Console** in a browser on your LAN.
2. Go to **Settings → Services → Modbus TCP**.
3. Turn **Modbus TCP** **On** (listens on TCP port **`502`**).
4. Reserve a **static IP** for the GX device in your router.

## Setup in FTW

1. Open **Settings → Devices** in FTW.
2. Add **Victron** (`victron` for Modbus TCP on port `502`, or `victron_mqtt` if you have MQTT enabled on Venus OS) with your GX device's local IP address.
