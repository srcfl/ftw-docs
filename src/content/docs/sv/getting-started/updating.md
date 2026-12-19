---
title: Uppdatera FTW
description: Så håller du din FTW-installation på Linux eller Home Assistant uppdaterad.
---

## Linux / Raspberry Pi (native)

Om du redan kör den nya `0.x`-serien (från `v0.131.0-beta.1` och framåt):

- **I webbgränssnittet:** Öppna **Mer → Version → Uppdatera FTW**.
- **I terminalen:** Kör:
  ```bash
  ftw update
  ```

Kör **inte** nyinstallationsskriptet på en maskin som redan har `0.x` installerat — använd `ftw update`.

## Gå tillbaka till föregående version {#go-back}

Passar en ny version inte ditt hem kan du gå tillbaka till den du körde förut. FTW sparar den tidigare versionen på boxen.

- **I webbgränssnittet:** Öppna **Mer → Version** och välj **Go back to v…**. Knapparna heter på engelska. Knappen visas bara när boxen har en tidigare version att gå tillbaka till. FTW startar om, rutan visar förloppet och dina inställningar och din historik finns kvar.
- **I terminalen:** Kör `ftw rollback`.
- **Med din assistent:** Be den gå tillbaka. Den använder `ftw_update` med `go_back`, som gör samma sak som knappen.

Det fungerar när den tidigare versionen läser samma lagrade data. En fullständig säkerhetskopia är fortfarande det som återställer äldre data.

## Hoppa över en version {#skip}

När du har gått tillbaka står det "You went back from v… on …" och rutan erbjuder **Skip v…**. Då slutar FTW erbjuda versionen du lämnade. En nyare version erbjuds som vanligt, och **Check again** visar den överhoppade igen.

Inget uppdateras av sig självt, så du väljer när du uppdaterar.

## Home Assistant OS

Nya versioner dyker upp automatiskt under **Inställningar → Uppdateringar** i Home Assistant, där du själv väljer när du vill uppdatera.

## Byt från äldre FTW 2.x eller 3.x

FTW 2.x och 3.x får inga fler uppdateringar — all utveckling sker i den nya `0.x`-serien.

- Installera **inte** 3.x-beta och uppdatera inte en äldre installation till 3.x som mellansteg.
- På en Raspberry Pi är det säkraste sättet att använda ett **nytt microSD-kort** för nyinstallationen så att det gamla kortet och dess data finns kvar orörda.
- Kopiera inte gamla databasfiler för hand till en ny `0.x`-installation.
