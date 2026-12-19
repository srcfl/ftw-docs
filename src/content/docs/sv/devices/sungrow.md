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

## Checklista för installation

1. Anslut växelriktarens Ethernet-uttag (rekommenderas) eller WiNet-S-dongel till ditt hemnätverk och ge den en statisk IP-adress i routern.
2. Kontrollera att inget annat EMS eller Home Assistant-integration pollar växelriktaren via Modbus samtidigt.
3. Öppna **Inställningar → Enheter** i FTW och lägg till drivrutinen **Sungrow** (`sungrow`) med växelriktarens IP-adress.

## Modellnoteringar

- **Strängväxelriktare (SG-RT / SG-CX):** Drivrutinen (från v1.5.3+) hoppar automatiskt över hybridbatteriregistren och avvisar batteristyrning på rena strängväxelriktare.
- **Hybridväxelriktare (SH-RT / SH-RS / SH-T):** Testade med batteristyrning; nyare versioner (1.7.0+) rapporterar även BMS:ens maxgränser för laddning/urladdning som tillgänglig effekt.

Se även [Modbus TCP — allmän guide](/docs/sv/devices/modbus-tcp/).
