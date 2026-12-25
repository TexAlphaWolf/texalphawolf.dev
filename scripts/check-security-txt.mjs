// Controlla la scadenza di security.txt (RFC 9116, campo Expires obbligatorio).
// Fallisce se mancano meno di 30 giorni, avvisa sotto i 60.
import { readFileSync } from 'node:fs';

const file = process.argv[2] || 'public/.well-known/security.txt';
const m = readFileSync(file, 'utf8').match(/^Expires:\s*(\S+)/m);
if (!m) { console.error(`✗ ${file}: manca il campo Expires`); process.exit(1); }
const exp = new Date(m[1]);
if (Number.isNaN(exp.getTime())) { console.error(`✗ ${file}: data Expires non valida (${m[1]})`); process.exit(1); }
const days = Math.floor((exp - Date.now()) / 86400000);
if (days < 30) {
  console.error(`✗ security.txt scade tra ${days} giorni (${m[1]}): aggiorna Expires in ${file}, al massimo un anno avanti.`);
  process.exit(1);
}
if (days < 60) console.warn(`! security.txt scade tra ${days} giorni: aggiornalo presto.`);
else console.log(`✓ security.txt valido ancora ${days} giorni (scade il ${m[1].slice(0, 10)}).`);
