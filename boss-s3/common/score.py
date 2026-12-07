"""Season 3 score, synthesized in numpy from an episode's cue list (out/events.json): theremin lead over analog bass, square arpeggio and a retro
drum machine for the theme; one genre cue per world (surf, polka, toy-piano lullaby, bossa, brushed swing), montage stingers, panic tremolo,
a warm Rhodes for the romantic beats, and the end-card button. Instruments adapted from the library's Sci-Fi Sitcom Toon demo.
Usage: $LIB/.venv/bin/python common/score.py <episode folder>  → out/score.wav"""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
D = os.path.abspath(sys.argv[1]); E = json.load(open(os.path.join(D, 'out', 'events.json'))); DUR = E['dur']
CUES = [e for e in E['ev'] if e['type'] == 'cue']
SR = 48000; N = int(DUR * SR) + SR; BEAT = .5
rng = np.random.default_rng(11)
# ———————————————— basics ————————————————
def tt(d): return np.arange(int(round(d * SR))) / SR
def mf(m): return 440 * 2 ** ((m - 69) / 12)
NOTE = {'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'D#': 3, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'Gb': 6, 'G': 7, 'G#': 8, 'Ab': 8, 'A': 9, 'A#': 10, 'Bb': 10, 'B': 11}
def M(s):   # 'D5' → 74
    n, o = (s[:2], s[2:]) if len(s) > 2 and s[1] in '#b' else (s[:1], s[1:]); return 12 * (int(o) + 1) + NOTE[n]
def lp(x, f, o=2): return sosfilt(butter(o, min(f, SR * .45), 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)
def adsr(n, a=.005, d=.1, s=.6, r=.1, hold=None):
    e = np.zeros(n); A, D, R = int(a * SR), int(d * SR), int(r * SR); H = n - R if hold is None else int(hold * SR)
    H = max(H, 1); i = np.arange(n)
    e = np.where(i < A, i / max(A, 1), np.where(i < A + D, 1 - (1 - s) * (i - A) / max(D, 1), s))
    rel = np.clip(1 - (i - H) / max(R, 1), 0, 1); e = np.where(i >= H, e[min(H, n - 1)] * rel, e)
    return e
def saw(ph): return 2 * (ph % 1) - 1
def sq(ph, w=.5): return np.where(ph % 1 < w, 1., -1.)
def tri(ph): return 2 * np.abs(2 * (ph % 1) - 1) - 1

class Bus:
    def __init__(s, name): s.name = name; s.b = np.zeros((N, 2))
    def add(s, x, at, g=1., pan=0.):
        st = int(round(at * SR))
        if x.ndim == 1: l, r = np.cos((pan + 1) * np.pi / 4) * 1.414, np.sin((pan + 1) * np.pi / 4) * 1.414; x = np.stack([x * l, x * r], 1)
        if st < 0: x = x[-st:]; st = 0
        e = min(N, st + len(x));
        if e > st: s.b[st:e] += x[:e - st] * g
    def cut(s, t0, t1, fade=.008):   # silence a range (hard cut)
        a, b = int(t0 * SR), int(t1 * SR); f = int(fade * SR)
        s.b[a:b] = 0
        if a - f > 0: s.b[a - f:a] *= np.linspace(1, 0, f)[:, None]
BUS = {k: Bus(k) for k in ['drums', 'bass', 'lead', 'harm', 'fx']}

# ———————————————— instruments ————————————————
def theremin(notes, glide=.07, vib=.32, rate=5.7, bright=.14, v=1.):
    """notes: [(t, dur, midi)] played legato; returns (start, signal)"""
    t0 = notes[0][0]; t1 = max(t + d for t, d, _ in notes) + .25; n = int((t1 - t0) * SR)
    target = np.full(n, float(notes[0][2])); amp = np.zeros(n)
    for t, d, m in notes:
        a, b = int((t - t0) * SR), int((t + d - t0) * SR); target[a:] = m
        env = adsr(b - a + int(.12 * SR), .035, .08, .85, .12, hold=d); amp[a:a + len(env)] = np.maximum(amp[a:a + len(env)], env[:n - a])
    k = 1 - np.exp(-1 / (glide * SR))
    from scipy.signal import lfilter
    mid = lfilter([k], [1, -(1 - k)], target, zi=[target[0] * (1 - k)])[0]
    # vibrato fades in 150 ms after each note starts
    vib_env = np.zeros(n)
    for t, d, m in notes:
        a = int((t - t0) * SR); L = int((d + .12) * SR); w = np.clip((np.arange(L) / SR - .15) / .25, 0, 1); vib_env[a:a + L] = np.maximum(vib_env[a:a + L], w[:n - a])
    ph_v = np.arange(n) / SR * rate * 2 * np.pi
    f = mf(mid + vib * vib_env * np.sin(ph_v)); ph = np.cumsum(f) / SR
    x = np.sin(2 * np.pi * ph) + bright * np.sin(4 * np.pi * ph) + .05 * np.sin(6 * np.pi * ph)
    return t0, lp(x * amp, 5000) * v
def bass(t, d, m, v=1., cut=900):
    n = int((d + .06) * SR); ph = np.cumsum(np.full(n, mf(m))) / SR
    x = .7 * saw(ph) + .6 * np.sin(2 * np.pi * ph * .5 * 2) ; e = adsr(n, .004, .15, .55, .05, hold=d)
    fe = cut * (.35 + .65 * np.exp(-np.arange(n) / SR / .12))
    y = np.zeros(n); seg = 256
    for i in range(0, n, seg): y[i:i + seg] = lp(x[max(0, i - 2048):i + seg], fe[i])[-len(x[i:i + seg]):]
    return y * e * v
def pluck(t, d, m, v=1., w=.3, cut=3200):
    n = int((d + .15) * SR); ph = np.cumsum(np.full(n, mf(m))) / SR
    return lp(sq(ph, w) * adsr(n, .002, .09, .25, .1, hold=d), cut) * v
def pad(d, ms, v=1., cut=1600, att=.3):
    n = int((d + .6) * SR); x = np.zeros(n)
    for m in ms:
        for dt in (-.08, 0, .09):
            ph = np.cumsum(np.full(n, mf(m + dt))) / SR + rng.random(); x += saw(ph)
    return lp(x / len(ms) / 3, cut, 2) * adsr(n, att, .3, .8, .5, hold=d) * v
def rhodes(d, m, v=1.):
    n = int((d + .8) * SR); tn = np.arange(n) / SR; f = mf(m)
    x = np.sin(2 * np.pi * f * tn) * np.exp(-tn / 1.6) + .35 * np.sin(2 * np.pi * f * 2 * tn) * np.exp(-tn / .35) + .12 * np.sin(2 * np.pi * f * 7.1 * tn) * np.exp(-tn / .04)
    return x * (1 + .15 * np.sin(2 * np.pi * 4.5 * tn)) * adsr(n, .003, .2, 1, .3, hold=d) * v
def vibes(d, m, v=1.):
    n = int(1.6 * SR); tn = np.arange(n) / SR; f = mf(m)
    x = np.sin(2 * np.pi * f * tn) * np.exp(-tn / .9) + .3 * np.sin(2 * np.pi * f * 4 * tn) * np.exp(-tn / .2) + .1 * np.sin(2 * np.pi * f * 10 * tn) * np.exp(-tn / .05)
    return x * (1 + .35 * np.sin(2 * np.pi * 5.5 * tn)) * v
def xylo(m, v=1.):
    n = int(.5 * SR); tn = np.arange(n) / SR; f = mf(m)
    return (np.sin(2 * np.pi * f * tn) * np.exp(-tn / .18) + .4 * np.sin(2 * np.pi * f * 3.93 * tn) * np.exp(-tn / .05) + .2 * hp(rng.standard_normal(n), 3000) * np.exp(-tn / .004)) * v
def ks(m, d=1.2, v=1., bright=.5):   # Karplus-Strong nylon string
    n = int(d * SR); f = mf(m); L = int(SR / f); buf = lp(rng.standard_normal(L), 2000 + 4000 * bright); out = np.zeros(n)
    for i in range(n): out[i] = buf[i % L]; buf[i % L] = .5 * (buf[i % L] + buf[(i + 1) % L]) * .996
    return out * v
def tuba(t, d, m, v=1.):
    n = int((d + .08) * SR); tn = np.arange(n) / SR; f = mf(m) * (1 - .06 * np.exp(-tn / .03))
    ph = np.cumsum(f) / SR; x = saw(ph) + .5 * np.sin(2 * np.pi * ph)
    return lp(x, 700) * adsr(n, .02, .1, .7, .06, hold=d) * v
def wobble_lead(notes, v=1.):   # jelly wobble lead: wide, fast vibrato
    return theremin(notes, glide=.04, vib=.7, rate=7.5, bright=.35, v=v)
def brass(d, ms, v=1.):
    n = int((d + .2) * SR); x = np.zeros(n)
    for m in ms:
        for dt in (-.1, .1): ph = np.cumsum(np.full(n, mf(m + dt))) / SR + rng.random(); x += saw(ph)
    e = adsr(n, .01, .15, .5, .15, hold=d); fe = 400 + 3200 * np.exp(-np.arange(n) / SR / .15)
    y = np.zeros(n)
    for i in range(0, n, 256): y[i:i + 256] = lp(x[max(0, i - 2048):i + 256], fe[i])[-len(x[i:i + 256]):]
    return y * e * v / len(ms)
def strings_trem(d, ms, v=1., rise=0):
    n = int(d * SR); x = np.zeros(n); tn = np.arange(n) / SR
    for m in ms:
        for dt in (-.12, 0, .12): ph = np.cumsum(mf(m + dt + rise * tn / d)) / SR + rng.random(); x += saw(ph)
    return lp(x, 2600) * (.55 + .45 * np.sin(2 * np.pi * 13 * tn)) * adsr(n, .08, .1, 1, .02, hold=d - .02) * v / len(ms)
# Drums
def kick(v=1.):
    n = int(.4 * SR); tn = np.arange(n) / SR; f = 45 + 95 * np.exp(-tn / .04)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tn / .18) + .3 * hp(rng.standard_normal(n), 2000) * np.exp(-tn / .003)) * v
