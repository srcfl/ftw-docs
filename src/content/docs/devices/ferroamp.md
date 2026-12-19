---
title: Ferroamp
description: How to connect Ferroamp EnergyHub and DC2 V2X bidirectional chargers to FTW over local MQTT (or read-only Modbus).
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

FTW supports **Ferroamp EnergyHub** and the **Ferroamp DC2 V2X** bidirectional charger locally over **MQTT**, plus a read-only **Modbus** telemetry option for EnergyHub.

## Supported drivers

| Model family | Protocol | Driver ID | DER types | Control |
| --- | --- | --- | --- | --- |
| EnergyHub / EnergyHub XL | MQTT (recommended) | `ferroamp` | battery, meter, pv | Yes |
| EnergyHub / EnergyHub XL | Modbus TCP | `ferroamp_modbus` | battery, meter, pv | Read-only |
| DC2 V2X (20 kW CCS2) | MQTT | `ferroamp_dc2_v2x` | v2x_charger | Yes |

## Setup checklist — EnergyHub

1. Place your EnergyHub and FTW box on the same LAN with a static IP reservation for the EnergyHub.
2. **Use MQTT (`ferroamp`) for full control:** The EnergyHub exposes a local MQTT broker on **port `1883`** with authentication.
3. In FTW, open **Settings → Devices**, add **Ferroamp** (`ferroamp`), and enter the EnergyHub's IP address, port `1883`, and MQTT credentials.
4. Only use `ferroamp_modbus` if you explicitly want read-only Modbus telemetry.

## Setup checklist — DC2 V2X

- Always paired with a Ferroamp EnergyHub on the Ferroamp DC nanogrid.
- Connects via the charger's local MQTT broker on **port `1883`** with authentication.
- The charger **must be set to Manual mode** to accept MQTT control commands from FTW.
