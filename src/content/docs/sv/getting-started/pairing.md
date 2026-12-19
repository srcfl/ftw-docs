---
title: Parkoppla FTW-appen
description: Så kopplar du FTW-appen för iOS, Android eller webben till din FTW-box, oavsett om FTW kör på egen hårdvara eller som Home Assistant-tillägg eller Docker-container.
---

Hämta appen **FTW Energy** för iOS eller Android, eller använd webbappen på [app.ftw.energy](https://app.ftw.energy).

Det finns två olika vägar in, och de använder olika knappar:

| Din FTW kör… | Så parkopplar du | Använd **inte** |
|---|---|---|
| I **Home Assistant** (tillägg), **Docker** eller på en annan dator | **QR-koden / parkoden** från FTW:s egen sida | **Hitta FTW-box** |
| På en ny **FTW-box** (hårdvara) bredvid telefonen | **Hitta FTW-box** (Bluetooth) | — |

:::caution[Home Assistant eller Docker: tryck inte på "Hitta FTW-box"]
**Hitta FTW-box** (engelska: **Discover FTW box**) letar via **Bluetooth** efter en ny FTW-box-hårdvara precis bredvid telefonen. Den hittar aldrig FTW som kör i Home Assistant, Docker eller på en dator. Kör du så, använd QR-koden enligt nedan.
:::

## Home Assistant eller Docker (QR-kod) {#home-assistant-qr}

1. Öppna FTW:s sida: i Home Assistant öppnar du panelen för **FTW**-tillägget; för Docker öppnar du boxens dashboard i webbläsaren.
2. Gå till **Settings → FTW app** och visa QR-koden för parkoppling.
3. Parkoppla telefonen på något av dessa sätt:
   - **iPhone:** skanna QR-koden med den vanliga **Kamera**-appen. FTW-appen öppnas med boxen redo; tryck **Anslut den här boxen** (engelska: **Connect this box**) och bekräfta med Face ID / passkey.
   - **Android:** i FTW-appen trycker du **Skanna QR-koden** (**Scan the pairing QR**). Går kameran inte att använda: tryck **Välj en bild på QR-koden** (**Choose a picture of the QR**) med en skärmdump, eller **Ange parkod** (**Enter pairing code**) och skriv in koden.
   - **Webbappen** ([app.ftw.energy](https://app.ftw.energy)): **Skanna QR-koden**, **Välj en bild på QR-koden**, klistra in parkopplingslänken eller **Ange parkod**.
4. Visar appen redan ett hem (eller demon) parkopplar du ett till under **Inställningar → Hem → Parkoppla ett hem** (engelska: **Settings → Homes → Pair a home**).

I Home Assistant erbjuds bara QR-koden och parkopplingslänken. Båda går via FTW Cloud eftersom Home Assistant håller boxens direkta port stängd, så FTW Cloud måste vara på.

## Lokal FTW-box (Bluetooth) {#lokal-box}

1. Koppla in boxen och håll telefonen bredvid den med Bluetooth på.
2. Tryck **Hitta FTW-box** (**Discover FTW box**) i FTW-appen.
3. När **FTW-box hittad** (**FTW box found**) visas trycker du **Anslut den här boxen** (**Connect this box**), ger den Wi-Fi (eller väljer kabel) och säkrar den med en passkey.

Hittar sökningen inget hamnar du på startskärmen igen. Kontrollera att Bluetooth är på och att du är nära boxen.

## Kameran öppnade appen men inget hände {#kameran-oppnade-appen}

- Uppdatera FTW-appen till senaste versionen och skanna igen.
- Kontrollera att QR-koden är ny: en kort parkod fungerar en gång i **5 minuter**. Visa en ny QR-kod på FTW:s sida och skanna igen.
- Stäng FTW-appen helt och skanna igen med Kamera-appen. Vänta på knappen **Anslut den här boxen**.
- På Android eller i webbappen kan du skanna **inifrån** appen i stället (**Skanna QR-koden**) eller använda **Ange parkod**.
- För Home Assistant: se till att **FTW Cloud** är påslaget, eftersom länken går via det.

## Efter att du har gjort anspråk på en box {#after-claim}

På en ny FTW-box skannar du etikettens första QR-kod, väljer din assistent och trycker **Allow** en gång. Anspråkssidan visar assistentens integritetstext och tilläggsvillkor, inte FTW Clouds villkor.

Därefter står det på boxens sida under **Settings → Access**: "FTW Cloud carries encrypted connections to this box and keeps no copy of your home's data. To use the FTW app away from home, accept FTW Cloud's terms." Det betyder inte att boxen glömt ditt anspråk. Din assistent fungerar utan det. Välj **Accept FTW Cloud's terms** bara om du vill använda appen när du är borta: Sourceful sparar då en läsbar kopia av din energidata, och villkoren omfattar projektstatistik. En box som godkänt äldre villkor ber dig godkänna de nuvarande i stället.

## Bra att veta {#bra-att-veta}

- **FTW Cloud:** Appen når din box via FTW Cloud, som har en läsbar kopia av din energidata medan det är påslaget. Boxen fortsätter att köra lokalt utan Cloud, och du kan stänga av FTW Cloud när som helst under **Settings → FTW app → Turn FTW Cloud off**.
- **Kort kod:** En kort parkod fungerar en gång i **5 minuter**. Fem felaktiga försök makulerar den, och en ny kod makulerar den föregående.
- **Applänk avstängd:** Visar sidan **Let the FTW app connect to this box**, slå på det och klicka **Save and restart FTW** (energistyrningen pausar kort under omstarten).

Se även: [Felsökning → QR-koden öppnar appen men inget händer](/docs/sv/troubleshooting/#pairing-qr-nothing-happens).