def snare(v=1.):
    n = int(.3 * SR); tn = np.arange(n) / SR
    return (bp(rng.standard_normal(n), 1200, 7000) * np.exp(-tn / .07) * .8 + np.sin(2 * np.pi * 190 * tn) * np.exp(-tn / .04) * .6) * v
def hat(v=1., open_=False):
    n = int((.25 if open_ else .06) * SR); tn = np.arange(n) / SR
    return lp(hp(rng.standard_normal(n), 6500), 12000) * np.exp(-tn / (.08 if open_ else .012)) * v
def clap(v=1.):
    n = int(.25 * SR); tn = np.arange(n) / SR; e = sum(np.exp(-np.maximum(tn - k * .011, 0) / .006) * (tn >= k * .011) for k in range(3)) + .5 * np.exp(-tn / .08)
    return bp(rng.standard_normal(n), 900, 5000) * e * v
def crash(v=1., d=2.2):
    n = int(d * SR); tn = np.arange(n) / SR
    x = lp(hp(rng.standard_normal(n), 3500), 11000) * np.exp(-tn / .7) + .25 * sum(np.sin(2 * np.pi * f * tn) for f in (2523, 3811, 5123, 6579)) / 4 * np.exp(-tn / .4)
    return hp(x, 2500) * v
def tom(m=45, v=1.):
    n = int(.5 * SR); tn = np.arange(n) / SR; f = mf(m) * (1 + .5 * np.exp(-tn / .05))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tn / .2) * v
