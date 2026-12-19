---
title: SMA
description: Så aktiverar du Modbus TCP på SMA Sunny Boy, Sunny Tripower, Sunny Island och Home Manager 2.0 för FTW.
manufacturer: SMA
protocols:
  - modbus
driver_ids:
  - sma
  - sma_pv
control_supported: true
der_types:
  - pv
  - battery
  - meter
---

FTW kopplar till **SMA**-växelriktare och energimätare lokalt över **Modbus TCP**:

| Drivrutin | Modeller | Styrning |
| --- | --- | --- |
| `sma` | Sunny Boy, Sunny Tripower (Classic, CORE1, CORE2, X), Sunny Island, SMA Home Manager 2.0 | Endast läsning |
| `sma_pv` | Kommersiella Sunny Tripower strängväxelriktare (STP 50-40 / 50-41 / X-klass) | Effektbegränsning (curtailment) |

## Förutsättningar

- Växelriktaren på ditt hemnätverk med **statisk IP-adress**.
- **Installatörsbehörighet** (samt WPA2-PSK-lösenord från växelriktarens etikett om du ansluter direkt via Wi-Fi).

## Aktivera Modbus TCP på växelriktaren

1. Öppna SMA-växelriktarens lokala webbgränssnitt:
   - Via hemnätverket: växelriktarens lokala IP-adress.
   - Via direkt Wi-Fi (`SMA19xxxxxxx`): `http://192.168.12.3`
   - Via direkt Ethernet: `http://169.254.12.3`
2. Logga in som **Installer**.
3. Gå till **Device Parameters → Edit Parameters → Modbus**.
4. Aktivera **Modbus** och aktivera **TCP Server**, behåll port **`502`**.
5. **För aktiv effektbegränsning (`sma_pv`):** Under **System and device control → Grid connection point**, ändra **Operating mode of active power limitation** till **`External`**.
6. Spara inställningarna.

## Installation i FTW

1. Öppna **Inställningar → Enheter** i FTW och lägg till **SMA** (`sma` eller `sma_pv`).
2. Ange växelriktarens statiska IP-adress och port `502`.
