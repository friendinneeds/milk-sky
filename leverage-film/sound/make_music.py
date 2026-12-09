#!/usr/bin/env python3
"""Synthesises a calm 120 BPM instrumental bed for the film (original, no samples).
Bars are 2.0 s; beat 1 lands at 0.000 s. Drums drop out at 16.0 s so the ending sits on one held chord."""
import numpy as np, wave, sys
SR = 48000; BPM = 120; BEAT = 60 / BPM; DUR = 21.0
N = int(SR * DUR); t = np.arange(N) / SR
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(7)

def add(sig, start, gl=1.0, gr=1.0):
    i = int(start * SR); j = min(N, i + len(sig))
    if i >= N: return
    L[i:j] += sig[:j - i] * gl; R[i:j] += sig[:j - i] * gr

def onepole(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / SR); y = np.zeros_like(x); acc = 0.0
    for k in range(len(x)):
        acc = (1 - a) * x[k] + a * acc; y[k] = acc
    return y

midi = lambda m: 440 * 2 ** ((m - 69) / 12)
# A minor 9 -> F maj7 -> C maj7 -> G6, one chord per bar
chords = [[57, 60, 64, 67, 71], [53, 57, 60, 64, 67], [48, 55, 59, 64, 67], [55, 59, 62, 64, 69]]
roots = [45, 41, 48, 43]

# Pad: detuned saws, slow attack, low-passed
for bar in range(10):
    ch = chords[bar % 4] if bar < 8 else [57, 60, 64, 67, 71]
    length = 2.0 if bar < 8 else 5.0
    if bar == 9: break
    n = int(length * SR); tt = np.arange(n) / SR
    sig = np.zeros(n)
    for m in ch:
        for det in (-0.08, 0.0, 0.08):
            f = midi(m + det)
            sig += 2 * ((tt * f) % 1.0) - 1
    env = np.minimum(1, tt / 0.35) * np.minimum(1, (length - tt) / 0.25)
    sig = onepole(sig * env, 1400) * 0.022
    add(sig, bar * 2.0, 0.9, 1.0)

# Bass: soft sine pluck on beat 1 and the "and" of 2
for bar in range(8):
    f = midi(roots[bar % 4])
    for off in (0.0, 1.5 * BEAT):
        n = int(0.7 * SR); tt = np.arange(n) / SR
        sig = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 4.5) * 0.28
        add(sig, bar * 2.0 + off)
# last held root under the ending
n = int(5.0 * SR); tt = np.arange(n) / SR
add(np.sin(2 * np.pi * midi(45) * tt) * np.exp(-tt * 0.6) * 0.22, 16.0)

# Kick on beats 1 and 3, hats on the off-beats (until 16.0 s)
for b in range(int(16.0 / BEAT)):
    st = b * BEAT
    if b % 2 == 0:
        n = int(0.3 * SR); tt = np.arange(n) / SR
        f = 45 + 60 * np.exp(-tt * 30)
        sig = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 11) * 0.55
        add(sig, st)
    n = int(0.05 * SR); tt = np.arange(n) / SR
    noise = rng.standard_normal(n); hp = noise - onepole(noise, 6000)
    add(hp * np.exp(-tt * 90) * 0.06, st + BEAT / 2, 0.8, 1.0)

# Pluck arp: 8th notes from the chord, quiet, panned
for b in range(int(16.0 / (BEAT / 2))):
    st = b * BEAT / 2; ch = chords[int(st // 2.0) % 4]
    m = ch[[0, 2, 4, 3, 1, 3, 4, 2][b % 8]] + 12
    n = int(0.4 * SR); tt = np.arange(n) / SR
    sig = (np.sin(2 * np.pi * midi(m) * tt) + 0.3 * np.sin(4 * np.pi * midi(m) * tt)) * np.exp(-tt * 9) * 0.07
    pan = 0.5 + 0.35 * np.sin(b * 0.9)
    add(sig, st, 1 - pan + 0.3, pan + 0.3)

mix = np.stack([L, R], 1)
mix /= np.max(np.abs(mix)) / 0.7
pcm = (mix * 32767).astype('<i2')
with wave.open(sys.argv[1], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('wrote', sys.argv[1], DUR, 's')
