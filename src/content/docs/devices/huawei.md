---
title: Huawei
description: How to enable Modbus TCP on Huawei SUN2000 inverters (SDongle) and LUNA2000 batteries for FTW.
manufacturer: Huawei
protocols:
  - modbus
driver_ids:
  - huawei
control_supported: false
der_types:
  - battery
  - meter
  - pv
---

FTW reads **Huawei SUN2000** inverters and **LUNA2000** battery systems locally over **Modbus TCP** using the `huawei` driver.

> **Support status:** Currently **read-only** (`control: false`) in `srcfl/device-drivers`. Modbus TCP (via SDongle) and RS-485/Modbus RTU are mutually exclusive — the SDongle must be connected for Modbus TCP.

## Prerequisites

- Huawei **SDongle** powered and connected to your home LAN (with a **static IP** in your router).
- **SUN2000 app** (or FusionSolar app) with **Installer** credentials.

## Enable Modbus TCP on the SDongle

1. Open the **SUN2000 app** and choose **Connect → WLAN**, then join the inverter's Wi-Fi network (initial Wi-Fi password is usually `Changeme` — change it after first login).
2. Log in as **Installer** (factory default password is often `00000a`).
3. Navigate to **Settings → Communication Configuration → Dongle Parameter Settings → Modbus-TCP**.
4. Choose access mode:
   - **`Unrestricted`:** Allows any single LAN client at a time (easiest for FTW).
   - **`Restricted`:** Requires entering your FTW box's static LAN IP address as trusted client.
5. Save settings. Note that Huawei SDongles typically listen on TCP port **`502`** or **`6607`**.

## Setup in FTW

1. Open **Settings → Devices** in FTW and add **Huawei** (`huawei`).
2. Enter the SDongle's static LAN IP address, port (`502` or `6607`), and Unit ID (usually `1`).

## Notes & Troubleshooting

- **Single-client limit:** The Huawei SDongle supports only **one** Modbus TCP client at a time. Make sure Home Assistant or another EMS is not polling it simultaneously.
- **LUNA2000 battery data:** Battery temperature, power, and SoC are read from energy storage unit 1 once unit 1 reports a rated power above `0`.
