# Dojang API

API pública de només lectura i sense claus amb el contingut d'examen de taekwondo (WT) segons el **Programa oficial d'examen de cinturons negres de 1r a 9è Dan de la Real Federación Española de Taekwondo**.

> Aquesta carpeta **no va dins del projecte Ionic**. És un repositori públic a part (`dojang-api`) publicat amb GitHub Pages.

## Recursos
Base: `https://marccodinallonch.github.io/dojang-api/api/`

| Endpoint | Contingut |
|---|---|
| `categories.json` | Les 6 categories de tècniques |
| `tecniques.json` | Llistat de tècniques (sense vídeo ni imatge) |
| `tecniques/{id}.json` | Detall d'una tècnica |
| `poomsaes.json` | Taegeuk 1–8 i Koryo |
| `cinturons.json` | Llistat de gups i dans (lleuger) |
| `cinturons/{id}.json` | Requisits d'un cinturó: poomsaes, tècniques i requisits |
| `vocabulari.json` | Paraules per entendre els noms de les tècniques |
| `nombres.json` | De l'1 al 10, en coreà propi i en sino-coreà |

## Com publicar-la (un cop)
1. A GitHub, crea un repositori **públic** `dojang-api` i puja-hi `db.json`, `generar.mjs` i aquest README.
2. Genera els fitxers: `node generar.mjs` (crea la carpeta `api/`). Puja-la al repositori.
3. A GitHub: **Settings → Pages → Branch: main / (root) → Save**.
4. Al cap d'un minut, prova al navegador `https://marccodinallonch.github.io/dojang-api/api/categories.json`.

Cada cop que canviïs `db.json`: `node generar.mjs` → commit → push. La web s'actualitza sola.

## Dades pendents (usuari)
- [ ] `tecniques`: `hangul`, `fonetica` i `traduccio` omplerts a les 93 (criteri Kukkiwon; les 9 del club, 85–93, són un esborrany), **pendents de la revisió final**. Prioritat: primer les del teu examen. Fer-ho amb l'agent i **revisar-ho tu**, i si pots, amb el teu professor.
- [ ] `video` (tècniques i poomsaes): enllaç al vídeo del canal oficial del Kukkiwon a YouTube. Pot portar el segon d'inici (`&t=95`). Si no n'hi ha, es deixa buit.
- [x] `imatge` (tècniques): 56 de 93 amb imatge (04/12). Les que falten es poden afegir com s'explica a sota.
- [x] `cinturons`: gups del club (Groc → Vermell, programa acumulatiu), **pendents de revisar amb el professor del club**.
- [ ] Revisar `vocabulari` i `nombres`.

## Convencions de les dades
- `nom`: com l'escriu la RFET (el que et diran a l'examen).
- `hangul`: com s'escriu en coreà.
- `fonetica`: romanització oficial coreana, que es mostra entre parèntesis.
- `grau` (tècniques): primer cinturó on surt (1 Groc · 2 Taronja · 3 Verd · 4 Blau · 5 Vermell · 6 1r Dan · 7 2n Dan). Les tècniques de cada examen són la llista `tecniques` del cinturó.
- `cinturo` (poomsaes): id del cinturó al qual pertany (1 Groc · 2 Taronja · 3 Verd · 4 Blau · 5 Vermell · 101 1r Dan · 102 2n Dan). Cada cinturó demana a `poomsaes` totes les poomsaes fins a la seva: si es canvia una `cinturo`, cal canviar també aquestes llistes.
- `requisits` (cinturons): text separat per " · " amb les condicions de l'examen (edat, temps, poomsaes, Kyorugui, dobok). Només als Dans; als gups és buit (04/12, decisió de l'usuari amb el seu professor).
- `imatge` (tècniques): ruta relativa a `api/` (`imatges/ap-chagui.webp`), o buit si no en té. Només surt al detall. Les imatges es posen a mà a `api/imatges/` en WebP (600 px d'ample), amb el nom de la tècnica en minúscules i amb guions; `generar.mjs` no les esborra.
