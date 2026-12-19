---
title: Modbus TCP — allmän guide
description: Praktisk checklista för nätverk, vanliga portar, verifiering och felsökning av Modbus TCP i FTW.
---

De flesta växelriktare, batterisystem och elmätare i FTW pratar lokalt över **Modbus TCP**. Till skillnad från moln-API:er stannar trafiken på ditt hemnätverk och fortsätter fungera även om internet går ner.

## Förutsättningar

1. **Samma lokala nätverk (LAN):** Sätt FTW-datorn och din växelriktare/ditt batteri på samma subnät, eller se till att brandväggen tillåter TCP-trafik mellan dem.
2. **Nätverkskabel slår Wi-Fi:** Om utrustningen har Ethernet-uttag är det betydligt stabilare än Wi-Fi-dongel för aktiv styrning och ger färre tappade anslutningar.
3. **Statisk IP (DHCP-reservation):** Ge både FTW-boxen och alla Modbus TCP-enheter en fast IP-adress i routern så att kopplingen inte bryts efter en routeromstart.

## Vanliga TCP-portar & Unit ID

Port **`502`** är standard för Modbus TCP, men flera tillverkare använder andra portar:

| Märke / utrustning | Vanlig TCP-port | Typiskt Unit ID |
| --- | --- | --- |
| Standard Modbus TCP (Sungrow, SMA, Fronius, Ferroamp, Victron, Pixii) | `502` | `1` (eller `0` / `255`) |
| SolarEdge | `1502` (eller `502`) | `1` |
| Huawei (SDongle) | `502` eller `6607` | `1` |
| Deye / Solarman Wi-Fi-logger | `8899` (eller `502` via TCP-gateway) | `1` |

Kontrollera alltid port och Unit ID i växelriktarens app eller lokala webbgränssnitt.

## Så testar du om Modbus TCP är öppet

Från en dator på samma hemnätverk:

- **Snabb portkoll (Linux/macOS):** `nc -zv <växelriktarens-ip> 502` (byt `502` mot `1502` eller `6607` vid behov).
- **Grafiskt verktyg:** Använd **QModMaster** (**Options → Modbus TCP**, ange Slave IP, TCP-port, Unit ID `1` och klicka **Connect**). Grön statusindikator bekräftar att Modbus TCP svarar.

## Felsökning

Se hela sidan [Felsökning & FAQ](/docs/sv/troubleshooting/) för konkreta åtgärder:

- [Modbus-anslutning nekad (connection refused)](/docs/sv/troubleshooting/#modbus-connection-refused)
- [Fastnad / spökande Modbus TCP-anslutning](/docs/sv/troubleshooting/#stale-modbus-socket)
- [Flera Modbus-klienter samtidigt](/docs/sv/troubleshooting/#multiple-modbus-masters)
- [Enhetens IP-adress har ändrats](/docs/sv/troubleshooting/#ip-address-changed)
