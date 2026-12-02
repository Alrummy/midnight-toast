const fs = require('node:fs');
const path = require('node:path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, 'entry.txt'),
  // A midnight snack that turns pantry staples into a tiny luxury.
  'Midnight Miso-Honey Toast. Start: 1 thick slice of sourdough. You need just four pantry staples: butter, white miso, honey, sesame seeds. 1) Toast the sourdough until deep gold, crackling at the edges. 2) While it is hot, spread a thin layer of butter, then a teaspoon of miso whisked with a teaspoon of honey. 3) Scatter sesame seeds and slide it back under the broiler for 30 seconds until the glaze bubbles and caramelises. Salty-sweet, nutty, crunchy outside and chewy inside — ready in 4 minutes, with no pan to wash.\n',
  'utf8'
);
