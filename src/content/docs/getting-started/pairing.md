---
title: Pairing the FTW App
description: How to connect the FTW iOS, Android, or web app to your local FTW box.
---

Get the **FTW Energy** app for iOS or Android, or use the web app at [app.ftw.energy](https://app.ftw.energy).

## How pairing works

1. On your home Wi-Fi, open your FTW box dashboard in a browser.
2. Go to **Settings → FTW app**.
3. Choose one of the connection methods:
   - **Open in FTW on this phone:** Tap **Show pairing code → Open in FTW on this phone** (or copy and paste the pairing link under **Enter pairing code** in the app).
   - **Use a pairing code:** In the FTW app, choose **Enter pairing code**, enter the 8-character code and the box address shown beside it (or use **Copy pairing code and address**).
   - **QR code:** Scan the QR code or take a screenshot and choose **Choose a picture of the QR** in the app.

## Good to know

- **FTW Cloud:** The app reaches your box through FTW Cloud, which keeps a readable copy of your energy data while enabled. Your box continues to run locally without Cloud, and you can turn FTW Cloud off at any time under **Settings → FTW app → Turn FTW Cloud off**.
- **Home Assistant app:** Inside Home Assistant, only the QR code and pairing link are offered (both go through FTW Cloud, because Home Assistant keeps the box's direct port closed).
- **Short code expiry:** A short pairing code works once for **5 minutes**. Five wrong attempts cancel it, and creating a new code cancels the previous one.
- **App link disabled:** If the page shows **Let the FTW app connect to this box**, enable it and click **Save and restart FTW** (energy control pauses briefly during restart).
