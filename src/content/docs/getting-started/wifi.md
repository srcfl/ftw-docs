---
title: Joining your home Wi-Fi
description: How a new FTW box joins your home Wi-Fi when there is no network cable, using the box's own setup network.
---

An FTW box is a Raspberry Pi with FTW already on its card. Its label shows the box's name, `FTW-<id>`, a claim code and the password of its own setup network.

## With a cable (easiest) {#cable}

Plug the network cable into your router, then plug in the power. The box's own page opens at [http://ftw.local](http://ftw.local) on the same network. You do not need the steps below.

## Without a cable (Wi-Fi) {#setup}

1. Plug in the power. The box's setup network appears after about a minute, longer the first time.
2. On your phone, scan the label's Wi-Fi code with the camera, or join the network `FTW-<id>` with the password on the label.
3. A page opens by itself. If it does not, open [http://10.42.0.1](http://10.42.0.1).
4. Choose your home Wi-Fi in the list. If it is not there, choose **Other network…** and type its name.
5. Type the Wi-Fi password (tick **Show password** to check it) and choose **Join**.
6. Your phone leaves the box's network. Connect it to your home Wi-Fi again, then open [http://ftw.local](http://ftw.local). The page tells you the address.

Then claim the box: scan the label's first QR code and choose your assistant, or set up in the box's own page.

## If it does not work {#troubleshooting}

- **Wrong password or network not found:** within two minutes the box opens `FTW-<id>` again. Join it by hand. The page says why it failed and your password is still filled in. A box on Wi-Fi works best on the 2.4 GHz band, and it cannot join a network that asks for a user name or certificate.
- **`ftw.local` does not open:** wait two more minutes. Some routers and older Android phones do not pass `.local` names. Look for a device named `ftw` in your router's list.
- **The setup network does not appear:** it opens only when the box has no working home network, or while FTW is new. A box with no other way in restarts its Wi-Fi chip after three minutes without a phone, so wait five minutes before you pull the power.
- **You changed your Wi-Fi:** after three minutes without its saved network, the box opens its own network again.
- **Two boxes on one network:** the second answers as `ftw-2.local`.

Full guide: [The FTW box](https://github.com/srcfl/ftw/blob/master/docs/ftw-box.md).
