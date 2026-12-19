---
title: Overview & Install
description: How to install FTW on Home Assistant OS, Raspberry Pi, or any 64-bit Linux computer.
---

FTW runs locally on your home network and optimizes solar inverters, batteries, EV chargers, heat pumps, and meters. Only **one** FTW instance may control a home at a time.

## What you need

- A computer that stays on: **Home Assistant OS** (for example Home Assistant Green) or any **64-bit Linux computer** running systemd (Raspberry Pi 3 or newer with Raspberry Pi OS Lite 64-bit, mini PC, or old laptop).
- **Memory & disk:** On Linux, plan for at least 1 GB RAM (FTW's service uses at most 512 MB) and ~250 MB free disk to start (history grows to ~2 GB over 3 months for a typical home).
- **Same home network** as your inverter, battery, meter, and charger.
- **Supported equipment:** Check the [Supported Devices Catalog](/docs/devices/catalog/). Chargers speaking OCPP need no separate driver.
- Keep your equipment's own app at hand so you can always take back manual control if needed.

## Option 1: Home Assistant OS

See the dedicated [Home Assistant guide](/docs/getting-started/home-assistant/) to install the **FTW (beta)** app inside Home Assistant OS. (Home Assistant Container and Core do not support apps; use Option 2 instead.)

## Option 2: Linux computer or Raspberry Pi

Port `8080` must be free. Log in over SSH or at the keyboard and run:

```bash
curl -fsSL https://ftw.energy/install.sh | bash -s -- --fresh-host
```

The installer fetches the newest release, verifies the download, creates an `ftw` user, and starts the `ftw` service.

- **Set up with your assistant:** Press Enter to get a claim code you can give to Claude or ChatGPT to configure FTW.
- **Set up in the browser instead:** Answer `n` or pass `--no-assistant`.

When done, open one of the printed addresses on the same network (for example `http://ftw.local:8080/setup` or `http://<box-ip>:8080/setup`).

## First-time setup wizard

1. Choose **Get started**.
2. Enter your **home details**: country, electricity price zone, and main fuse rating (e.g. 16, 20, or 25 A).
3. Add **your devices** (FTW scans the local network, or you can add them manually).
4. Set a **house password** if prompted (Home Assistant uses its own login and skips this step).
5. Give the FTW computer a **static IP / DHCP reservation** in your router so your devices and app always find it.

## Next steps

- [Pairing the FTW App](/docs/getting-started/pairing/)
- [Updating FTW](/docs/getting-started/updating/)
- [Supported Devices Catalog](/docs/devices/catalog/)
