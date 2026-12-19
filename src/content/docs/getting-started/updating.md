---
title: Updating FTW
description: How to keep your native Linux or Home Assistant FTW installation up to date.
---

## Native Linux / Raspberry Pi

If you are already running the current `0.x` series (from `v0.131.0-beta.1` onwards):

- **In the web UI:** Open **More → Version → Update FTW**.
- **From the terminal:** Run:
  ```bash
  ftw update
  ```

Do **not** re-run the fresh-host installer on an already installed `0.x` box; use `ftw update` instead.

## Going back to the earlier version {#go-back}

If a new version does not suit your home, you can return to the one you ran before. FTW keeps that earlier release on the box.

- **In the web UI:** Open **More → Version** and choose **Go back to v…**. The button shows only when the box has an earlier release to return to. FTW restarts, the dialog follows the progress, and your settings and history stay.
- **From the terminal:** Run `ftw rollback`.
- **With your assistant:** Ask it to go back. It uses `ftw_update` with `go_back`, which does the same as the button.

Going back works when the earlier release reads the same stored data. A full backup is still what recovers older data.

## Skipping a version {#skip}

After you go back, the dialog says "You went back from v… on …" and offers **Skip v…**. Skipping stops FTW from offering the release you left. A newer release is offered again as usual, and **Check again** shows the skipped one again.

Nothing updates by itself, so you choose when to update.

## Home Assistant OS

Home Assistant offers new FTW releases automatically under **Settings → Updates**. You choose when to install each update.

## Migrating from legacy FTW 2.x or 3.x

FTW 2.x and 3.x no longer receive updates — all active development is on the new `0.x` series.

- Do **not** install 3.x beta or upgrade an old installation to 3.x as an intermediate step.
- On a Raspberry Pi, the safest path is to use a **second microSD card** for a fresh install so your old card and data remain intact.
- Do not manually copy old database files into a new `0.x` installation.
