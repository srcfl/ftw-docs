---
title: Home Assistant
description: Kör FTW som en app inne i Home Assistant OS på amd64 eller aarch64.
---

Appen **FTW (beta)** kör FTW direkt inne i **Home Assistant OS** (till exempel på Home Assistant Green, amd64 eller aarch64) bakom Home Assistants egen inloggning.

> **Obs:** Home Assistant Container och Core har inte stöd för appar. Installera i stället FTW på en [separat Linux-dator](/docs/sv/getting-started/install/) — du kan fortfarande koppla FTW till Home Assistant via MQTT.

## 1. Lägg till app-repot

1. Gå till **Inställningar → Appar → Installera app** i Home Assistant.
2. Klicka på menyn (**⋮**) uppe till höger → **Git-arkiv** (**Repositories**).
3. Klistra in `https://github.com/srcfl/home-assistant-addons` och välj **Lägg till**.
4. Stäng och ladda om sidan om arkivet inte dyker upp direkt.

## 2. Installera och starta

1. Öppna **FTW (beta)** i butiken (versionen börjar med `0.`) och välj **Installera**.
2. Slå på **Watchdog** (**Starta vid uppstart** är redan påslagen).
3. Klicka på **Starta**.
4. Välj **Öppna webbgränssnitt** och gå igenom första inställningsguiden.

## Uppdateringar

Nya versioner dyker upp automatiskt under **Inställningar → Uppdateringar** i Home Assistant.
