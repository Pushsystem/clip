"""Season 3 mix: procedural foley from out/events.json + dialogue (vo/) + score (out/score.wav, ducked ~7 dB under dialogue) + one ambience bed per world → out/mix.wav
Foley functions adapted from the library's Sci-Fi Sitcom Toon demo, plus new ones for this season.
Usage: $LIB/.venv/bin/python common/mix.py <episode folder>"""
import sys, os, json, numpy as np, soundfile as sf
LIB = os.environ.get('LIB', '/root/lemo-opuscar'); sys.path.insert(0, os.path.join(LIB, 'core', 'audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, click, clack, whoosh, pop, ding, thump, compress, limit, add
from scipy.ndimage import maximum_filter1d, uniform_filter1d
from scipy.signal import fftconvolve
D = os.path.abspath(sys.argv[1]); E = json.load(open(os.path.join(D, 'out', 'events.json'))); DUR = E['dur']; N = int(DUR * SR)
rng = np.random.default_rng(5)
def nz(d): return rng.standard_normal(len(t_(d)))
def brown_(d):
    w = np.cumsum(nz(d)); w -= np.linspace(w[0], w[-1], len(w)); return norm(hp(w, 20))
sfxb, vob, amb = np.zeros((N, 2)), np.zeros((N, 2)), np.zeros((N, 2))
def sweep(f0, f1, d, curve=1.0):
    tt = t_(d); f = f0 * (f1 / f0) ** ((tt / d) ** curve); return np.sin(2 * np.pi * np.cumsum(f) / SR)
def fade(x, a=.005, r=.02):
    n = len(x); x = x.copy(); A, R = min(n, int(a * SR)), min(n, int(r * SR)); x[:A] *= np.linspace(0, 1, A); x[n - R:] *= np.linspace(1, 0, R); return x
def bpsweep(x, f0, f1, q=.35):
    out = np.zeros_like(x); n = len(x)
    for i in range(0, n, 480):
        f = f0 * (f1 / f0) ** (i / n); s = bp(x[max(0, i - 2400):i + 480], f * (1 - q), min(f * (1 + q), 20000)); out[i:i + 480] = s[-len(out[i:i + 480]):]
    return out

# —— cartoon foley (all synthesized)——
def plip():
    d = .12; x = np.zeros(int(d * SR)); s = sweep(900, 2600, .05) * env_exp(.05, .02); x[:len(s)] += s; x += bp(nz(d), 2000, 6000) * env_exp(d, .01) * .2; return norm(x)
def squeak(): d = .09; tt = t_(d); return norm(np.sin(2 * np.pi * (2000 + 500 * np.sin(2 * np.pi * 30 * tt)) * tt) * np.sin(np.pi * tt / d))
def tic(): d = .04; return norm(np.sin(2 * np.pi * 3200 * t_(d)) * env_exp(d, .008))
def gulp(): d = .22; x = sweep(420, 110, d, .6) * env_exp(d, .07); x[:int(.01 * SR)] += bp(nz(.01), 500, 3000) * .8; return norm(lp(x, 1200))
def cloth(): d = .3; return norm(lp(nz(d), 1500) * np.sin(np.pi * t_(d) / d) ** 2)
def rclick(): x = click(.8); b = np.sin(2 * np.pi * 1320 * t_(.07)) * env_exp(.07, .03) * .5; y = np.zeros(int(.1 * SR)); y[:len(x)] += x; y[int(.02 * SR):int(.02 * SR) + len(b)] += b; return norm(y)
def portal_open():
    d = 1.5; tt = t_(d)
    boom = np.sin(2 * np.pi * np.cumsum(38 + 60 * np.exp(-tt / .12)) / SR) * env_exp(d, .45)
    down = bpsweep(nz(d), 6000, 300, .4) * env_exp(d, .5)
    swirl = np.sin(2 * np.pi * np.cumsum(260 + 500 * (tt / d) + 120 * np.sin(2 * np.pi * 7 * tt)) / SR) * np.sin(np.pi * np.minimum(tt / d, 1)) * .35
    sp = hp(nz(d), 5000) * (rng.random(len(tt)) > .997) * 4
    return norm(boom * 1.0 + down * .7 + swirl + lp(sp, 12000) * .3)
def portal_hum(d):
    tt = t_(d); lfo = np.sin(2 * np.pi * .9 * tt)
    x = np.sin(2 * np.pi * 55 * tt + 2 * np.sin(2 * np.pi * 3 * tt)) * .6 + np.sin(2 * np.pi * 110.7 * tt) * .25 + bp(nz(d), 300, 900) * (.5 + .3 * lfo) * .5
    x += np.sin(2 * np.pi * np.cumsum(420 + 60 * lfo) / SR) * .08
    return fade(norm(x), .3, .4)
def portal_close(): d = .5; tt = t_(d); x = bpsweep(nz(d), 300, 3000, .4)[::-1] * np.linspace(0, 1, len(tt)) ** 2; x[-int(.12 * SR):] += thump(1, 60)[:int(.12 * SR)]; return norm(np.concatenate([x, thump(1, 55) * .8]))
def portal_whoosh(): d = .4; x = bpsweep(nz(d), 400, 4000, .3) * np.sin(np.pi * t_(d) / d) ** 2; return norm(x + np.sin(2 * np.pi * np.cumsum(np.linspace(200, 900, len(x))) / SR) * np.sin(np.pi * t_(d) / d) * .3)
def suck(): d = .35; x = bpsweep(nz(d), 3000, 250, .4) * np.linspace(.3, 1, int(d * SR)); return norm(np.concatenate([x, pop(.8)[:int(.12 * SR)] * .6]))
def whoosh_big(): return whoosh(.45)
def boing(): d = .7; tt = t_(d); f = 180 * (1 + .35 * np.sin(2 * np.pi * 16 * tt) * np.exp(-tt / .25)) * (1 + .6 * np.exp(-tt / .04)); return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(d, .22))
def thud(): return norm(thump(1, 70) + np.pad(lp(nz(.15), 1200) * env_exp(.15, .03), (0, int(.2 * SR))))
def bubble(f0=300, f1=900, d=.07): return sweep(f0, f1, d, .8) * np.sin(np.pi * t_(d) / d)
def gurgle():
    out = np.zeros(int(.8 * SR))
    for k in range(9): b = bubble(150 + rng.random() * 200, 400 + rng.random() * 400, .05 + rng.random() * .05); s = int(rng.random() * .7 * SR); out[s:s + len(b)] += b[:len(out) - s]
    return norm(lp(out, 2000))
def glorp():
    d = .5; tt = t_(d); f = 260 + 500 * np.sin(np.pi * tt / d)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 + .6 * np.sin(2 * np.pi * 28 * tt)) * np.sin(np.pi * tt / d)
    return norm(lp(x, 1800) + gurgle()[:len(x)] * .5)
