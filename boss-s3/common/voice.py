"""Season 3 voices: vo/raw/<id>.wav (edge-tts) → vo/<id>.wav (48 kHz, per character) + vo/dur.json + vo/lips.json (mouth openness o and brightness b per 1/24 s).
B บอส: light saturation + 180 Hz bump (gravel).  T บิต: a faint ring-mod and a presence lift (robot, still clear).  M มิว: clean, a touch of air.
B2 the mirror Boss: clean and bright.  Leading/trailing silence is trimmed so lines can run back to back.
Usage: $LIB/.venv/bin/python common/voice.py <episode folder>"""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import lfilter, resample_poly
from math import gcd
D = os.path.abspath(sys.argv[1]); SR = 48000
L = json.load(open(os.path.join(D, 'vo', 'lines.json')))
def peq(x, f, g, q=1.0):
    A = 10 ** (g / 40); w = 2 * np.pi * f / SR; al = np.sin(w) / (2 * q)
    b = [1 + al * A, -2 * np.cos(w), 1 - al * A]; a = [1 + al / A, -2 * np.cos(w), 1 - al / A]
    return lfilter(np.array(b) / a[0], np.array(a) / a[0], x)
dur, lips = {}, {}
for l in L:
    y, sr = sf.read(os.path.join(D, 'vo', 'raw', l['id'] + '.wav'))
    if y.ndim > 1: y = y.mean(1)
    g = gcd(SR, sr); y = resample_poly(y, SR // g, sr // g)
    e = np.abs(y); th = e.max() * .02; idx = np.where(e > th)[0]
    a, b = max(0, idx[0] - int(.03 * SR)), min(len(y), idx[-1] + int(.08 * SR)); y = y[a:b]
    if l.get('cut'): y = y[:int(l['cut'] * SR)]
    f = int(.01 * SR); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
    y = y / (np.abs(y).max() + 1e-9) * .9
    w = l['who']
    if w == 'B': y = .72 * y + .28 * np.tanh(y * 2.6) / np.tanh(2.6); y = peq(y, 180, 3, .8); y = peq(y, 2800, -1.5)
    elif w == 'T':
        tt = np.arange(len(y)) / SR; y = .9 * y + .1 * y * np.sin(2 * np.pi * 70 * tt); y = peq(y, 3000, 3, .9); y = peq(y, 250, -3, .7)
    elif w == 'M': y = peq(y, 6000, 2, .7)
    elif w == 'B2': y = peq(y, 3500, 3, .8); y = peq(y, 200, -2, .8)
    y = y / (np.abs(y).max() + 1e-9) * .9
    sf.write(os.path.join(D, 'vo', l['id'] + '.wav'), y.astype(np.float32), SR)
    dur[l['id']] = round(len(y) / SR, 3)
    hop = SR // 24; win = int(.05 * SR)
    yp = np.pad(y, (win // 2, win)); nf = len(y) // hop + 1; wnd = np.hanning(win)
    S = np.stack([np.abs(np.fft.rfft(yp[i * hop:i * hop + win] * wnd, 4096)) for i in range(nf)], 1); fr = np.fft.rfftfreq(4096, 1 / SR)
    rms = np.sqrt((S ** 2).mean(0)); p = np.percentile(rms, 95) + 1e-9; cen = (S * fr[:, None]).sum(0) / (S.sum(0) + 1e-9)
    lips[l['id']] = {'o': [round(float(np.clip((r / p - .1) / .8, 0, 1)), 2) for r in rms], 'b': [round(float(np.clip((c - 1200) / 2600, 0, 1)), 2) for c in cen]}
json.dump(dur, open(os.path.join(D, 'vo', 'dur.json'), 'w'), indent=0)
json.dump(lips, open(os.path.join(D, 'vo', 'lips.json'), 'w'))
print(os.path.basename(D), 'total speech %.2f s' % sum(dur.values()), dur)
