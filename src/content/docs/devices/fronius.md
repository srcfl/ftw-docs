---
title: Fronius
description: How to enable Modbus TCP on Fronius Datalogger and GEN24 inverters (or use Solar API) and connect to FTW.
manufacturer: Fronius
protocols:
  - modbus
  - http
driver_ids:
  - fronius
  - fronius_api
  - fronius_smart_meter
control_supported: false
der_types:
  - pv
  - battery
  - meter
---

FTW connects to **Fronius** inverters (Primo, Symo, GEN24, Tauro, Verto) and Smart Meter TS locally over **Modbus TCP** (`fronius`, `fronius_smart_meter`) or over **HTTP Solar API** (`fronius_api`). All bundled Fronius drivers are currently **read-only** (`control: false`).

## Prerequisites

- Inverter on the same local network with a **static IP** (DHCP reservation).
- **Classic Fronius with Datalogger:** Admin credentials for the inverter web UI.
- **Fronius GEN24:** Technician login (or customer account with support enabled).

## Enable Modbus TCP — Classic Fronius (Datalogger)

1. Open the inverter's local web UI (via its LAN IP, or its local Wi-Fi AP `240.xxxxx` / `239` with default password `12345678` at `http://192.168.250.181`).
2. Log in with **Admin** credentials and open **Modbus** settings.
3. Configure:
   - **Data export via Modbus:** `tcp` (port `502`)
   - **SunSpec Model Type:** `float`
4. Save settings. (If you plan to allow external power control later, set **Controlling via Modbus** to priority `1` in **DNO Editor**.)

## Enable Modbus TCP — Fronius GEN24

1. Open the GEN24 local web UI (LAN IP or Wi-Fi AP password `12345678` at `http://192.168.250.181`).
2. Log in as **Technician** (or enable **Remote Access** / **Support User** under **System → Support** if needed).
3. Go to **Communication → Modbus** and enable **Slave as Modbus TCP** (and **Control via Modbus TCP** if desired), port `502`.

## Setup in FTW

1. Open **Settings → Devices** in FTW.
2. Add **Fronius** (`fronius`) with the inverter's IP address and port `502`, or use **Fronius Solar API** (`fronius_api`) if you prefer read-only HTTP without enabling Modbus.