def slide(): d = .45; tt = t_(d); return norm(bp(nz(d), 500, 2500) * (.6 + .4 * np.sin(2 * np.pi * 22 * tt)) * np.sin(np.pi * tt / d))
def squish(): d = .18; return norm(bpsweep(nz(d), 600, 2500, .5) * env_exp(d, .05))
def wetblink(): d = .09; x = bp(nz(d), 700, 3000) * env_exp(d, .015); x[:int(.03 * SR)] += bubble(500, 1500, .03) * .6; return norm(x)
def slurp(d): tt = t_(d); am = (rng.random(len(tt)) > .9992).astype(float); am = uniform_filter1d(maximum_filter1d(am, int(.015 * SR)), int(.01 * SR)); return fade(norm(bp(nz(d), 900, 3200) * (.25 + am * 2) * np.sin(np.pi * tt / d) ** .5), .02, .05)
def page(): d = .22; tt = t_(d); return norm(hp(nz(d), 2500) * (rng.random(len(tt)) > .6) * np.sin(np.pi * tt / d))
def lick(): d = .3; return norm(bpsweep(nz(d), 1200, 400, .5) * np.sin(np.pi * t_(d) / d))
def chomp(): x = np.zeros(int(.3 * SR)); a = clack(1.4); b = clack(1.2); x[:len(a)] += a; x[int(.07 * SR):int(.07 * SR) + len(b)] += b; x[:int(.15 * SR)] += lp(nz(.15), 3000) * env_exp(.15, .03) * .5; return norm(x)
def coo():
    d = .75; tt = t_(d); f = 330 + 90 * np.sin(np.pi * np.minimum(tt / .5, 1)) - 60 * (tt > .5)
    return norm(lp(np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 + .4 * np.sin(2 * np.pi * 24 * tt)) * np.sin(np.pi * tt / d), 1200))
