---
title: Sungrow
description: How to connect Sungrow hybrid (SH-RT, SH-RS, SH-T) and string (SG-RT, SG-CX) inverters to FTW over Modbus TCP.
manufacturer: Sungrow
protocols:
  - modbus
driver_ids:
  - sungrow
control_supported: true
der_types:
  - battery
  - meter
  - pv
---

FTW supports Sungrow hybrid and string inverters locally over **Modbus TCP** using the `sungrow` driver.

## Supported model families

- **SH-RT** (Three-Phase Hybrid, tested): SH5.0RT, SH6.0RT, SH8.0RT, SH10RT
- **SH-RS** (Single-Phase Hybrid): SH3.0RS, SH3.6RS, SH4.0RS, SH5.0RS, SH6.0RS
- **SH-T** (Three-Phase Hybrid High-Power): SH8.0RT, SH10RT, SH15T, SH20T, SH25T
- **SG-RT** (Three-Phase String, PV + meter only — no battery): SG5.0RT – SG25RT
- **SG-CX** (Three-Phase Commercial String): SG25CX – SG50CX

## Prerequisites — Direct Ethernet strongly recommended

- **Option 1 — Direct Ethernet LAN port (Recommended):** Plug an Ethernet cable from the inverter's built-in **LAN port** to your router and assign a **static IP**. Modbus TCP (port `502`) is typically enabled by default on this port and provides the stability required for full battery control.
- **Option 2 — WiNet-S dongle (Limited / backup only):** WiNet-S is less stable and may restrict functionality. If you must enable Modbus TCP on a WiNet-S dongle:
  1. Find its IP in your router (often named `espressif`) or use Local Access in iSolarCloud / iSolarFusion (`http://11.11.11.1`).
  2. Open the dongle's web UI in a browser and log in (default: `admin` / `pw8888`).
  3. Go to **System → Transfer Configuration → Modbus TCP** and enable **Local Port**.

## Setup in FTW

1. Make sure no other EMS or Home Assistant Modbus integration is polling the inverter simultaneously.
2. In FTW, open **Settings → Devices**, add **Sungrow** (`sungrow`), and enter the inverter's LAN IP address and port `502`.

## Troubleshooting

- **SG-RT / SG-CX string inverters showing offline or failed reads:** Make sure your `sungrow` driver is **v1.5.3 or newer** — older versions polled SH hybrid battery registers that string inverters do not answer.
- **Hybrid BMS limits:** From driver v1.7.0+, the driver reports the BMS's max charge and discharge current as available power.