def brush(v=1., d=.18):
    n = int(d * SR); tn = np.arange(n) / SR
    return bp(rng.standard_normal(n), 2500, 9000) * np.sin(np.pi * tn / d) ** 1.5 * v
def ride(v=1.):
    n = int(.9 * SR); tn = np.arange(n) / SR
    x = bp(rng.standard_normal(n), 3000, 9000) * np.exp(-tn / .3) * .8 + .12 * sum(np.sin(2 * np.pi * f * tn + 3 * np.sin(2 * np.pi * f * 1.41 * tn)) for f in (3150, 4870)) / 2 * np.exp(-tn / .25) + lp(hp(rng.standard_normal(n), 5000), 10000) * np.exp(-tn / .02) * .6
    return hp(x, 2500) * v
def rim(v=1.):
    n = int(.08 * SR); tn = np.arange(n) / SR
    return (np.sin(2 * np.pi * 1700 * tn) * np.exp(-tn / .012) + bp(rng.standard_normal(n), 2000, 6000) * np.exp(-tn / .004)) * v
def shaker(v=1.):
    n = int(.09 * SR); tn = np.arange(n) / SR
    return lp(hp(rng.standard_normal(n), 4500), 10000) * np.sin(np.pi * tn / .09) ** 2 * v
def noise_riser(d, v=1.):
    n = int(d * SR); x = rng.standard_normal(n); y = np.zeros(n)
    for i in range(0, n, 512):
        f = 300 * (8000 / 300) ** (i / n); y[i:i + 512] = bp(x[max(0, i - 4096):i + 512], f * .7, min(f * 1.4, 20000))[-len(x[i:i + 512]):]
    return y * (np.arange(n) / n) ** 2 * v
