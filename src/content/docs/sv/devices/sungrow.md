---
title: Sungrow
description: Så kopplar du Sungrow hybrid- (SH-RT, SH-RS, SH-T) och strängväxelriktare (SG-RT, SG-CX) till FTW över Modbus TCP.
manufacturer: Sungrow
protocols:
  - modbus
driver_ids:
  - sungrow
control_supported: true
der_types:
  - battery
  - meter
  - pv
---

FTW stöder Sungrow hybrid- och strängväxelriktare lokalt över **Modbus TCP** med drivrutinen `sungrow`.

## Stödda modellfamiljer

- **SH-RT** (trefas hybrid, testad): SH5.0RT, SH6.0RT, SH8.0RT, SH10RT
- **SH-RS** (enfas hybrid): SH3.0RS, SH3.6RS, SH4.0RS, SH5.0RS, SH6.0RS
- **SH-T** (trefas hybrid högeffekt): SH8.0RT, SH10RT, SH15T, SH20T, SH25T
- **SG-RT** (trefas sträng, endast solceller + mätare — inget batteri): SG5.0RT – SG25RT
- **SG-CX** (trefas kommersiell sträng): SG25CX – SG50CX

## Förutsättningar — direkt Ethernet rekommenderas starkt

- **Alternativ 1 — Direkt Ethernet-port (Rekommenderas):** Dra en nätverkskabel från växelriktarens inbyggda **LAN-port** till routern och sätt en **statisk IP-adress**. Modbus TCP (port `502`) är normalt aktiverat som standard här och ger den stabilitet som krävs för full batteristyrning.
- **Alternativ 2 — WiNet-S-dongel (Begränsad / endast reserv):** WiNet-S är mindre stabil och kan begränsa styrningen. Om du behöver aktivera Modbus TCP på WiNet-S:
  1. Hitta dongelns IP i routern (heter ofta `espressif`) eller via Local Access i iSolarCloud / iSolarFusion (`http://11.11.11.1`).
  2. Öppna dongelns webbgränssnitt och logga in (standard: `admin` / `pw8888`).
  3. Gå till **System → Transfer Configuration → Modbus TCP** och aktivera **Local Port**.

## Installation i FTW

1. Kontrollera att inget annat EMS eller Home Assistant-integration pollar växelriktaren via Modbus samtidigt.
2. Öppna **Inställningar → Enheter** i FTW, lägg till **Sungrow** (`sungrow`) och ange växelriktarens LAN-IP och port `502`.

## Felsökning

- **SG-RT / SG-CX strängväxelriktare visar offline eller misslyckade läsningar:** Kontrollera att du har drivrutinen `sungrow` **v1.5.3 eller nyare** — äldre versioner pollade hybridbatteriregister som rena strängväxelriktare inte svarar på.
- **Hybrid BMS-gränser:** Från v1.7.0+ rapporterar drivrutinen BMS:ens maxström för laddning/urladdning som tillgänglig effekt.
