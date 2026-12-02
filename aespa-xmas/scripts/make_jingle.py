# Generates an original music-box style loop (30s) -> public/jingle.wav
import math, wave, struct, sys
SR = 44100; DUR = 30.0; BPM = 120; beat = 60 / BPM
def f(n): return 440 * 2 ** ((n - 69) / 12)
# original melody (MIDI notes), 8 beats per bar, pentatonic C major
mel = [72,76,79,76, 81,79,76,74, 72,74,76,79, 76,74,72,None,
       74,77,81,77, 79,76,72,74, 76,79,84,81, 79,76,74,72]
bass = [48,55,53,55, 48,55,57,55]
out = [0.0] * int(SR * DUR)
def bell(t0, freq, amp, decay):
    s = int(t0 * SR)
    for i in range(int(SR * 1.6)):
        j = s + i
        if j >= len(out): break
        t = i / SR
        env = math.exp(-t * decay) * min(1, t * 200)
        out[j] += amp * env * (math.sin(2*math.pi*freq*t) + 0.35*math.sin(2*math.pi*freq*2.01*t) + 0.12*math.sin(2*math.pi*freq*3.98*t))
t = 0.0; k = 0
while t < DUR - 1:
    n = mel[k % len(mel)]
    if n: bell(t, f(n), 0.22, 3.5)
    if k % 4 == 0: bell(t, f(bass[(k // 4) % len(bass)]), 0.18, 1.8)
    if k % 2 == 1: bell(t, 6000, 0.015, 40)  # sleigh-bell tick
    t += beat / 2; k += 1
peak = max(abs(x) for x in out) or 1
fade = int(SR * 1.5)
with wave.open(sys.argv[1], "w") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(b"".join(struct.pack("<h", int(32000 * 0.9 * x / peak * min(1, (len(out)-i)/fade))) for i, x in enumerate(out)))
