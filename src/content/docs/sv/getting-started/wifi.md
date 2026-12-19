---
title: Anslut till ditt Wi-Fi hemma
description: Så ansluter en ny FTW-box till ditt Wi-Fi när det inte finns någon nätverkskabel, med boxens eget installationsnät.
---

En FTW-box är en Raspberry Pi med FTW redan på kortet. Etiketten visar boxens namn, `FTW-<id>`, en anspråkskod och lösenordet till boxens eget installationsnät.

## Med kabel (enklast) {#cable}

Sätt nätverkskabeln i routern och koppla sedan in strömmen. Boxens egen sida öppnas på [http://ftw.local](http://ftw.local) i samma nät. Du behöver inte stegen nedan.

## Utan kabel (Wi-Fi) {#setup}

1. Koppla in strömmen. Boxens installationsnät dyker upp efter ungefär en minut, längre första gången.
2. Skanna etikettens Wi-Fi-kod med telefonens kamera, eller anslut till nätet `FTW-<id>` med lösenordet på etiketten.
3. En sida öppnas av sig själv. Gör den inte det, öppna [http://10.42.0.1](http://10.42.0.1).
4. Välj ditt Wi-Fi hemma i listan. Finns det inte där, välj **Annat nät…** och skriv namnet.
5. Skriv Wi-Fi-lösenordet (bocka i **Visa lösenordet** för att kontrollera) och välj **Anslut**.
6. Telefonen lämnar boxens nät. Anslut den till ditt Wi-Fi igen och öppna sedan [http://ftw.local](http://ftw.local). Sidan visar adressen.

Gör sedan anspråk på boxen: skanna etikettens första QR-kod och välj din assistent, eller ställ in i boxens egen sida.

## Om det inte fungerar {#felsokning}

- **Fel lösenord eller nätet hittades inte:** inom två minuter öppnar boxen `FTW-<id>` igen. Anslut till det själv. Sidan säger varför det misslyckades och lösenordet står kvar. En box på Wi-Fi fungerar bäst på 2,4 GHz-bandet och kan inte ansluta till ett nät som kräver användarnamn eller certifikat.
- **`ftw.local` öppnas inte:** vänta två minuter till. Vissa routrar och äldre Android-telefoner släpper inte igenom `.local`-namn. Leta efter en enhet som heter `ftw` i routerns lista.
- **Installationsnätet dyker inte upp:** det öppnas bara när boxen saknar fungerande hemnät, eller medan FTW är nytt. En box utan annan väg in startar om sitt Wi-Fi-chip efter tre minuter utan telefon, så vänta fem minuter innan du drar ur strömmen.
- **Du bytte Wi-Fi:** efter tre minuter utan sitt sparade nät öppnar boxen sitt eget nät igen.
- **Två boxar i samma nät:** den andra svarar som `ftw-2.local`.

Hela guiden: [The FTW box](https://github.com/srcfl/ftw/blob/master/docs/ftw-box.md) (på engelska).
