---
title: Pixii
description: Så kopplar du Pixii PowerShaper till FTW över Modbus TCP samt valfri MQTT-telemetri.
manufacturer: Pixii
protocols:
  - modbus
  - mqtt
driver_ids:
  - pixii
  - pixii_pv
control_supported: true
der_types:
  - battery
  - meter
  - pv
---

FTW stöder **Pixii PowerShaper** (inklusive PowerShaper 2.0) lokalt över **Modbus TCP** för batteri- och mätarstyrning, samt en valfri **MQTT**-drivrutin för solcells- och elmätartelemetri.

## Stödda drivrutiner

| Modellfamilj | Protokoll | Drivrutin | Enhetstyper | Styrning |
| --- | --- | --- | --- | --- |
| PowerShaper (PowerShaper 2.0) | Modbus TCP | `pixii` | batteri, mätare | Ja |
| Pixii PowerShaper (PV + mätare) | MQTT | `pixii_pv` | solceller, mätare | Endast läsning |

## Checklista för installation

1. Se till att Pixii PowerShaper och FTW-datorn ligger på samma lokala nätverk och ge Pixii-enheten en statisk IP-adress (DHCP-reservation) i routern.
2. Läs [Modbus TCP — allmän guide](/docs/sv/devices/modbus-tcp/) och kontrollera att inget annat EMS samtidigt använder Modbus TCP-anslutningen.
3. Öppna **Inställningar → Enheter** i FTW och lägg till drivrutinen **Pixii** (`pixii`) med enhetens lokala IP-adress.
4. **Om du även har externa strömtransformatorer (CT) för solceller kopplade till Pixii:** Lägg till den läsande drivrutinen `pixii_pv` (MQTT) för solcells- och nätmätardata (`meter_w`). Batterinivå (SoC) och batteristyrning kommer alltid från Modbus-drivrutinen `pixii`, inte `pixii_pv`.

## Hjälp till att förbättra guiden

Har du bekräftade steg för din Pixii-firmware? Klicka på **Redigera sida** längst ner för att öppna en PR.
