---
title: Pairing the FTW App
description: How to connect the FTW iOS, Android, or web app to your FTW box, whether it runs on its own hardware or as a Home Assistant add-on or Docker container.
---

Get the **FTW Energy** app for iOS or Android, or use the web app at [app.ftw.energy](https://app.ftw.energy).

There are two different ways in, and they use different buttons:

| Your FTW runs… | How you pair | Do **not** use |
|---|---|---|
| In **Home Assistant** (add-on), **Docker**, or on another computer | The **QR code / pairing code** from FTW's own page | **Discover FTW box** |
| On a new **FTW box** hardware unit, next to your phone | **Discover FTW box** (Bluetooth) | — |

:::caution[Home Assistant or Docker: don't tap "Discover FTW box"]
**Discover FTW box** (Swedish: **Hitta FTW-box**) looks over **Bluetooth** for a new FTW box hardware unit right next to the phone. It will never find FTW running in Home Assistant, Docker, or on a computer. If that is your setup, use the QR code as below.
:::

## Home Assistant or Docker (QR code) {#home-assistant-qr}

1. Open FTW's page: in Home Assistant, open the **FTW** add-on panel; for Docker, open the box dashboard in a browser.
2. Go to **Settings → FTW app** and show the pairing QR code.
3. Pair the phone in one of these ways:
   - **iPhone:** scan the QR with the normal **Camera** app. It opens the FTW app with the box ready; tap **Connect this box** (Swedish: **Anslut den här boxen**) and confirm with Face ID / passkey.
   - **Android:** in the FTW app, tap **Scan the pairing QR** (**Skanna QR-koden**). If the camera can't be used, tap **Choose a picture of the QR** (**Välj en bild på QR-koden**) with a screenshot, or **Enter pairing code** (**Ange parkod**) and type the code.
   - **Web app** ([app.ftw.energy](https://app.ftw.energy)): **Scan the pairing QR**, **Choose a picture of the QR**, **Paste** the pairing link, or **Enter pairing code**.
4. If the app already shows a home (or the demo), you pair another one from **Settings → Homes → Pair a home** (Swedish: **Inställningar → Hem → Parkoppla ett hem**).

Inside Home Assistant, only the QR code and the pairing link are offered. Both go through FTW Cloud, because Home Assistant keeps the box's direct port closed, so FTW Cloud must be on.

## Local FTW box (Bluetooth) {#local-box}

1. Plug in the box and keep the phone next to it with Bluetooth on.
2. In the FTW app, tap **Discover FTW box** (**Hitta FTW-box**).
3. When **FTW box found** (**FTW-box hittad**) appears, tap **Connect this box** (**Anslut den här boxen**), give it Wi-Fi (or **Use a cable**), and secure it with a passkey.

If the search ends without finding anything, you're back at the start screen. Check that Bluetooth is on and that you're close to the box.

## The camera opened the app but nothing happened {#camera-opened-app}

- Update the FTW app to the latest version and scan again.
- Check that the QR is new: a short pairing code works once, for **5 minutes**. Show a new QR on FTW's page and scan again.
- Close the FTW app completely, then scan with the Camera app again. Wait for the **Connect this box** button.
- On Android or the web app, scan from **inside** the app instead (**Scan the pairing QR**), or use **Enter pairing code**.
- For Home Assistant, make sure **FTW Cloud** is turned on, because the link goes through it.

## After you claim a box {#after-claim}

On a new FTW box you scan the label's first QR code, choose your assistant and press **Allow** once. The claim page shows your assistant's privacy note and plugin terms, not FTW Cloud's terms.

Afterwards the box page, under **Settings → Access**, reads: "FTW Cloud carries encrypted connections to this box and keeps no copy of your home's data. To use the FTW app away from home, accept FTW Cloud's terms." This does not mean the box forgot your claim. Your assistant works without it. Choose **Accept FTW Cloud's terms** only if you want the app away from home: Sourceful then keeps a readable copy of your energy data, and the terms include project statistics. A box that accepted older terms asks you to accept the current ones instead.

## Good to know {#good-to-know}

- **FTW Cloud:** The app reaches your box through FTW Cloud, which keeps a readable copy of your energy data while enabled. Your box continues to run locally without Cloud, and you can turn FTW Cloud off at any time under **Settings → FTW app → Turn FTW Cloud off**.
- **Short code expiry:** A short pairing code works once for **5 minutes**. Five wrong attempts cancel it, and creating a new code cancels the previous one.
- **App link disabled:** If the page shows **Let the FTW app connect to this box**, enable it and click **Save and restart FTW** (energy control pauses briefly during restart).

See also: [Troubleshooting → QR code opens the app but nothing happens](/docs/troubleshooting/#pairing-qr-nothing-happens).
