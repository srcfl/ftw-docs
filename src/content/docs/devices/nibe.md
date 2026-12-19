---
title: NIBE (Local & myUplink)
description: Connect NIBE S-series heat pumps locally via REST API or older/cloud models via myUplink OAuth.
manufacturer: NIBE
protocols:
  - http
driver_ids:
  - nibe_local
  - myuplink
control_supported: true
der_types:
  - heatpump
---

FTW supports NIBE heat pumps through two drivers depending on your model:

| Driver | Models | Protocol | Control |
| --- | --- | --- | --- |
| `nibe_local` | NIBE S-series (e.g. S735, S1255, S1155, S320) | Local HTTPS REST API (LAN) | Opt-in Solar PV surplus feed |
| `myuplink` | NIBE F1145, F730, F750, S1255 (and other myUplink pumps) | myUplink Cloud REST API v2 (OAuth) | Read-only |

## Option 1: NIBE S-series Local REST API (`nibe_local`)

Prefer `nibe_local` whenever you have an S-series heat pump: no cloud account, no OAuth, and no internet dependency.

- Connects over your LAN via **HTTPS + Basic Auth** with the pump's self-signed certificate pinned via `tls_pin_sha256`.
- Emits compressor/used power, lifetime energy meters, and the heat pump's register map.
- **Read-only by default.** An opt-in write path can feed the pump's native **Solar PV surplus** input:
  - On the heat pump, the write permission is controlled by the installer's Local REST API read-only / read-write setting (**installer menu 7.5.15**) — *not* "aid mode".
  - In FTW under **Settings → Devices**, when using a driver build that declares the write path, enable the **Solar PV surplus feed** panel and set a maximum surplus ceiling above `0`.

## Option 2: myUplink Cloud OAuth (`myuplink`)

Read-only telemetry (compressor power, hot-water, indoor and outdoor temperatures) for F-series and S-series pumps connected to myUplink:

1. Open [dev.myuplink.com](https://dev.myuplink.com) and create an application.
2. In FTW, add the **MyUplink** driver under **Settings → Devices**.
3. Copy the **callback URL** shown by FTW into the myUplink developer portal **exactly**.
4. Copy your **Client Identifier** and **Client Secret** from the portal into FTW and save.
5. Click **Connect to MyUplink**, sign in, and grant access.
   - Note: myUplink may require `WRITESYSTEM READSYSTEM offline_access` on the consent screen even though FTW only reads data.
   - If the browser cannot reach the callback directly, copy the full redirected URL containing `code` and `state`, paste it into the fallback field in Settings, and click **Complete connection** within **15 minutes**.
