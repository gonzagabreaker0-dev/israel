"""Soft 'whoosh' transitions synthesised from filtered noise.
    python3 make_sfx.py scene_times.json total_seconds out.wav
scene_times.json = [[start,end],...]; a rising whoosh lands on each scene start (the white flash),
a quieter falling one on each scene end.
"""
import sys, json, wave
import numpy as np
SR = 44100
times = json.load(open(sys.argv[1])); total = float(sys.argv[2])
N = int(SR * total); out = np.zeros(N); rng = np.random.default_rng(5)

def whoosh(dur, f0, f1, gain):
    n = int(dur * SR); t = np.arange(n) / SR
    x = rng.standard_normal(n)
    fc = f0 * (f1 / f0) ** (t / dur)               # exponential centre-frequency sweep
    q = 0.9
    low = band = 0.0; y = np.zeros(n)
    for i in range(n):                              # state-variable band-pass
        f = 2 * np.sin(np.pi * fc[i] / SR)
        low += f * band
        high = x[i] - low - q * band
        band += f * high
        y[i] = band
    env = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.6
    y = y * env
    return y / (np.abs(y).max() + 1e-9) * gain

def put(x, t0):
    i = int(max(0, t0) * SR)
    if i >= N: return
    x = x[: N - i]; out[i:i + len(x)] += x

for s, e in times:
    put(whoosh(0.50, 250, 5000, 0.55), s - 0.22)     # rising, peaks at the flash
    put(whoosh(0.32, 4200, 500, 0.30), e - 0.12)     # soft falling tail on exit
out /= max(1.0, np.abs(out).max()) * 1.1
pcm = (np.stack([out, out], 1) * 32767).astype('<i2')
with wave.open(sys.argv[3], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('wrote', sys.argv[3])
