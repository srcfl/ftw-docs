---
title: SolarEdge
description: How to enable Modbus TCP on SolarEdge inverters (SE, Home, HD-Wave, StorEdge, and legacy K-series) and connect them to FTW.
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
| SE Series (Single-Phase & Three-Phase), SolarEdge Home, StorEdge | `solaredge` | meter, pv | Yes | Standard SolarEdge Modbus TCP, commonly **port `1502`** (or `502`) |
| SolarEdge HD-Wave / StorEdge (PV only) | `solaredge_pv` | pv | Yes | SunSpec Modbus TCP with PV active-power-limit curtailment |
| SolarEdge legacy K-series with display (SE7K / SE10K / SE17K / SE25K) | `solaredge_legacy` | pv | Yes | Legacy firmware K-series PV inverters via Modbus TCP with curtailment |

## Prerequisites

- Inverter connected to your home LAN (Ethernet preferred over Wi-Fi) with a **static IP / DHCP reservation**.
- Physical access to the inverter to enable Modbus TCP locally (or SolarEdge SetApp installer access).

## Enable Modbus TCP on the inverter

1. Locate the red on/off toggle switch on the inverter (typically bottom-left).
2. Push the toggle left to **`(P)`** for **1 second**, then release.
3. Scan the **QR code** on the right side of the inverter with your phone to join the inverter's local Wi-Fi network (accept *"Use network anyway"* if warned there is no internet).
4. Open a browser and go to **`http://172.16.0.1/`** (or use SolarEdge SetApp).
5. Go to **Communication Settings** and enable **Modbus TCP**.
6. **Note the TCP port number** shown — usually **`1502`** or **`502`**.

## Setup in FTW

1. Open **Settings → Devices** in FTW and pick the matching SolarEdge driver (`solaredge`, `solaredge_pv`, or `solaredge_legacy` for older K-series with display).
2. Enter the inverter's local LAN IP address, the TCP port (`1502` or `502`), and Unit ID (usually `1`).

## Troubleshooting

- **Single-client limit:** SolarEdge inverters generally allow only **one** active Modbus TCP client at a time. Stop any Home Assistant or other EMS Modbus polling before connecting FTW (see [Multiple Modbus masters](/docs/troubleshooting/#multiple-modbus-masters)).
- **TCP opens, but empty SunSpec probe:** Double-check **Unit ID** (try `1`) and confirm you selected `solaredge_legacy` if you have a legacy K-series inverter with an LCD display.
