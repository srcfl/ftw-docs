---
title: SMA
description: How to enable Modbus TCP on SMA Sunny Boy, Sunny Tripower, Sunny Island, and Home Manager 2.0 for FTW.
manufacturer: SMA
protocols:
  - modbus
driver_ids:
  - sma
  - sma_pv
control_supported: true
der_types:
  - pv
  - battery
  - meter
---

FTW connects to **SMA** inverters and energy managers locally over **Modbus TCP**:

| Driver ID | Models | Control |
| --- | --- | --- |
| `sma` | Sunny Boy, Sunny Tripower (Classic, CORE1, CORE2, X), Sunny Island, SMA Home Manager 2.0 | Read-only |
| `sma_pv` | Commercial Sunny Tripower non-hybrid string inverters (STP 50-40 / 50-41 / X-class) | Active-power curtailment |

## Prerequisites

- Inverter on your home LAN with a **static IP** (DHCP reservation).
- **Installer** login credentials (and WPA2-PSK password from the inverter label if connecting via local AP).

## Enable Modbus TCP on the inverter

1. Open the SMA inverter's local web UI in a browser:
   - On your LAN: enter the inverter's local IP address.
   - Via direct Wi-Fi AP (`SMA19xxxxxxx`): `http://192.168.12.3`
   - Via direct Ethernet link-local: `http://169.254.12.3`
2. Log in as **Installer**.
3. Go to **Device Parameters → Edit Parameters → Modbus**.
4. Enable **Modbus** and enable **TCP Server**, keeping TCP port **`502`**.
5. **For active-power curtailment (`sma_pv`):** Under **System and device control → Grid connection point**, set **Operating mode of active power limitation** to **`External`**.
6. Save parameters.

## Setup in FTW

1. Open **Settings → Devices** in FTW and add **SMA** (`sma` or `sma_pv`).
2. Enter the inverter's static LAN IP address and port `502`.