def rev_swell(d, ms, v=1.):
    x = pad(d, ms, 1, 3000, .02)[:int(d * SR)]; e = (np.arange(len(x)) / len(x)) ** 3; return x * e * v

# Beat helpers
def at(cue, beat): return CUE[cue]['t0'] + beat * BEAT
def swing(b, amt=.16): return b + (amt if (b * 2) % 2 == 1 else 0)
Dr, Ld, Hm, Fx, Bs = BUS['drums'], BUS['lead'], BUS['harm'], BUS['fx'], BUS['bass']
def endcut(c, tail=.12):
    for b in BUS.values(): b.cut(c['t1'] - .01, c['t1'] + tail * 0 + 3.0, tail) if c.get('hard') else None
CHD = [([M('D3'), M('F3'), M('A3')], M('D2')), ([M('Bb2'), M('D3'), M('F3')], M('Bb1')), ([M('G2'), M('Bb2'), M('D3')], M('G1')), ([M('A2'), M('C#3'), M('E3'), M('G3')], M('A1'))]
THEME = [(0, 1, 'D5'), (1, .5, 'A4'), (1.5, .5, 'Bb4'), (2, 1, 'F5'), (3, 1, 'E5'), (4, .5, 'D5'), (4.5, .5, 'C#5'), (5, .75, 'D5'), (5.75, 1.25, 'A4'),
         (8, 1, 'D5'), (9, .5, 'F5'), (9.5, .5, 'G5'), (10, 1, 'A5'), (11, 1, 'F5'), (12, 1.5, 'E5'), (13.5, .5, 'C#5'), (14, 2, 'D5')]
def band(t0, t1, g=1., drums=True, arp=True):
    nb = int(np.ceil((t1 - t0) / (4 * BEAT)))
    for bi in range(nb):
        ch, root = CHD[bi % 4]; tb = t0 + bi * 4 * BEAT
        for k in range(8):
            if tb + k * BEAT / 2 >= t1: break
            Bs.add(bass(0, .22, [root, root, root + 7, root + 12, root, root, root + 7, root + 10][k] + 12, 1., 1100), tb + k * BEAT / 2, .5 * g)
        if arp:
            for k in range(16):
                if tb + k * BEAT / 4 >= t1: break
                Hm.add(pluck(0, .09, (ch + [ch[0] + 12])[k % 4] + 24, 1., .25, 3000), tb + k * BEAT / 4, .1 * g, pan=.35 * (1 if k % 2 else -1))
        if drums:
            for k in range(4):
                tk = tb + k * BEAT
                if tk >= t1: break
                if k in (0, 2): Dr.add(kick(1), tk, .8 * g)
                else: Dr.add(snare(1), tk, .4 * g); Dr.add(clap(1), tk, .2 * g)
            for k in range(8):
                if tb + k * BEAT / 2 < t1: Dr.add(hat(1), tb + k * BEAT / 2, (.2 if k % 2 else .12) * g, pan=.3)
