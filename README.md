# Dojang API

API pública de només lectura i sense claus amb el contingut d'examen de taekwondo (WT) segons el **Programa oficial d'examen de cinturons negres de 1r a 9è Dan de la Real Federación Española de Taekwondo**.

> Aquesta carpeta **no va dins del projecte Ionic**. És un repositori públic a part (`dojang-api`) publicat amb GitHub Pages.

## Recursos
Base: `https://marccodinallonch.github.io/dojang-api/api/`

| Endpoint | Contingut |
|---|---|
| `categories.json` | Les 6 categories de tècniques |
| `tecniques.json` | Llistat de tècniques (sense vídeo) |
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
- [ ] `tecniques`: `hangul`, `fonetica` i `traduccio` omplerts a les 84 (criteri Kukkiwon), **pendents de la revisió final**. Prioritat: primer les del teu examen. Fer-ho amb l'agent i **revisar-ho tu**, i si pots, amb el teu professor.
- [ ] `video` (tècniques i poomsaes): enllaç al vídeo del canal oficial del Kukkiwon a YouTube. Pot portar el segon d'inici (`&t=95`). Si no n'hi ha, es deixa buit.
- [ ] `cinturons`: afegir els gups del teu club (nom, color, ordre, grau, poomsaes i tècniques que es demanen), amb el mateix format que els dans.
- [ ] Revisar `vocabulari` i `nombres`.

## Convencions de les dades
- `nom`: com l'escriu la RFET (el que et diran a l'examen).
- `hangul`: com s'escriu en coreà.
- `fonetica`: romanització oficial coreana, que es mostra entre parèntesis.
- `grau` (tècniques): Dan a partir del qual es demana. 2n Dan inclou totes les de 1r.
