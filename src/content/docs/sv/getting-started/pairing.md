---
title: Parkoppla FTW-appen
description: Så kopplar du ihop FTW-appen på iPhone, Android eller webben med din lokala FTW-box.
---

Hämta appen **FTW Energy** för iOS eller Android, eller använd webbappen på [app.ftw.energy](https://app.ftw.energy).

## Så gör du

1. Öppna FTW-boxens dashboard i webbläsaren på ditt hem-Wi-Fi.
2. Gå till **Inställningar → FTW-appen** (**Settings → FTW app**).
3. Välj ett av sätten att koppla ihop:
   - **Öppna i FTW på telefonen:** Välj **Visa parkopplingskod → Öppna i FTW på den här telefonen** (eller kopiera länken och klistra in den under **Ange parkopplingskod** i appen).
   - **Parkopplingskod:** Välj **Ange parkopplingskod** i appen och skriv in de 8 tecknen samt boxadressen som visas bredvid (eller använd knappen **Kopiera parkopplingskod och adress**).
   - **QR-kod:** Skanna QR-koden eller ta en skärmdump och välj **Välj en bild av QR-koden** i appen.

## Bra att veta

- **FTW Cloud:** Appen når din box via FTW Cloud, som håller en kopia av din energidata medan tjänsten är påslagen. Boxen fungerar helt lokalt utan Cloud, och du kan när som helst stänga av det under **Inställningar → FTW-appen → Stäng av FTW Cloud**.
- **Home Assistant-appen:** I Home Assistant erbjuds bara QR-kod och parkopplingslänk (båda går via FTW Cloud eftersom Home Assistant håller boxens egen port stängd).
- **Giltighetstid:** En kort parkopplingskod fungerar en gång i **5 minuter**. Fem felaktiga försök avbryter den, och en ny kod ersätter den gamla.
- **App-länk avstängd:** Om sidan visar **Låt FTW-appen ansluta till den här boxen**, slå på den och välj **Spara och starta om FTW** (styrningen pausas kort vid omstart).
