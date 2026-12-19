---
title: Ferroamp
description: How to enable MQTT or Modbus TCP on Ferroamp EnergyHub and connect EnergyHub + DC2 V2X to FTW.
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

FTW supports **Ferroamp EnergyHub** and the **Ferroamp DC2 V2X** bidirectional charger locally over **MQTT** (recommended for full control), plus a read-only **Modbus TCP** option for EnergyHub.

## Supported drivers

| Model family | Protocol | Driver ID | DER types | Control |
| --- | --- | --- | --- | --- |
| EnergyHub / EnergyHub XL | MQTT (recommended) | `ferroamp` | battery, meter, pv | Yes |
| EnergyHub / EnergyHub XL | Modbus TCP | `ferroamp_modbus` | battery, meter, pv | Read-only |
| DC2 V2X (20 kW CCS2) | MQTT | `ferroamp_dc2_v2x` | v2x_charger | Yes |

## Prerequisites — Enable MQTT or Modbus TCP via Ferroamp Support

Local MQTT / Modbus TCP access on EnergyHub is enabled by Ferroamp Support:

1. Find your EnergyHub's local IP address in your router and reserve a **static IP** (DHCP reservation).
2. Contact **Ferroamp Support** and request activation of **MQTT** (recommended for full FTW control) or **Modbus TCP** (read-only, default port `502`) for your specific EnergyHub unit.
3. Wait for confirmation from Ferroamp Support before adding the device in FTW.

## Setup — EnergyHub

1. In FTW, open **Settings → Devices** and add **Ferroamp** (`ferroamp`).
2. Enter your EnergyHub's local IP address, MQTT **port `1883`**, and MQTT credentials.
3. Only use `ferroamp_modbus` (port `502`) if you specifically want read-only Modbus telemetry.

## Setup — DC2 V2X

- Always paired with a Ferroamp EnergyHub on the Ferroamp DC nanogrid.
- Connects via the charger's local MQTT broker on **port `1883`** with authentication.
- The charger **must be in Manual mode** to accept MQTT control commands from FTW.
