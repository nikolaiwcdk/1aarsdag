# Det første år

En statisk, dansk årsdagsoverraskelse til Kathrine. Kør projektet lokalt med en simpel statisk server, eller publicér mappen direkte på GitHub Pages. Der er ingen backend.

## Personlige billeder

Et udvalg af de tilføjede fotos er konverteret til optimerede JPEG-kopier i `assets/photos/`. Originalerne i projektmappens rod er bevaret urørte. Portrættet til kapitel 3 er `IMG_1687.HEIC`, taget 1. maj 2026. Figma-designfilen fulgte ikke med.

| Fil | Originalfil | Brug |
| --- | --- | --- |
| `01.jpg` | `IMG_1703.JPG` | Ikke i brug i spillet |
| `02.jpg` | `IMG_1594.HEIC` | Kapitel 1 |
| `03.jpg` | `IMG_1687.HEIC` | Kapitel 3, portrættet fra 1. maj |
| `04.jpg` | `IMG_1734.JPG` | Kapitel 4 |
| `05.jpg` | `IMG_2660.JPG` | Kapitel 5 og afslutningscollage |
| `06.jpg` | `IMG_1704.JPG` | Kapitel 2 |
| `07.jpg` | `IMG_1716.HEIC` | Forsidegalleri |
| `08.jpg` | `IMG_2159.JPG` | Forsidegalleri |
| `09.jpg` | `IMG_2177.JPG` | Forsidegalleri |
| `10.jpg` | `IMG_2191.HEIC` | Afslutningscollage |
| `11.jpg` | `IMG_2467.HEIC` | Den sidste lås |
| `12.jpg` | `IMG_2903.HEIC` | Kapitel 6 |
| `13.jpg` | `IMG_1702.JPG` | Gaveafsløring |
| `14.jpg` | `IMG_1731.JPG` | Afslutningscollage |

Billederne er skaleret til maks. 2000 px og JPEG-kvalitet 82 for hurtig lokal indlæsning. Billeder beskæres ikke ved at ændre deres proportioner; hovedbilleder bruger `object-fit: cover`. Hvis en fotofil mangler, vises en diskret fallback i stedet for et ødelagt billedikon.
Forsidegalleriet bruger også de tre ekstra billeder `IMG_2164.jpg`, `IMG_2903.jpg` og `IMG_2904.jpg` fra `assets/photos/`.

## Kør lokalt

Fra projektmappen:

```sh
python3 -m http.server 8000
```

Åbn derefter `http://localhost:8000`.

## Tilpasning

- Spørgsmål, svar, ledetråde, billedstier og cifferværdier står samlet i `CONFIG.chapters` i `app.js`.
- LEGO-kapitlet spørger til den første Batmobile fra *The Batman* (2022), som Kathrine gav; det giver ikke et bonus-tal. Slutkoden er jeres kærestedato, `271225` i DDMMÅÅ-format.
- Kærestetællerens starttid står i `CONFIG.startAt`, foreløbigt sat til midnat dansk vintertid den 27. december 2025.
- Efter slutkoden vises brevet først; hun skal trykke **Se din gave** for at afsløre bowlinggaven.
- Fremgang samt valgt bowlingdato og -tid gemmes i browserens `localStorage`. Når valget gemmes, åbnes en forudfyldt to-timers aftale i Google Kalender på den aktive konto; man skal trykke **Gem** i Kalender. Ingen kalenderdata sendes til en server af hjemmesiden. Knappen **Nulstil spillet** lader dig teste oplevelsen forfra.
- Kalenderaftalens varighed kan ændres i `CONFIG.bowlingDurationMinutes`.

Spillet bruger Inter og Lora fra Google Fonts, med systemfonte som fallback. Selve spillet og billederne ligger lokalt.
