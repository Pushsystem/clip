// Caption cues from the film's own timeline (same rule as SUBS in main.js, which burns them in): node tools/cues.mjs > out/cues.json
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const HERE = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const src = fs.readFileSync(path.join(HERE, 'main.js'), 'utf8');
const VO = Function('return ' + src.match(/const VO = (\{[^}]*\})/)[1])();
const DUR = +src.match(/const DUR = ([\d.]+)/)[1];
const durs = JSON.parse(fs.readFileSync(path.join(HERE, 'vo/dur.json')));
const LINES = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(HERE, 'vo/lines.json'))).map(l => [l.id, l.text]));
const ids = Object.keys(VO);
const cues = ids.map((id, i) => { const t0 = VO[id], d = durs[id] || 2, nx = i + 1 < ids.length ? VO[ids[i + 1]] - .12 : DUR - .3; return { t0: t0 - .05, t1: Math.min(nx, t0 + Math.max(1.85, d + .6)), text: LINES[id] }; });
process.stdout.write(JSON.stringify(cues, null, 1));
