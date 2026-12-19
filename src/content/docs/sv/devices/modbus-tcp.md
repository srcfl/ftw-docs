---
title: Modbus TCP — allmän guide
description: Praktisk checklista för nätverk, statisk IP, portar, Unit ID och felsökning av Modbus TCP i FTW.
---

De flesta växelriktare, batterisystem och elmätare i FTW pratar lokalt över **Modbus TCP**. Till skillnad från moln-API:er stannar trafiken på ditt eget nätverk och fortsätter fungera även om internet går ner.

## Innan du börjar

1. **Samma lokala nätverk (LAN):** Sätt FTW-datorn och din växelriktare/ditt batteri på samma subnät, eller se till att brandväggen tillåter TCP-trafik mellan dem.
2. **Nätverkskabel slår Wi-Fi:** Om utrustningen har Ethernet-uttag eller kabelansluten dongel är det betydligt stabilare än Wi-Fi för aktiv styrning.
3. **Statisk IP (DHCP-reservation):** Ge både FTW-boxen och alla Modbus TCP-enheter en fast IP-adress i routern så att kopplingen inte bryts efter en routeromstart.

## Det här behöver du från varje enhet

- **Lokal IP-adress** (till exempel `192.168.1.x` — syns i routerns klientlista).
- **TCP-port:** Standard för Modbus är **`502`**, men vissa tillverkare använder en annan port (SolarEdge använder till exempel ofta **`1502`**). Kontrollera alltid märkesguiden.
- **Unit ID (Slave ID):** Oftast `1` (eller `0` / `255` beroende på tillverkare eller seriekopplade enheter).
- **Modbus TCP aktiverat på enheten:** Många växelriktare levereras med Modbus TCP avstängt och kräver att man slår på det i tillverkarens installatörsapp, lokala webbgränssnitt eller display.

## Vanliga problem med Modbus TCP

| Symptom | Trolig orsak & vad du bör kolla |
| --- | --- |
| Connection refused | Modbus TCP är inte påslaget i växelriktaren/dongeln, eller fel TCP-port. |
| Timeout | Fel IP-adress, enheten ligger på ett isolerat gäst-/IoT-VLAN, eller brandväggen blockerar porten. |
| Tappar kontakten / ryckiga värden | **En-klient-gräns:** Många växelriktare och Wi-Fi-donglar tillåter bara **en** aktiv Modbus TCP-klient åt gången. Se till att inte Home Assistant, ett annat EMS eller en andra FTW-box pollar samma enhet samtidigt. |
| Läsning funkar, men inte styrning | Kontrollera om drivrutinen stöder styrning i [Stödda enheter](/docs/sv/devices/catalog/) och att extern styrning är aktiverad i enhetens inställningar. |

## Nästa steg

Välj ditt märke i menyn till vänster eller sök i [Stödda enheter (katalog)](/docs/sv/devices/catalog/).
