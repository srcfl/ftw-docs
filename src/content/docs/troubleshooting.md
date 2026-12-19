---
title: Troubleshooting & FAQ
description: Common FTW issues and fixes — Modbus TCP errors, stale sockets, single-client limits, IP changes, myUplink OAuth, and EV charging.
---

Quick solutions to the most common setup and day-to-day issues in FTW.

## Modbus connection refused

**Symptom:** FTW logs `connection refused` when trying to reach your inverter or battery.

**What to check:**
1. Confirm **Modbus TCP** is actually enabled in the inverter's app, web UI, or display (many inverters ship with Modbus TCP turned off).
2. Double-check the **TCP port** — standard is `502`, but SolarEdge commonly uses `1502`, Huawei uses `502` or `6607`, and Deye/Solarman loggers use `8899`.
3. Test from another computer on the same LAN with `nc -zv <ip> <port>` or QModMaster.

## Stale Modbus socket

**Symptom:** After a hard reboot of your FTW box, a firmware update, or overnight, TCP connects (or rapidly reconnects) but the inverter returns no Modbus answers, and restarting the FTW driver only helps briefly.

**Why it happens:** Many Wi-Fi/LAN dongles (such as GoodWe, SolarEdge, or Sungrow dongles) only allow a single TCP socket and fail to clean up a half-open "ghost" socket after an abrupt disconnect.

**Fix:**
1. Power-cycle or unplug/replug the inverter's Wi-Fi/LAN dongle (wait ~30 seconds) so it clears its TCP socket table.
2. Prefer a **wired Ethernet** connection over a Wi-Fi dongle whenever the inverter has a built-in LAN port.
3. Make sure no second client is competing for the port.

## Multiple Modbus masters

**Symptom:** Readings drop out intermittently, values freeze, or one system disconnects whenever another starts.

**Fix:** Most residential inverters only accept **one** Modbus TCP client at a time. Disable Modbus polling in Home Assistant, Node-RED, or any other EMS/second FTW box pointing at the same inverter. If you want FTW's values in Home Assistant, use FTW's MQTT integration instead of polling the inverter twice.

## IP address changed

**Symptom:** A device that worked yesterday suddenly shows `timeout` or `unreachable` after a router reboot or power outage.

**Fix:** Check your router's DHCP client list for the device's new IP address, update the IP in FTW under **Settings → Devices**, and create a **DHCP reservation (static IP)** in your router for both the FTW box and every local energy device.

## Device not responding

**Symptom:** FTW reports a timeout when polling a local device.

**What to check:**
1. Verify your FTW computer and the device are on the **same subnet/VLAN** (guest or isolated IoT Wi-Fi networks often block LAN-to-LAN traffic).
2. Check Unit ID (most devices use `1`, some use `0` or `255`).
3. Confirm the inverter is awake (some pure PV string inverters power down their communication module at night when solar production is zero).

## myUplink invalid grant

**Symptom:** Logs show `MyUplink: token refresh failed: HTTP 400: {"error":"invalid_grant"}`.

**Fix:** Your OAuth refresh token has expired or been revoked. Open **Settings → Devices → MyUplink** in FTW and click **Connect to MyUplink** again to authorize a fresh token (complete the redirect within 15 minutes).

## Battery charging EV

**Symptom:** Your home battery discharges while your EV is charging even though you disabled charging the car from the battery.

**What to check:** FTW avoids discharging the home battery into an EV only when it knows the EV charger's live load (and `battery_covers_ev` is off). Make sure your EV charger is added in FTW and reporting live charging power accurately, and check that no competing external controller is overriding the battery.

## FTW says it cannot save readings (failing memory card) {#failing-card}

**Symptom:** The box's page shows a banner: "FTW cannot save new readings. The memory card may be failing." The bell shows a notice about the box's disk, and your assistant's health check reports a storage problem. Today's totals may show the last values with a time ("Up to 13:35").

**What it means:** The card on a Raspberry Pi has worn out or refuses writes. Control keeps running, and FTW keeps the newest readings in memory to save once the card works again. It is not a reason to unplug anything.

**What to do:**
1. Make a backup to **another disk** (a USB disk or your computer) from the backup card in the box's page. Keep older backups too: a backup made now may already hold damaged data.
2. Put a fresh system on a **new card** and restore the backup there. Do not clone the old card, because a clone takes the damage along.

Details: [Full backup and safe restore](https://github.com/srcfl/ftw/blob/master/docs/backup-and-restore.md#when-ftw-reports-damage-on-the-disk).
## EV charger that cannot switch between 1 and 3 phases {#charger-phases}

**Symptom:** FTW will not start Charge now below 6 A, or charges a three-phase car at the same power on all three phases when you expected one.

**What FTW does:** For an OCPP charger FTW asks whether it can switch from three phases to one (`ConnectorSwitch3to1PhaseSupported`). If the charger answers no, leaves it out or never answers, FTW treats it as **not able to switch**. It then runs the charger on the phases it is wired on, three or one, and orders, plans and counts those phases. A current limit is per phase, so asking such a charger for "6 A on one phase" would give a three-phase car 6 A on all three, about 4.1 kW, which is more than FTW planned for your fuse.

**What to expect:**
- Charge now, solar charging and the plan use the charger's wired phases. FTW never raises a request above what you asked for.
- A Charge now below 6 A on three phases does not run, because three phases need at least 6 A each. Choose a higher current, or wait for more solar surplus.
- Chargers that do switch phases, and chargers set up with a Lua driver, are not affected.

More: [OCPP, "One phase or three"](https://github.com/srcfl/ftw/blob/master/docs/ocpp.md#one-phase-or-three).

## QR code opens the app but nothing happens {#pairing-qr-nothing-happens}

Typical for FTW in **Home Assistant** or **Docker**.

- Don't use **Discover FTW box** (Swedish: **Hitta FTW-box**). It only looks for new FTW box hardware over Bluetooth.
- **iPhone:** scan the QR with the Camera app and tap **Connect this box** when the app opens. If nothing appears, update the app, show a **new** QR (codes last 5 minutes), close the app completely and scan again.
- **Android / web app:** scan from inside the app with **Scan the pairing QR**, or use **Enter pairing code**.
- Already have a home or the demo open? Use **Settings → Homes → Pair a home**.
- Make sure **FTW Cloud** is on, because Home Assistant pairing goes through it.

Full guide: [Pairing the FTW App](/docs/getting-started/pairing/#home-assistant-qr).
