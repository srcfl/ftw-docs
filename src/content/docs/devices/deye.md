---
title: Deye
description: How to configure Modbus on Deye hybrid and string inverters and connect them to FTW.
manufacturer: Deye
protocols:
  - modbus
driver_ids:
  - deye
  - deye_micro
control_supported: true
der_types:
  - battery
  - meter
  - pv
---

FTW supports **Deye** single-phase and three-phase hybrid inverters (LV and HV) as well as grid-tie string inverters via the `deye` Modbus driver (with full battery control), plus a read-only `deye_micro` driver for microinverters.

## Supported models

- **SUN Single-Phase Hybrid (LV):** `SUN-5/6/8K-SG01LP1-EU`
- **SUN Three-Phase Hybrid (LV & HV):** `SUN-5/6/8/10/12K-SG04LP3-EU`, `SUN-5–25K-SG01HP3-EU-AM2`
- **SUN String (Grid-Tie):** `SUN-8/10/12K-G` (PV + meter only)
- **Deye microinverters:** `deye_micro` (read-only)

## Inverter settings (required for Modbus)

On the Deye inverter's touchscreen display:

1. Navigate to **Settings → Advanced Function → Paral. Set3**.
2. Set **Modbus SN** to **`01`**.

## RS-485 port reference (if using an RS-485-to-TCP gateway or Sourceful Zap)

Connect to the model's dedicated Modbus RS-485 RJ45 port — **never** use the BMS, Parallel, CAN, or DRM ports:

- `SG04LP3-EU` → **Meter-485**
- `SG01LP1-EU` → **Modbus RS-485**
- `SG01HP3-EU` → **RS485**

## Setup in FTW

1. Ensure your Deye logger or RS-485-to-Modbus TCP gateway has a **static IP** on your home LAN.
2. Open **Settings → Devices** in FTW, add **Deye** (`deye`), and enter the local IP address, TCP port (typically `502` via TCP gateway or `8899` via Solarman logger), and Unit ID `1`.
