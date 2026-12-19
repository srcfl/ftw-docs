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

## Setup checklist

1. Connect the inverter's Ethernet port (preferred) or WiNet-S dongle to your home LAN and assign a static IP in your router.
2. Make sure no other EMS or Home Assistant Modbus integration is polling the inverter simultaneously.
3. In FTW, open **Settings → Devices** and add the **Sungrow** (`sungrow`) driver with your inverter's IP address.

## Model notes

- **String inverters (SG-RT / SG-CX):** The driver (from v1.5.3+) automatically avoids polling hybrid battery registers and refuses battery dispatch commands on string-only models.
- **Hybrid inverters (SH-RT / SH-RS / SH-T):** Tested with battery control; newer driver versions (1.7.0+) also report the BMS max charge/discharge limits as available power.

See also the [Modbus TCP General Guide](/docs/devices/modbus-tcp/).
