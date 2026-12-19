---
title: SolarEdge
description: Så kopplar du SolarEdge-växelriktare (SE, Home, HD-Wave, StorEdge och äldre K-serie) till FTW över Modbus TCP.
manufacturer: SolarEdge
protocols:
  - modbus
driver_ids:
  - solaredge
  - solaredge_pv
  - solaredge_legacy
control_supported: true
der_types:
  - pv
  - meter
---

FTW kopplar lokalt till SolarEdge-växelriktare över **Modbus TCP** (SunSpec).

## Stödda drivrutiner

| Modellfamilj | Drivrutin | Enhetstyper | Styrning | Anteckningar |
| --- | --- | --- | --- | --- |
| SE-serien (enfas & trefas), SolarEdge Home, StorEdge | `solaredge` | mätare, solceller | Ja | Standard SolarEdge Modbus TCP, normalt **port `1502`** |
| SolarEdge HD-Wave / StorEdge (endast PV) | `solaredge_pv` | solceller | Ja | SunSpec Modbus TCP med effektbegränsning (curtailment) |
| SolarEdge äldre K-serie med display (SE7K / SE10K / SE17K / SE25K) | `solaredge_legacy` | solceller | Ja | Äldre firmware K-serie över Modbus TCP med effektbegränsning |

## Checklista för installation

1. **Aktivera Modbus TCP** i din SolarEdge-växelriktare (via SolarEdge SetApp eller växelriktarens lokala konfigurationsgränssnitt).
2. **Kontrollera TCP-porten:** SolarEdge använder ofta **port `1502`** i stället för `502`. Kontrollera vilken port som är inställd på din enhet.
3. **Ge växelriktaren en statisk IP-adress** i routern och se till att ingen annan Modbus TCP-klient (t.ex. Home Assistant) pollar samtidigt — SolarEdge tillåter normalt bara en aktiv Modbus TCP-klient åt gången.
4. Öppna **Inställningar → Enheter** i FTW, välj rätt SolarEdge-drivrutin och ange IP-adress och port.

Se även [Modbus TCP — allmän guide](/docs/sv/devices/modbus-tcp/).