def melody(t0, t1, notes, g=1., oct_=0, fn=None):
    ns = [(t0 + b * BEAT, d * BEAT - .02, M(n) + oct_) for b, d, n in notes if t0 + b * BEAT < t1 - .1]
    if not ns: return
    s, x = (fn or theremin)(ns); Ld.add(x, s, .45 * g, pan=-.1)
def cue_theme(c):
    Dr.add(crash(1), c['t0'], .45); Dr.add(kick(1.2), c['t0'], .6)
    band(c['t0'], c['t1'], 1.0); melody(c['t0'], c['t1'], THEME)
def cue_under(c):   # quiet bed under home dialogue: bass + arpeggio, no lead
    band(c['t0'], c['t1'], .55, drums=c.get('drums', False))
    for k in range(int((c['t1'] - c['t0']) / BEAT)):
        if k % 2 == 0: Dr.add(rim(1), c['t0'] + k * BEAT + BEAT, .08, pan=-.3)
def cue_riser(c):
    d = c['t1'] - c['t0']
    s, th = theremin([(c['t0'], .05, M('D3')), (c['t0'] + .05, d - .1, M('A5'))], glide=.45, vib=.45, rate=6.2); Ld.add(th * np.linspace(.25, .9, len(th)), s, .45)
    Fx.add(noise_riser(d, .5), c['t0'], .5)
