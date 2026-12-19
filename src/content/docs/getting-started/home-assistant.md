---
title: Home Assistant
description: Run FTW as an app inside Home Assistant OS on amd64 or aarch64.
---

The **FTW (beta)** app runs FTW directly inside **Home Assistant OS** (for example on Home Assistant Green, amd64 or aarch64) behind Home Assistant's own login.

> **Note:** Home Assistant Container and Core do not support apps. Install FTW on a [separate Linux computer](/docs/getting-started/install/) instead — you can still publish FTW values to Home Assistant over MQTT.

## 1. Add the FTW app repository

1. In Home Assistant, go to **Settings → Apps → Install app**.
2. Open the menu (**⋮**) in the top right → **Repositories**.
3. Paste `https://github.com/srcfl/home-assistant-addons` and click **Add**.
4. Close and reload the page if the repository does not appear immediately.

## 2. Install and start

1. Open **FTW (beta)** in the store (version starts with `0.`) and click **Install**.
2. Turn on **Watchdog** (**Start on boot** is enabled by default).
3. Click **Start**.
4. Click **Open Web UI** and complete the first-time setup wizard.

## Updates

Each new FTW release appears under **Settings → Updates** in Home Assistant.