def swish(): d = .2; return norm(bp(nz(d), 1500, 6000) * np.sin(np.pi * t_(d) / d) ** 2)
def shopbell(): a = ding(1); y = np.zeros(len(a) + int(.14 * SR)); y[:len(a)] += a; y[int(.14 * SR):] += ding(.7); return norm(y)
def cupset(): return norm(thump(.8, 140)[:int(.15 * SR)] + np.pad(click(.6), (0, int(.15 * SR) - len(click(.6)))))
def bloop(): return norm(bubble(280, 950, .08))
def blip(): d = .05; return norm(np.sin(2 * np.pi * 1700 * t_(d)) * np.sin(np.pi * t_(d) / d))
def wheee(d):
    tt = t_(d); f = 900 + 700 * np.sin(np.pi * tt / d) + 50 * np.sin(2 * np.pi * 9 * tt)
    return fade(norm(np.sin(2 * np.pi * np.cumsum(f) / SR) + .3 * np.sin(4 * np.pi * np.cumsum(f) / SR)) * np.sin(np.pi * tt / d) ** .3, .02, .08)
def gulp_portal(): return norm(np.concatenate([gulp(), pop(.7)[:int(.1 * SR)]]))
def slam():
    d = 1.0; tt = t_(d)
    boom = np.sin(2 * np.pi * np.cumsum(40 + 90 * np.exp(-tt / .05)) / SR) * env_exp(d, .3)
    crack = bp(nz(d), 1000, 7000) * env_exp(d, .05)
    splat = lp(nz(d), 1500) * env_exp(d, .12) * (1 + .5 * np.sin(2 * np.pi * 30 * tt))
    return norm(boom + crack * .6 + splat * .5)
# —— new for season 3 ——
def fizz(): d = .6; tt = t_(d); return norm(hp(nz(d), 3000) * (rng.random(len(tt)) > .97) * np.exp(-tt / .25) * 3 + bp(nz(d), 800, 3000) * np.exp(-tt / .08) * .5)
def chime(): x = np.zeros(int(.9 * SR)); [add_mono(x, np.sin(2 * np.pi * f * t_(.7)) * env_exp(.7, .25), i * .07) for i, f in enumerate([1318, 1568, 2093])]; return norm(x)
def add_mono(buf, x, at): s = int(at * SR); e = min(len(buf), s + len(x)); buf[s:e] += x[:e - s]
def firework():
    d = 1.4; tt = t_(d); wh = np.sin(2 * np.pi * np.cumsum(np.linspace(1800, 600, int(.5 * SR))) / SR) * np.linspace(.2, 1, int(.5 * SR)) * .3
    x = np.zeros(len(tt)); x[:len(wh)] += wh; s = int(.5 * SR); n6 = int(.6 * SR); th = thump(1, 60)[:n6]; th = np.pad(th, (0, n6 - len(th))); b = th + (bp(nz(.6), 500, 6000) * env_exp(.6, .12))[:n6] * .8; x[s:s + len(b)] += b[:len(x) - s]
    cr = hp(nz(d - .6), 4000) * (rng.random(int((d - .6) * SR)) > .995) * 3 * np.exp(-t_(d - .6) / .4); x[s + int(.1 * SR):s + int(.1 * SR) + len(cr)] += cr[:len(x) - s - int(.1 * SR)]
    return norm(x)
