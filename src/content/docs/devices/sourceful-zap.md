---
title: Sourceful Zap
description: How to use Sourceful Zap as your local P1/HAN site meter in FTW.
manufacturer: Sourceful
protocols:
  - http
driver_ids:
  - zap
control_supported: false
der_types:
  - meter
  - pv
  - battery
---

FTW reads **Sourceful Zap** locally over HTTP as your **P1/HAN site meter**. It talks directly to Zap's local API and keeps working without Sourceful cloud.

## Best practice

- Use Zap as your **site meter** (the default).
- If Zap also sees an inverter, battery, or charger, **prefer adding that device with its own native FTW driver** whenever possible.
- Only enable `read_pv` or `read_battery` under **Settings → Devices** if FTW cannot talk to the inverter directly (for example, Modbus is closed or Zap already owns the RS-485 bus). Leave them off when a native driver owns that device so FTW does not count it twice.
- The `zap` driver is **read-only** (telemetry only; it never writes control commands).

## Configuration

In **Settings → Devices**, add **Sourceful Zap** (`zap`) using `zap.local` or your Zap's static LAN IP address (use the LAN IP if mDNS does not cross your network). If you have multiple meters on one Zap, set `meter_serial` to pin the site meter.
