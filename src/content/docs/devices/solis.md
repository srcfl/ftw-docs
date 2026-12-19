---
title: Solis
description: How to connect Solis hybrid (S6-EH3P, S6-EH1P) and string (S5/S6-GR3P, C&I) inverters to FTW over Modbus TCP.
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

FTW supports **Solis** (Ginlong Solis) hybrid and string inverters locally over **Modbus TCP**.

## Supported drivers

| Driver ID | Models | Control |
| --- | --- | --- |
| `solis` | S6-EH3P (tested), S6-EH1P, S5-GR3P, S6-GR3P, Solis C&I (80–110K-5G) | Yes |
| `solis_string` | Non-hybrid PV string inverters (1P-G4, 3P-G4, S5-GC, S6-GR1P) | Read-only |

## Prerequisites & Important Wi-Fi dongle note

- Reserve a **static IP** for your Solis inverter/logger (or RS-485-to-Modbus TCP gateway) in your router.
- **Wi-Fi dongle single-connection caveat:** On many Solis Wi-Fi dongles, the dongle only supports **one active TCP connection at a time**. While FTW is connected over the Wi-Fi dongle, updates to **Solis Cloud** may pause — this is expected behavior of the dongle, not a fault. Using a dedicated local RS-485-to-Modbus TCP gateway avoids competing with the Wi-Fi dongle.

## Setup in FTW

1. Open **Settings → Devices** in FTW and add **Solis** (`solis` for hybrid/supported string, or `solis_string` for PV-only string).
2. Enter the local IP address, TCP port (typically `502` or `8899` depending on gateway/logger), and Unit ID (`1`).

See also the [Modbus TCP General Guide](/docs/devices/modbus-tcp/).
