---
title: Zaptec
description: How to connect Zaptec Go, Go 2, and Pro EV chargers to FTW via Zaptec Cloud.
manufacturer: Zaptec
protocols:
  - http
driver_ids:
  - zaptec_cloud
control_supported: true
der_types:
  - ev
---

FTW connects to **Zaptec Go**, **Zaptec Go 2**, and **Zaptec Pro** chargers through the **Zaptec Cloud REST API** (`zaptec_cloud`). No local protocol or Modbus setup is needed.

> **Note:** Control in `zaptec_cloud` was implemented from Zaptec's API documentation and is marked as not yet confirmed on hardware in `srcfl/device-drivers`. Keep the Zaptec app handy when first enabling control.

## Setup steps

1. Make sure your Zaptec charger is online in your Zaptec account.
2. In FTW, open **Settings → Devices** and add the **Zaptec Cloud** (`zaptec_cloud`) driver.
3. Enter your Zaptec account **email** and **password**.
4. If you have more than one charger on the account, optionally enter the **charger serial number** to select a specific unit.
5. Save and verify telemetry appears on the FTW dashboard.
