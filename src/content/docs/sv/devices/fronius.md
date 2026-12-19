---
title: Fronius
description: Så aktiverar du Modbus TCP på Fronius med Datalogger eller GEN24 (eller Solar API) och kopplar till FTW.
manufacturer: Fronius
protocols:
  - modbus
  - http
driver_ids:
  - fronius
  - fronius_api
  - fronius_smart_meter
control_supported: false
der_types:
  - pv
  - battery
  - meter
---

FTW kopplar till **Fronius**-växelriktare (Primo, Symo, GEN24, Tauro, Verto) och Smart Meter TS lokalt över **Modbus TCP** (`fronius`, `fronius_smart_meter`) eller **HTTP Solar API** (`fronius_api`). Samtliga Fronius-drivrutiner är för närvarande **endast läsning** (`control: false`).

## Förutsättningar

- Växelriktaren på samma lokala nätverk med **statisk IP-adress**.
- **Standard Fronius med Datalogger:** Administratörsinloggning i webbgränssnittet.
- **Fronius GEN24:** Teknikerkonto (eller kundkonto med supportåtkomst).

## Aktivera Modbus TCP — Standard Fronius (Datalogger)

1. Öppna växelriktarens lokala webbgränssnitt (via dess LAN-IP, eller via växelriktarens Wi-Fi `240.xxxxx` / `239` med standardlösenord `12345678` på `http://192.168.250.181`).
2. Logga in med **Admin**-uppgifter och öppna **Modbus**-inställningarna.
3. Ställ in:
   - **Data export via Modbus:** `tcp` (port `502`)
   - **SunSpec Model Type:** `float`
4. Spara inställningarna. (I **DNO Editor** kan du även sätta **Controlling via Modbus** till prioritet `1`.)

## Aktivera Modbus TCP — Fronius GEN24

1. Öppna GEN24:s lokala webbgränssnitt (LAN-IP eller Wi-Fi-lösenord `12345678` på `http://192.168.250.181`).
2. Logga in med **Teknikerkonto** (vid behov aktiveras **Remote Access** / **Support User** under **System → Support**).
3. Gå till **Communication → Modbus** och aktivera **Modbus TCP** (port `502`).

## Installation i FTW

1. Öppna **Inställningar → Enheter** i FTW.
2. Lägg till **Fronius** (`fronius`) med växelriktarens IP-adress och port `502`, eller välj **Fronius Solar API** (`fronius_api`) för ren HTTP-avläsning utan Modbus.
