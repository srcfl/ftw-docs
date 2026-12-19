---
title: Easee
description: How to connect Easee Home and Easee Charge EV chargers to FTW via Easee Cloud.
manufacturer: Easee
protocols:
  - http
driver_ids:
  - easee_cloud
control_supported: true
der_types:
  - ev
---

FTW connects to **Easee Home** and **Easee Charge** EV chargers via the **Easee Cloud REST API** (`easee_cloud`). No local protocol or Modbus configuration is needed.

## Supported models

- **Easee Home**
- **Easee Charge**

Both telemetry and active EV charging control are supported.

## Setup steps

1. Make sure your Easee charger is online in the Easee app.
2. In FTW, open **Settings → Devices** and add the **Easee Cloud** (`easee_cloud`) driver.
3. Enter your Easee account credentials and select your charger.
4. Save and verify that charging status and control appear on the dashboard.
