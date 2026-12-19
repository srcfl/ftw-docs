---
title: SolarEdge
description: How to connect SolarEdge string, Home, HD-Wave, StorEdge, and legacy K-series inverters to FTW over Modbus TCP.
manufacturer: SolarEdge
protocols:
  - modbus
driver_ids:
  - solaredge
  - solaredge_pv
  - solaredge_legacy
control_supported: true
der_types:
  - pv
  - meter
---

FTW connects locally to SolarEdge inverters over **Modbus TCP** (SunSpec).

## Supported drivers

| Model family | Driver ID | DER types | Control | Notes |
| --- | --- | --- | --- | --- |
| SE Series (Single-Phase & Three-Phase), SolarEdge Home, StorEdge | `solaredge` | meter, pv | Yes | Standard SolarEdge Modbus TCP, typically **port `1502`** |
| SolarEdge HD-Wave / StorEdge (PV only) | `solaredge_pv` | pv | Yes | SunSpec Modbus TCP with PV active-power-limit curtailment |
| SolarEdge legacy K-series with display (SE7K / SE10K / SE17K / SE25K) | `solaredge_legacy` | pv | Yes | Legacy firmware K-series PV inverters via Modbus TCP with curtailment |

## Setup checklist

1. **Enable Modbus TCP** on your SolarEdge inverter (via SolarEdge SetApp or the inverter's local configuration interface).
2. **Check the TCP port:** SolarEdge inverters commonly use **port `1502`** (rather than `502`). Verify which port is configured on your inverter.
3. **Reserve a static IP** for the inverter in your router and ensure no other Modbus TCP client (such as Home Assistant) is polling it at the same time — SolarEdge inverters typically allow only one active Modbus TCP client.
4. In FTW, open **Settings → Devices**, pick the matching SolarEdge driver, and enter the inverter's IP address and port.

See also the [Modbus TCP General Guide](/docs/devices/modbus-tcp/).
