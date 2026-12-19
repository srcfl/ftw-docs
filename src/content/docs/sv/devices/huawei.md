---
title: Huawei
description: Så aktiverar du Modbus TCP på Huawei SUN2000 (SDongle) och LUNA2000-batterier för FTW.
manufacturer: Huawei
protocols:
  - modbus
driver_ids:
  - huawei
control_supported: false
der_types:
  - battery
  - meter
  - pv
---

FTW läser **Huawei SUN2000**-växelriktare och **LUNA2000**-batterier lokalt över **Modbus TCP** med drivrutinen `huawei`.

> **Stödstatus:** För närvarande **endast läsning** (`control: false`) i `srcfl/device-drivers`. Modbus TCP (via SDongle) och RS-485/Modbus RTU utesluter varandra — SDongle krävs för Modbus TCP.

## Förutsättningar

- Huawei **SDongle** ansluten till ditt hemnätverk med **statisk IP-adress** i routern.
- **SUN2000-appen** (eller FusionSolar) med **Installatörsbehörighet**.

## Aktivera Modbus TCP på SDongle

1. Öppna **SUN2000-appen**, välj **Connect → WLAN** och anslut till växelriktarens Wi-Fi (första lösenordet är oftast `Changeme` — byt efter första inloggning).
2. Logga in som **Installatör** (standardlösenord är ofta `00000a`).
3. Navigera till **Settings → Communication Configuration → Dongle Parameter Settings → Modbus-TCP**.
4. Välj åtkomstläge:
   - **`Unrestricted`:** Tillåter valfri LAN-enhet (en åt gången — enklast för FTW).
   - **`Restricted`:** Kräver att du anger FTW-boxens statiska IP-adress som betrodd klient.
5. Spara. Huawei SDongle lyssnar normalt på TCP-port **`502`** eller **`6607`**.

## Installation i FTW

1. Öppna **Inställningar → Enheter** i FTW och lägg till **Huawei** (`huawei`).
2. Ange SDonglens statiska IP-adress, port (`502` eller `6607`) och Unit ID (oftast `1`).

## Noteringar & felsökning

- **En klient åt gången:** Huawei SDongle stöder bara **en** aktiv Modbus TCP-klient samtidigt. Se till att Home Assistant eller annat EMS inte pollar samtidigt.
- **LUNA2000-batteri:** Batteritemperatur, effekt och SoC läses från energilagerenhet 1 så snart enhet 1 rapporterar en märkeffekt över `0`.
