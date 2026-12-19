---
title: SolarEdge
description: Så aktiverar du Modbus TCP på SolarEdge-växelriktare (SE, Home, HD-Wave, StorEdge och äldre K-serie) och kopplar till FTW.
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
| SE-serien (enfas & trefas), SolarEdge Home, StorEdge | `solaredge` | mätare, solceller | Ja | Standard SolarEdge Modbus TCP, oftast **port `1502`** (eller `502`) |
| SolarEdge HD-Wave / StorEdge (endast PV) | `solaredge_pv` | solceller | Ja | SunSpec Modbus TCP med effektbegränsning (curtailment) |
| SolarEdge äldre K-serie med display (SE7K / SE10K / SE17K / SE25K) | `solaredge_legacy` | solceller | Ja | Äldre firmware K-serie över Modbus TCP med effektbegränsning |

## Förutsättningar

- Växelriktaren ansluten till ditt hemnätverk (Ethernet rekommenderas före Wi-Fi) med **statisk IP-adress**.
- Fysisk åtkomst till växelriktaren (eller installatörsåtkomst i SolarEdge SetApp) för att slå på Modbus TCP.

## Aktivera Modbus TCP på växelriktaren

1. Leta upp on/off-reglaget med röd hatt på växelriktaren (oftast nere till vänster).
2. För spaken åt vänster till **`(P)`** i **1 sekund** och släpp.
3. Skanna **QR-koden** på höger sida av växelriktaren med telefonen för att ansluta till växelriktarens Wi-Fi (välj *"Använd nätverket ändå"* om telefonen varnar för att internet saknas).
4. Öppna webbläsaren och gå till **`http://172.16.0.1/`** (eller använd SetApp).
5. Gå till **Communication Settings** och aktivera **Modbus TCP**.
6. **Skriv ner portnumret** som visas — oftast **`1502`** eller **`502`**.

## Installation i FTW

1. Öppna **Inställningar → Enheter** i FTW och välj rätt SolarEdge-drivrutin (`solaredge`, `solaredge_pv`, eller `solaredge_legacy` för äldre K-serie med display).
2. Ange växelriktarens lokala IP-adress, TCP-port (`1502` eller `502`) och Unit ID (oftast `1`).

## Felsökning

- **En klient åt gången:** SolarEdge tillåter normalt bara **en** aktiv Modbus TCP-klient åt gången. Stäng av Home Assistant eller andra EMS som pollar samma växelriktare (se [Flera Modbus-klienter](/docs/sv/troubleshooting/#multiple-modbus-masters)).
- **TCP svarar men ingen SunSpec-data:** Kontrollera **Unit ID** (prova `1`) och verifiera att du valt `solaredge_legacy` om du har en äldre K-serie med LCD-display.