def splash(): d = .6; return norm(bp(nz(d), 400, 5000) * env_exp(d, .15) + lp(nz(d), 600) * env_exp(d, .05))
def sizzle(): d = .8; tt = t_(d); return norm(hp(nz(d), 3500) * (.5 + .5 * (rng.random(len(tt)) > .7)) * np.sin(np.pi * tt / d))
def brr(): d = .5; tt = t_(d); return norm(np.sin(2 * np.pi * 180 * tt) * (np.sin(2 * np.pi * 28 * tt) > 0) * np.sin(np.pi * tt / d) * .6 + bp(nz(d), 2000, 7000) * .2)
def snip(): return norm(clack(1.8) + click(1.5, .5)[:len(clack(1.8))] if len(click(1.5, .5)) >= len(clack(1.8)) else clack(1.8))
def shutter(): d = .7; tt = t_(d); x = bp(nz(d), 300, 2500) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 30 * tt))) * np.linspace(1, .6, len(tt)); x[-int(.15 * SR):] += thump(1, 90)[:int(.15 * SR)]; return norm(x)
def scribble(d=.8): tt = t_(d); return norm(bp(nz(d), 1500, 6000) * (.4 + .6 * np.abs(np.sin(2 * np.pi * 7 * tt))) * np.sin(np.pi * tt / d) ** .4)
def heartbeat2(): x = np.zeros(int(.7 * SR)); a = thump(1, 55)[:int(.25 * SR)]; x[:len(a)] += a; x[int(.22 * SR):int(.22 * SR) + len(a)] += a * .7; return norm(x)
def squeakToy(): d = .25; tt = t_(d); return norm(np.sin(2 * np.pi * np.cumsum(900 + 600 * np.sin(np.pi * tt / d)) / SR) * np.sin(np.pi * tt / d))
def doorbell(): a = ding(1); y = np.zeros(len(a) + int(.3 * SR)); y[:len(a)] += a; b = ding(.8); y[int(.3 * SR):int(.3 * SR) + len(b)] += b * .8; return norm(y)
def rocket(): d = 1.0; return norm(lp(nz(d), 900) * np.sin(np.pi * t_(d) / d) + bp(nz(d), 2000, 5000) * .2)
def kazoo(): d = .45; tt = t_(d); f = np.where(tt < .18, 440, 349); x = np.sign(np.sin(2 * np.pi * np.cumsum(f * (1 + .02 * np.sin(2 * np.pi * 7 * tt))) / SR)); return norm(bp(x, 300, 3000) * np.sin(np.pi * tt / d) ** .3)
def rewind(): d = .7; tt = t_(d); return norm(np.sin(2 * np.pi * np.cumsum(np.linspace(1200, 200, len(tt)) * (1 + .3 * np.sin(2 * np.pi * 18 * tt))) / SR) * .5 + bp(nz(d), 800, 4000) * .3)
FX = {'plip': (plip, .5), 'squeak': (squeak, .12), 'tic': (tic, .18), 'gulp': (gulp, .5), 'cloth': (cloth, .15), 'click': (rclick, .45),
      'portalOpen': (portal_open, .7), 'portalClose': (portal_close, .5), 'portalWhoosh': (portal_whoosh, .45), 'suck': (suck, .4), 'whooshBig': (whoosh_big, .45),
      'pop': (lambda: pop(1), .35), 'boing': (boing, .4), 'thud': (thud, .5), 'gurgle': (gurgle, .3), 'glorp': (glorp, .55), 'squish': (squish, .35),
      'wetblink': (wetblink, .5), 'page': (page, .25), 'chomp': (chomp, .5), 'swish': (swish, .3), 'bloop': (bloop, .45), 'blip': (blip, .22),
      'whoosh': (lambda: whoosh(.35), .4), 'slam': (slam, .6), 'fizz': (fizz, .45), 'chime': (chime, .3), 'firework': (firework, .55), 'splash': (splash, .4),
      'sizzle': (sizzle, .3), 'brr': (brr, .3), 'shutter': (shutter, .45), 'scribble': (scribble, .3), 'heartbeat': (heartbeat2, .55), 'squeakToy': (squeakToy, .3),
      'doorbell': (doorbell, .35), 'rocket': (rocket, .35), 'kazoo': (kazoo, .3), 'rewind': (rewind, .4), 'shopbell': (shopbell, .3), 'coo': (coo, .4), 'lick': (lick, .3)}
