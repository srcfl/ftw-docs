---
title: Pixii
description: How to connect a Pixii PowerShaper battery system to FTW over Modbus TCP and optional MQTT telemetry.
manufacturer: Pixii
protocols:
  - modbus
  - mqtt
driver_ids:
  - pixii
  - pixii_pv
control_supported: true
der_types:
  - battery
  - meter
  - pv
---

FTW supports **Pixii PowerShaper** systems (including PowerShaper 2.0) locally over **Modbus TCP** for battery and meter control, plus an optional **MQTT** driver for PV and grid-meter telemetry.

## Supported drivers

| Model family | Protocol | Driver ID | DER types | Control |
| --- | --- | --- | --- | --- |
| PowerShaper (PowerShaper 2.0) | Modbus TCP | `pixii` | battery, meter | Yes |
| Pixii PowerShaper (PV + meter) | MQTT | `pixii_pv` | pv, meter | Read-only |

## Setup checklist

1. Place your Pixii PowerShaper and FTW computer on the same local network and assign a static IP (DHCP reservation) to the Pixii unit.
2. Review the [Modbus TCP General Guide](/docs/devices/modbus-tcp/) to make sure no other EMS is competing for the Modbus TCP connection.
3. In FTW, open **Settings → Devices** and add the **Pixii** (`pixii`) driver using your PowerShaper's local IP address.
4. **If you also have external PV CTs connected to Pixii:** Add the read-only `pixii_pv` (MQTT) driver for PV and grid-meter telemetry (`meter_w`). Battery state of charge (SoC) and battery control come from the Modbus `pixii` driver, not `pixii_pv`.

## Need help?

If you have verified installer menu steps for enabling Modbus TCP on your Pixii firmware, please click **Edit page** below to share them with the community.
