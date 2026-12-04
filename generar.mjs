// Genera els fitxers estàtics de l'API a partir de db.json.
// Ús: node generar.mjs   (crea/actualitza la carpeta api/)
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const db = JSON.parse(readFileSync('db.json', 'utf-8'));
const OUT = 'api';
const IMATGES = 'imatges'; // les imatges (WebP) es posen a mà i no es generen

function write(path, data) {
  writeFileSync(`${OUT}/${path}`, JSON.stringify(data));
}

// Es regenera tot de zero (menys les imatges) perquè no quedin fitxers d'elements esborrats
mkdirSync(OUT, { recursive: true });
for (const nom of readdirSync(OUT)) {
  if (nom !== IMATGES) rmSync(`${OUT}/${nom}`, { recursive: true, force: true });
}
mkdirSync(`${OUT}/tecniques`, { recursive: true });
mkdirSync(`${OUT}/cinturons`, { recursive: true });

write('categories.json', db.categories);
write('poomsaes.json', db.poomsaes);
write('vocabulari.json', db.vocabulari);
write('nombres.json', db.nombres);

// Llistat de tècniques sense vídeo ni imatge: només es mostren al detall
write(
  'tecniques.json',
  db.tecniques.map(({ video, imatge, ...resta }) => resta),
);
for (const tecnica of db.tecniques) {
  write(`tecniques/${tecnica.id}.json`, tecnica);
}

// Llistat de cinturons lleuger; els requisits complets es demanen per id
write(
  'cinturons.json',
  db.cinturons.map(({ id, nom, tipus, ordre }) => ({ id, nom, tipus, ordre })),
);
for (const cinturo of db.cinturons) {
  write(`cinturons/${cinturo.id}.json`, cinturo);
}

console.log(`API generada a ${OUT}/ (${db.tecniques.length} tècniques)`);
