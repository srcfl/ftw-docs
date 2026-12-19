---
title: Deye
description: Så ställer du in Modbus på Deye hybrid- och strängväxelriktare och kopplar dem till FTW.
manufacturer: Deye
protocols:
  - modbus
driver_ids:
  - deye
  - deye_micro
control_supported: true
der_types:
  - battery
  - meter
  - pv
---

FTW stöder **Deye** enfas- och trefas-hybridväxelriktare (LV och HV) samt strängväxelriktare med Modbus-drivrutinen `deye` (full batteristyrning), samt den läsande drivrutinen `deye_micro` för mikroväxelriktare.

## Stödda modeller

- **SUN enfas hybrid (LV):** `SUN-5/6/8K-SG01LP1-EU`
- **SUN trefas hybrid (LV & HV):** `SUN-5/6/8/10/12K-SG04LP3-EU`, `SUN-5–25K-SG01HP3-EU-AM2`
- **SUN strängväxelriktare:** `SUN-8/10/12K-G` (endast PV + mätare)
- **Deye mikroväxelriktare:** `deye_micro` (endast läsning)

## Inställningar på växelriktaren (krävs för Modbus)

På Deye-växelriktarens display:

1. Gå till **Settings → Advanced Function → Paral. Set3**.
2. Sätt **Modbus SN** till **`01`**.

## RS-485-portar (vid RS-485-till-TCP-gateway eller Sourceful Zap)

Anslut till rätt Modbus RS-485 RJ45-port — använd **aldrig** portarna BMS, Parallel, CAN eller DRM:

- `SG04LP3-EU` → **Meter-485**
- `SG01LP1-EU` → **Modbus RS-485**
- `SG01HP3-EU` → **RS485**

## Installation i FTW

1. Ge din Deye-logger eller RS-485-till-Modbus TCP-gateway en **statisk IP-adress** i routern.
2. Öppna **Inställningar → Enheter** i FTW, lägg till **Deye** (`deye`) och ange IP-adress, TCP-port (normalt `502` via TCP-gateway eller `8899` via Solarman-logger) och Unit ID `1`.
