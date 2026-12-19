---
title: Översikt & installation
description: Så installerar du FTW på Home Assistant OS, Raspberry Pi eller en 64-bitars Linux-dator.
---

FTW kör lokalt på ditt hemnätverk och styr solceller, batterier, laddboxar, värmepumpar och elmätare. Bara **en** FTW-instans får styra ett hem åt gången.

## Det här behöver du

- En dator som står på dygnet runt: **Home Assistant OS** (till exempel Home Assistant Green) eller en **64-bitars Linux-dator** med systemd (Raspberry Pi 3 eller nyare med Raspberry Pi OS Lite 64-bit, mini-PC eller gammal laptop).
- **Minne & disk:** På Linux rekommenderas minst 1 GB RAM (FTW-tjänsten använder högst 512 MB) och ca 250 MB ledig disk vid start (historiken växer till ca 2 GB under tre månader för ett normalt hem).
- **Samma hemnätverk** som din växelriktare, ditt batteri, din elmätare och din laddbox.
- **Stödd utrustning:** Kontrollera [Stödda enheter (katalog)](/docs/sv/devices/catalog/). Laddboxar som talar OCPP behöver ingen separat drivrutin.
- Ha utrustningens egen app till hands så att du alltid kan ta tillbaka manuell styrning.

## Alternativ 1: Home Assistant OS

Se den egna guiden [Home Assistant](/docs/sv/getting-started/home-assistant/) för att installera appen **FTW (beta)** inne i Home Assistant OS. (Home Assistant Container och Core har inte appar — använd Alternativ 2 i stället.)

## Alternativ 2: Linux-dator eller Raspberry Pi

Port `8080` behöver vara ledig. Logga in via SSH eller direkt på datorn och kör:

```bash
curl -fsSL https://ftw.energy/install.sh | bash -s -- --fresh-host
```

Installationsskriptet hämtar den senaste versionen, verifierar filen, skapar användaren `ftw` och startar tjänsten `ftw`.

- **Konfigurera med din AI-assistent:** Tryck Enter för att få en kod som du kan ge till Claude eller ChatGPT.
- **Konfigurera i webbläsaren:** Svara `n` eller lägg till `--no-assistant`.

Öppna sedan en av adresserna som skrivs ut (till exempel `http://ftw.local:8080/setup` eller `http://<boxens-ip>:8080/setup`) i en webbläsare på samma nätverk.

## Första inställningsguiden

1. Välj **Kom igång** (**Get started**).
2. Fyll i **ditt hem**: land, elprisområde och huvudsäkring (t.ex. 16, 20 eller 25 A).
3. Lägg till **dina enheter** (FTW söker på nätverket eller så lägger du till dem manuellt).
4. Sätt ett **huslösenord** om guiden frågar (i Home Assistant används HA:s egen inloggning).
5. Ge FTW-datorn en **statisk IP-adress / DHCP-reservation** i routern så att enheter och app alltid hittar den.

## Nästa steg

- [Parkoppla FTW-appen](/docs/sv/getting-started/pairing/)
- [Uppdatera FTW](/docs/sv/getting-started/updating/)
- [Stödda enheter (katalog)](/docs/sv/devices/catalog/)
