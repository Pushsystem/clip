"""Thai speech check: transcribe every vo/<id>.wav with faster-whisper and compare character by character
(Thai has no spaces, so the library's word comparison does not apply). Exit 1 if any line is below the threshold.
Usage: $LIB/.venv/bin/python tools/asr_th.py vo/lines.json vo [--model small] [--threshold 0.8]"""
import sys, json, os, re, difflib, argparse
ap = argparse.ArgumentParser(); ap.add_argument('lines'); ap.add_argument('dir'); ap.add_argument('--model', default='medium'); ap.add_argument('--threshold', type=float, default=0.8)
a = ap.parse_args()
from faster_whisper import WhisperModel
m = WhisperModel(a.model, device='cpu', compute_type='int8')
norm = lambda s: re.sub(r'[\s\.\,\?\!…"\'ๆ]', '', s)
bad = 0; out = {}
for L in json.load(open(a.lines)):
    import soundfile as sf, numpy as np
    y, sr = sf.read(os.path.join(a.dir, L['id'] + '.wav')); y = y if y.ndim == 1 else y.mean(1)
    from scipy.signal import resample_poly
    y = resample_poly(y, 16000, sr).astype(np.float32); y = np.concatenate([np.zeros(9600, np.float32), y, np.zeros(9600, np.float32)])   # pad .6 s: whisper mis-hears very short clips
    segs, _ = m.transcribe(y, language='th', beam_size=5, word_timestamps=False)
    got = ''.join(s.text for s in segs)
    r = max(difflib.SequenceMatcher(None, norm(w), norm(got)).ratio() for w in {L['text'], L.get('say') or L['text']})
    ok = r >= a.threshold or (L.get('asr') and norm(L['asr']) == norm(got))
    bad += not ok; out[L['id']] = {'got': got, 'ratio': round(r, 3)}
    print(('OK  ' if ok else 'BAD ') + f"{L['id']} {r:.2f} | {L['text']} | {got}")
json.dump(out, open(os.path.join(a.dir, 'asr.json'), 'w'), ensure_ascii=False, indent=1)
sys.exit(1 if bad else 0)