def cue_surf(c):   # jelly jungle: surf twang with tremolo + floor toms
    base = c['t0']; nb = int((c['t1'] - base) / BEAT)
    SC = [M('E2'), M('E2'), M('G2'), M('A2')]
    for k in range(nb):
        tb = base + k * BEAT; r = SC[(k // 4) % 4]
        for j in range(2): Bs.add(bass(0, .2, r + 12, 1., 1400), tb + j * BEAT / 2, .45)
        Dr.add(kick(1), tb, .6 if k % 2 == 0 else .3); Dr.add(tom(40 + (k % 3) * 3, 1), tb + BEAT / 2, .25)
        if k % 2: Dr.add(snare(1), tb, .3)
    SM = [(0, .5, 'E4'), (.5, .5, 'G4'), (1, .5, 'B4'), (1.5, .5, 'E5'), (2, 1, 'D5'), (3, 1, 'B4'), (4, .5, 'A4'), (4.5, .5, 'B4'), (5, .5, 'D5'), (5.5, .5, 'B4'), (6, 2, 'E5')]
    for b, d, n in SM:
        t = base + b * BEAT
        if t < c['t1'] - .1: x = pluck(0, d * BEAT, M(n), 1., .5, 4200); x *= (.6 + .4 * np.sin(2 * np.pi * 9 * np.arange(len(x)) / SR)); Hm.add(x, t, .3, pan=.2)
def cue_polka(c):  # rhyme world: oom-pah tuba + accordion chords
    base = c['t0']; nb = int((c['t1'] - base) / BEAT); PC = [(M('G1'), [M('G3'), M('B3'), M('D4')]), (M('D2'), [M('F#3'), M('A3'), M('C4')])]
    for k in range(nb):
        r, ch = PC[(k // 4) % 2]; tb = base + k * BEAT
        if k % 2 == 0: Bs.add(tuba(0, .25, r + 12 + (7 if k % 4 == 2 else 0)), tb, .8)
        else: Hm.add(pad(.2, [m + 12 for m in ch], 1, 2400, .01), tb, .3, pan=-.2); Dr.add(snare(.6), tb, .15)
    melody(base, c['t1'], [(0, .5, 'B4'), (.5, .5, 'D5'), (1, .5, 'G5'), (1.5, .5, 'D5'), (2, .5, 'B4'), (2.5, .5, 'G4'), (3, 1, 'A4'), (4, .5, 'C5'), (4.5, .5, 'E5'), (5, .5, 'A5'), (5.5, .5, 'E5'), (6, 1, 'G5')], .9, fn=wobble_lead)
def cue_lullaby(c):  # space: toy piano + soft pad
    base = c['t0']; d = c['t1'] - base
    Hm.add(pad(d, [M('F3'), M('A3'), M('C4'), M('E4')], 1, 1500, .4), base, .35)
    LM = ['C6', 'A5', 'F5', 'A5', 'G5', 'E5', 'C5', 'E5', 'F5', 'A5', 'C6', 'E6']
    for k in range(int(d / (BEAT / 2))): Hm.add(xylo(M(LM[k % len(LM)]), 1), base + k * BEAT / 2, .14, pan=-.3 + .6 * (k % 2))
def cue_bossa(c):  # mirror world: elevator bossa
    base = c['t0']; BC = [([M('F3'), M('A3'), M('C4'), M('E4')], M('F2')), ([M('G3'), M('Bb3'), M('D4'), M('F4')], M('G2')), ([M('E3'), M('G3'), M('Bb3'), M('C4')], M('C2'))]
    for bi in range(int((c['t1'] - base) / 2) + 1):
        ch, root = BC[bi % 3]; tb = base + bi * 2
        for bt, m in [(0, root), (1.5, root + 7), (2, root), (3.5, root + 7)]:
            if tb + bt * BEAT < c['t1']: Bs.add(ks(m + 12, .6, 1, .2), tb + bt * BEAT, .4)
        for bt in [.5, 1.5, 2.5, 3, 3.75]:
            if tb + bt * BEAT < c['t1']:
                for i, m in enumerate(ch): Hm.add(ks(m + 12, .5, 1, .45), tb + bt * BEAT + i * .008, .08, pan=.25)
        for j in range(8):
            if tb + j * BEAT / 2 < c['t1']: Dr.add(shaker(1), tb + j * BEAT / 2, .06 if j % 2 else .04, pan=.4)
def cue_swing(c):  # brushed swing with vibes
    base = c['t0']; MC = [([M('C3'), M('Eb3'), M('G3'), M('Bb3')], M('C2')), ([M('F2'), M('A2'), M('Eb3'), M('G3')], M('F1'))]
    for k in range(int((c['t1'] - base) / BEAT)):
        ch, root = MC[(k // 4) % 2]; tb = base + swing(k * 1.0, 0) * BEAT
        Bs.add(bass(0, .42, root + [0, 3, 5, 6][k % 4] + 12, 1., 600), tb, .45); Dr.add(ride(.7), tb, .1, pan=.35)
        if k % 2: Dr.add(brush(1), tb - .05, .2, pan=-.2)
        if k % 4 == 0: [Hm.add(vibes(1, m + 12, .5), tb + .02 * i, .08, pan=-.25) for i, m in enumerate(ch[1:])]
def cue_montage(c):
    base = c['t0']
    for k in range(int((c['t1'] - base) / BEAT)):
        tb = base + k * BEAT; Dr.add(kick(1), tb, .75)
        for j in range(4): Dr.add(hat(1), tb + j * BEAT / 4, .1 if j % 2 else .06, pan=.3)
        Bs.add(bass(0, .2, M('D2') + 12 * (k % 2), 1., 1300), tb, .45)
    for i, h in enumerate(c.get('hits', [])):
        [Hm.add(brass(.4, [M('D4'), M('Eb4'), M('Ab4'), M('A4')], 1.4), h, .5), Hm.add(xylo(M('G6'), 1), h, .3), Hm.add(rev_swell(.3, [M('D4'), M('A4')], 1), h - .3, .4)][i % 3]
        Dr.add(crash(.6, 1), h, .2); Dr.add(tom(43 - i * 2, 1), h, .4)
def cue_panic(c):
    d = c['t1'] - c['t0']; Hm.add(strings_trem(d, [M('E4'), M('F4'), M('Bb4'), M('B4')], 1, rise=4), c['t0'], .3)
    for k in range(int(d / .25)): Dr.add(kick(.7), c['t0'] + k * .25, .3 + .2 * k / (d / .25))
def cue_love(c):   # the romantic beat: warm Rhodes + theremin "aah"
    base = c['t0']; d = c['t1'] - base
    Hm.add(pad(d, [M('D3'), M('F#3'), M('A3'), M('C#4'), M('E4')], 1, 2000, .5), base, .45)
    for i, m in enumerate([M('D4'), M('F#4'), M('A4'), M('C#5'), M('E5'), M('A5')]): Hm.add(rhodes(1.2, m, 1), base + .1 + i * .18, .15, pan=-.3 + i * .12)
    if d > 1.6: s, ah = theremin([(base + .4, min(1.2, d - .6), M('F#5')), (base + 1.6, max(.3, d - 1.8), M('A5'))], glide=.2, vib=.28, rate=5.2, bright=.06); Ld.add(ah, s, .28)
def cue_sad(c):
    base = c['t0']; d = c['t1'] - base
    Hm.add(pad(d, [M('A2'), M('C3'), M('E3'), M('G3')], 1, 1400, .4), base, .4)
    s, x = theremin([(base + .2, d * .45, M('E5')), (base + .2 + d * .45, d * .45, M('C5'))], glide=.25, vib=.35); Ld.add(x, s, .3)
def cue_finale(c):
    h = c['t0']
    Dr.add(crash(1.2, 2.5), h, .55); Dr.add(kick(1.3), h, .85); Dr.add(tom(38, 1), h, .5)
    Hm.add(pad(1.4, [M('D3'), M('A3'), M('D4'), M('F4'), M('A4')], 1, 2600, .01), h, .55); Bs.add(bass(0, 1.2, M('D2'), 1, 500), h, .55)
    tb = h + .2; s, bt = theremin([(tb, .2, M('D5')), (tb + .25, .2, M('A4')), (tb + .5, .6, M('D5'))], glide=.03, vib=.3); Ld.add(bt, s, .38)
def cue_sting(c):  # kazoo-ish rejection sting
    s, x = theremin([(c['t0'], .14, M('A4')), (c['t0'] + .16, .3, M('F4'))], glide=.03, vib=.9, rate=9, bright=.6); Ld.add(x, s, .35)
FN = {k[4:]: v for k, v in globals().items() if k.startswith('cue_')}
for c in sorted(CUES, key=lambda c: c['t0']):
    FN[c['name'].split(':')[0]](c)
    if c.get('hard'):
        for b in BUS.values(): b.cut(c['t1'], c['t1'] + c.get('silence', 1.0), .01)

def ir(d=2.0, decay=.45, lpf=5000, pre=.015):
    n = int(d * SR); tn = np.arange(n) / SR
    x = np.stack([lp(rng.standard_normal(n), lpf) * np.exp(-tn / decay), lp(rng.standard_normal(n), lpf) * np.exp(-tn / decay)], 1)
    x[:int(pre * SR)] = 0; return x / np.sqrt((x ** 2).sum(0))
def spring_ir(d=1.2):
    n = int(d * SR); tn = np.arange(n) / SR; ch = np.sin(2 * np.pi * (1800 * tn - 700 * tn ** 2)) * np.exp(-tn / .05) * .3
    x = np.stack([rng.standard_normal(n), rng.standard_normal(n)], 1) * np.exp(-tn / .35)[:, None]; x[:, 0] += ch; x[:, 1] += np.roll(ch, 300)
    x = np.stack([bp(x[:, 0], 300, 4500), bp(x[:, 1], 300, 4500)], 1); x[:int(.02 * SR)] = 0; return x / np.sqrt((x ** 2).sum(0))
def conv(x, h): return np.stack([fftconvolve(x[:, c], h[:, c])[:N] for c in range(2)], 1)
send = {'drums': .08, 'bass': .0, 'lead': .28, 'harm': .22, 'fx': .2}
dry = sum(b.b for b in BUS.values())
out = dry + conv(sum(BUS[k].b * send[k] for k in ['drums', 'harm', 'fx']), ir()) * .9 + conv(BUS['lead'].b * send['lead'], spring_ir()) * 1.1
for c in CUES:   # hard cuts are truly silent: reverb tails too
    if c.get('hard'):
        a, b = int(c['t1'] * SR), int((c['t1'] + c.get('silence', 1.0)) * SR); f = int(.01 * SR); out[a:b] = 0; out[a - f:a] *= np.linspace(1, 0, f)[:, None]
out = np.stack([hp(out[:, c], 40) for c in range(2)], 1)[:int(DUR * SR)]
pk = np.abs(out).max() + 1e-9; out = out / pk * .89
sf.write(os.path.join(D, 'out', 'score.wav'), out.astype(np.float32), SR)
print('score', DUR, 's', len(CUES), 'cues')
