---
title: Felsökning & FAQ
description: Vanliga FTW-problem och lösningar — Modbus TCP-fel, fastnade sockets, flera klienter, ändrad IP, myUplink OAuth och elbilsladdning.
---

Snabba lösningar på de vanligaste problemen vid installation och drift av FTW.

<span id="modbus-connection-refused"></span>

## Modbus-anslutning nekad

**Symptom:** FTW loggar `connection refused` mot din växelriktare eller ditt batteri.

**Kontrollera detta:**
1. Verifiera att **Modbus TCP** faktiskt är aktiverat i växelriktarens app, lokala webbgränssnitt eller display (många levereras med Modbus TCP avstängt).
2. Dubbelkolla **TCP-porten** — standard är `502`, men SolarEdge använder ofta `1502`, Huawei `502` eller `6607`, och Deye/Solarman `8899`.
3. Testa från en annan dator på samma nätverk med `nc -zv <ip> <port>` eller QModMaster.

<span id="stale-modbus-socket"></span>

## Fastnad Modbus-anslutning

**Symptom:** Efter en hård omstart av FTW-boxen, en uppdatering eller över natten öppnas TCP (eller återansluter snabbt) men växelriktaren ger inga Modbus-svar, och att starta om drivrutinen i FTW hjälper bara en kort stund.

**Varför det händer:** Många Wi-Fi-/LAN-donglar (t.ex. GoodWe, SolarEdge, Sungrow) klarar bara en enda TCP-anslutning och städar inte upp en halvöppen "spök-socket" efter ett plötsligt avbrott.

**Lösning:**
1. Starta om eller dra ur och sätt tillbaka växelriktarens Wi-Fi-/LAN-dongel (vänta ca 30 sekunder) så rensas dess TCP-tabell.
2. Använd **nätverkskabel (Ethernet)** i stället för Wi-Fi-dongel om växelriktaren har en inbyggd LAN-port.
3. Kontrollera att ingen annan klient konkurrerar om samma port.

<span id="multiple-modbus-masters"></span>

## Flera Modbus-klienter samtidigt

**Symptom:** Avläsningar tappas då och då, värden fryser eller en integration kopplas ner när en annan startar.

**Lösning:** De flesta villaväxelriktare tillåter bara **en** aktiv Modbus TCP-klient åt gången. Stäng av Modbus-pollning i Home Assistant, Node-RED eller andra EMS som pekar på samma växelriktare. Vill du få in FTW:s värden i Home Assistant, använd FTW:s MQTT-integration i stället för att polla växelriktaren dubbelt.

<span id="ip-address-changed"></span>

## Enhetens IP-adress har ändrats

**Symptom:** En enhet som fungerade igår visar plötsligt `timeout` eller `unreachable` efter routeromstart eller strömavbrott.

**Lösning:** Kontrollera enhetens nya IP-adress i routerns DHCP-lista, uppdatera IP:n under **Inställningar → Enheter** i FTW, och lägg in en **DHCP-reservation (statisk IP)** i routern för både FTW-boxen och alla lokala energienheter.

<span id="device-not-responding"></span>

## Enheten svarar inte

**Symptom:** FTW får timeout vid pollning av en lokal enhet.

**Kontrollera detta:**
1. Säkerställ att FTW-datorn och enheten ligger på **samma subnät/VLAN** (gäst- eller isolerade IoT-nät blockerar ofta lokal trafik mellan enheter).
2. Kontrollera Unit ID (oftast `1`, ibland `0` eller `255`).
3. Kontrollera att växelriktaren är vaken (vissa rena solcellsväxelriktare utan batteri stänger ner kommunikationsmodulen på natten).

<span id="myuplink-invalid-grant"></span>

## myUplink token-förnyelse misslyckades

**Symptom:** Loggen visar `MyUplink: token refresh failed: HTTP 400: {"error":"invalid_grant"}`.

**Lösning:** Din OAuth refresh-token har gått ut eller återkallats. Gå till **Inställningar → Enheter → MyUplink** i FTW och klicka på **Connect to MyUplink** igen (slutför inloggningen inom 15 minuter).

<span id="battery-charging-ev"></span>