for e in E['ev']:
    ty, t, v = e['type'], e['t'], e.get('v', 1.0)
    if ty in FX: f, gdb = FX[ty]; add(sfxb, f() * v, t, gdb, float(rng.uniform(-.2, .2)))
    elif ty == 'portalHum': add(sfxb, portal_hum(e['d']) * v, t, .14)
    elif ty == 'wheee': add(sfxb, wheee(e['d']) * v, t, .2)

# —— ambience ——
def amb_home(d):
    tt = t_(d); hum = (np.sin(2 * np.pi * 100 * tt) + .4 * np.sin(2 * np.pi * 200 * tt)) * .008 + lp(brown_(d), 300) * .025
    for k in range(int(d)): s = int(k * SR); tk = hp(nz(.025), 2500) * env_exp(.025, .003) * (.05 if k % 2 else .04); hum[s:s + len(tk)] += tk[:len(hum) - s]
    return hum
def amb_wet(d):
    out = lp(brown_(d), 500) * .03
    for k in range(int(d * 5)): b = bubble(200 + rng.random() * 300, 500 + rng.random() * 500, .06) * .05; s = int(rng.random() * max(.01, d - .1) * SR); out[s:s + len(b)] += b[:len(out) - s]
    return out
def amb_wind(d): return lp(brown_(d), 700) * .045
def amb_space(d): tt = t_(d); return np.sin(2 * np.pi * 55 * tt + 2 * np.sin(2 * np.pi * .3 * tt)) * .012 + lp(brown_(d), 200) * .02
def amb_crowd(d):
    tt = t_(d); x = np.zeros_like(tt)
    for k in range(5): am = uniform_filter1d((rng.random(len(tt)) > .9995).astype(float), int(.25 * SR)) * 60; x += bp(nz(d), 300 + k * 90, 900 + k * 150) * np.clip(am, 0, 1)
    return norm(x) * .03 + lp(brown_(d), 400) * .02
AMB = {'home': amb_home, 'jungle': amb_wet, 'water': amb_wet, 'space': amb_space, 'mirror': amb_crowd, 'noodle': amb_crowd, 'party': amb_crowd}
for e in E['ev']:
    if e['type'] != 'amb' or e['d'] < .05: continue
    add(amb, fade(AMB.get(e['w'], amb_wind)(e['d']), .03, .05), e['t'], 1.0)

# —— dialogue ——
PAN = {'B': -.1, 'T': .12, 'M': .1, 'B2': .05}; GAIN = {'B': 1.0, 'T': .9, 'M': .95, 'B2': .95}
for e in E['ev']:
    if e['type'] != 'vo': continue
    y, sr = sf.read(os.path.join(D, 'vo', e['id'] + '.wav'))
    y = compress(y / np.abs(y).max(), .28, 3.2); y = y / (np.sqrt((y ** 2).mean()) + 1e-9) * .12
    add(vob, y, e['t'], GAIN[e['who']], PAN[e['who']])
er = np.zeros(int(.09 * SR)); er[0] = 1
for dly, gdb in [(.011, .22), (.019, .16), (.031, .1), (.047, .07), (.067, .04)]: er[int(dly * SR)] += gdb
vob = np.stack([fftconvolve(vob[:, c], er)[:N] for c in range(2)], 1)

mus, _ = sf.read(os.path.join(D, 'out', 'score.wav'))
mus = mus[:N] if len(mus) >= N else np.pad(mus, ((0, N - len(mus)), (0, 0)))
act = (np.abs(vob).max(1) > .01).astype(float)
duck = 1 - .55 * np.clip(uniform_filter1d(maximum_filter1d(act, int(.3 * SR)), int(.15 * SR)), 0, 1)
mix = mus * .45 * duck[:, None] + sfxb * .8 + vob * 1.0 + amb * .9
for c in range(2): mix[:, c] = limit(mix[:, c], .95)
sf.write(os.path.join(D, 'out', 'mix.wav'), mix.astype(np.float32), SR)
def rms_db(x): return 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
print('mix peak %.3f | voice %.1f  music %.1f  sfx %.1f  amb %.1f dB' % (np.abs(mix).max(), rms_db(vob), rms_db(mus * .45 * duck[:, None]), rms_db(sfxb * .8), rms_db(amb)))
