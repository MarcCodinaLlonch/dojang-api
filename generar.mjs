// Genera els fitxers estàtics de l'API a partir de db.json.
// Ús: node generar.mjs   (crea/actualitza la carpeta api/)
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const db = JSON.parse(readFileSync('db.json', 'utf-8'));
const OUT = 'api';

function write(path, data) {
  writeFileSync(`${OUT}/${path}`, JSON.stringify(data));
}

// Es regenera tot de zero perquè no quedin fitxers d'elements esborrats
rmSync(OUT, { recursive: true, force: true });
mkdirSync(`${OUT}/tecniques`, { recursive: true });
mkdirSync(`${OUT}/cinturons`, { recursive: true });

write('categories.json', db.categories);
write('poomsaes.json', db.poomsaes);
write('vocabulari.json', db.vocabulari);
write('nombres.json', db.nombres);

// Llistat de tècniques sense el camp de vídeo: només es demana al detall
write(
  'tecniques.json',
  db.tecniques.map(({ video, ...resta }) => resta),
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