## Hembatteriet laddar ur till elbilen

**Symptom:** Hembatteriet laddar ur medan elbilen laddar trots att du stängt av att batteriet ska täcka elbilsladdning.

**Kontrollera detta:** FTW kan bara undvika att tömma batteriet till elbilen när FTW känner till laddboxens faktiska effekt (och `battery_covers_ev` är av). Kontrollera att laddboxen är tillagd i FTW och rapporterar aktuell laddeffekt korrekt, samt att inget annat externt styrsystem styr batteriet samtidigt.

## FTW kan inte spara avläsningar (minneskortet felar) {#failing-card}

**Symptom:** Boxens sida visar en banderoll: "FTW cannot save new readings. The memory card may be failing." Klockan visar ett meddelande om boxens disk, och din assistents hälsokontroll rapporterar ett lagringsproblem. Dagens summor kan visa senaste värdena med en tid ("Up to 13:35").

**Vad det betyder:** Kortet i en Raspberry Pi är slitet eller vägrar skriva. Styrningen fortsätter, och FTW håller de senaste avläsningarna i minnet för att spara dem när kortet fungerar igen. Det är ingen anledning att dra ur något.

**Gör så här:**
1. Ta en säkerhetskopia till **en annan disk** (en USB-disk eller din dator) från backupkortet på boxens sida. Behåll äldre kopior också: en kopia som tas nu kan redan innehålla skadad data.
2. Lägg ett nytt system på ett **nytt kort** och återställ kopian där. Klona inte det gamla kortet, för en klon tar med sig skadan.

Detaljer: [Full backup and safe restore](https://github.com/srcfl/ftw/blob/master/docs/backup-and-restore.md#when-ftw-reports-damage-on-the-disk) (på engelska).
## Elbilsladdare som inte kan växla mellan 1 och 3 faser {#charger-phases}

**Symptom:** FTW startar inte Charge now under 6 A, eller laddar en trefasbil med samma effekt på alla tre faserna när du väntade dig en.

**Vad FTW gör:** För en OCPP-laddare frågar FTW om den kan växla från tre faser till en (`ConnectorSwitch3to1PhaseSupported`). Svarar laddaren nej, saknar nyckeln eller aldrig svarar, räknar FTW den som **oförmögen att växla**. Då körs laddaren på de faser den är kopplad till, tre eller en, och FTW beställer, planerar och räknar de faserna. En strömgräns gäller per fas, så "6 A på en fas" till en sådan laddare ger en trefasbil 6 A på alla tre, cirka 4,1 kW, mer än FTW planerat för din säkring.

**Vad du kan vänta dig:**
- Charge now, solladdning och planen använder laddarens kopplade faser. FTW höjer aldrig en begäran över det du bad om.
- En Charge now under 6 A på tre faser körs inte, eftersom tre faser behöver minst 6 A var. Välj högre ström eller vänta på mer solöverskott.
- Laddare som växlar fas, och laddare med Lua-drivrutin, påverkas inte.

Mer: [OCPP, "One phase or three"](https://github.com/srcfl/ftw/blob/master/docs/ocpp.md#one-phase-or-three) (på engelska).

## QR-koden öppnar appen men inget händer {#pairing-qr-nothing-happens}

Vanligt när FTW kör i **Home Assistant** eller **Docker**.

- Använd inte **Hitta FTW-box** (engelska: **Discover FTW box**). Den letar bara efter ny FTW-box-hårdvara via Bluetooth.
- **iPhone:** skanna QR-koden med Kamera-appen och tryck **Anslut den här boxen** när appen öppnas. Händer inget: uppdatera appen, visa en **ny** QR-kod (koder gäller i 5 minuter), stäng appen helt och skanna igen.
- **Android / webbappen:** skanna inifrån appen med **Skanna QR-koden**, eller använd **Ange parkod**.
- Har du redan ett hem eller demon öppen? Använd **Inställningar → Hem → Parkoppla ett hem**.
- Se till att **FTW Cloud** är påslaget, eftersom parkoppling från Home Assistant går via det.

Hela guiden: [Parkoppla FTW-appen](/docs/sv/getting-started/pairing/#home-assistant-qr).
