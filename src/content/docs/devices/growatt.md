---
title: Growatt
description: Connecting Growatt string and hybrid inverters to FTW over Modbus TCP, including known diagnostics notes.
manufacturer: Growatt
protocols:
  - modbus
driver_ids:
  - growatt
control_supported: false
der_types:
  - pv
  - battery
  - meter
---

FTW includes a community **Modbus TCP** telemetry driver (`growatt`) covering several Growatt string and hybrid inverter series.

> **Support status:** Community driver, currently **read-only** (`control: false`) and marked untested across the listed families in `srcfl/device-drivers`.

## Supported model families

All families below use the `growatt` Modbus driver (`pv`, `battery`, `meter`, read-only):

- **MAX Series** (Three-Phase Commercial): MAX50 – MAX125
- **MIC Series** (Micro): MIC600 – MIC3000
- **MIN Series** (Single-Phase String): MIN2500 – MIN6000
- **MOD Series** (Three-Phase String): MOD3000 – MOD10000
- **SPH Series** (Single-Phase Hybrid): SPH3000 – SPH6000
- **SPH-TL3 Series** (Three-Phase Hybrid): SPH5000TL3 – SPH10000TL3

## Setup

1. Ensure your Growatt inverter (or local RS-485-to-Modbus TCP gateway) is reachable on your local network with a static IP.
2. Follow the [Modbus TCP General Guide](/docs/devices/modbus-tcp/) to confirm IP address, TCP port, and Unit ID, and verify no other integration is polling the same port.
3. In FTW, go to **Settings → Devices** and add the **Growatt** (`growatt`) driver.

## Troubleshooting

- **Partial Modbus read failures (`driver_poll: N of 19 modbus reads failed`):** If 1–2 register reads fail intermittently on your model, FTW may briefly mark the PV node offline; when the PV node drops out, live calculated house load can dip artificially (energy balance without solar) even though your house load did not actually change. Make sure no other client is polling simultaneously and check you are on the latest `growatt` driver version.
