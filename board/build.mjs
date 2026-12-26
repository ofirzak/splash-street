// Copies game/ to dist/ as real files. Models are packed as .json, because some hosts refuse to serve .glb files.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), game = process.argv[2] || path.join(root, 'game'), dist = process.argv[3] || path.join(root, 'dist'), dir = path.join(dist, 'models');
fs.rmSync(dist, { recursive: true, force: true }); fs.mkdirSync(dist, { recursive: true }); for (const n of fs.readdirSync(game)) fs.cpSync(fs.realpathSync(path.join(game, n)), path.join(dist, n), { recursive: true }); /* realpath: game/src is a link */ fs.rmSync(path.join(dir, 'README.md'), { force: true });
const f = path.join(dir, 'models.json'), list = JSON.parse(fs.readFileSync(f)), used = new Set(list.models.map(m => m.file));
for (const file of used) fs.writeFileSync(path.join(dir, file + '.json'), JSON.stringify({ glb: fs.readFileSync(path.join(dir, file)).toString('base64') }));
for (const n of fs.readdirSync(dir)) if (n.endsWith('.glb')) fs.rmSync(path.join(dir, n));
for (const m of list.models) m.file += '.json'; fs.writeFileSync(f, JSON.stringify(list, null, 1));
