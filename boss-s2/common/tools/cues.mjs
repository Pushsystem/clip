// Caption cues from an episode's own timeline (same rule as SUBS in common/core.js): node common/tools/cues.mjs <episode> > out/cues.json
import fs from 'fs'; import path from 'path';
const HERE = path.resolve(process.argv[2] || '.');
const src = fs.readFileSync(path.join(HERE, 'ep.js'), 'utf8');
const VO = Function('return ' + src.match(/VO = (\{[^}]*\})/)[1])();
const DUR = +(src.match(/DUR = ([\d.]+)/) || [0, 30])[1];
const durs = JSON.parse(fs.readFileSync(path.join(HERE, 'vo/dur.json')));
const LINES = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(HERE, 'vo/lines.json'))).map(l => [l.id, l.text]));
const ids = Object.keys(VO);
process.stdout.write(JSON.stringify(ids.map((id, i) => { const t0 = VO[id], d = durs[id] || 2, nx = i + 1 < ids.length ? VO[ids[i + 1]] - .12 : DUR - .3; return { t0: t0 - .05, t1: Math.min(nx, t0 + Math.max(1.85, d + .6)), text: LINES[id] }; }), null, 1));
