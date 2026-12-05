#!/usr/bin/env python3
"""The Reflect channel's own soft sound kit, synthesised (no stock, no licence):
a singing bowl, a soft bell, an airy breath, a card turning, a shimmer for a
reveal and a quiet ambient bed to lay under the voice. Writes sfx/reflect-*.wav;
`npm run assets:sync` puts them in the Sound tab.

    pip install numpy scipy
    python3 scripts/reflectSounds.py
"""
import os

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, fftconvolve, sosfilt

SR = 44100
OUT = os.path.join(os.path.dirname(__file__), "..", "sfx")
rng = np.random.default_rng(7)


def t_axis(seconds):
    return np.arange(int(seconds * SR)) / SR


def env(n, attack, release_tau, sustain=0.0):
    t = np.arange(n) / SR
    a = np.clip(t / max(attack, 1e-4), 0, 1)
    a = np.sin(a * np.pi / 2) ** 2
    d = np.exp(-np.maximum(t - attack, 0) / release_tau)
    return a * (sustain + (1 - sustain) * d)


def band(x, lo, hi, order=2):
    sos = butter(order, [lo, hi], btype="band", fs=SR, output="sos")
    return sosfilt(sos, x)


def lowpass(x, hz, order=2):
    return sosfilt(butter(order, hz, btype="low", fs=SR, output="sos"), x)


def highpass(x, hz, order=2):
    return sosfilt(butter(order, hz, btype="high", fs=SR, output="sos"), x)


def reverb(stereo, seconds=2.8, wet=0.35, pre=0.02):
    """A soft hall: exponentially decaying, slightly darkened noise per channel."""
    n = int(seconds * SR)
    out = []
    for ch in range(2):
        ir = rng.standard_normal(n) * np.exp(-np.arange(n) / SR / (seconds / 6.5))
        ir = lowpass(ir, 5200)
        ir = np.concatenate([np.zeros(int(pre * SR)), ir])
        ir /= np.sqrt(np.sum(ir**2))
        out.append(fftconvolve(stereo[:, ch], ir)[: len(stereo) + n])
    wet_sig = np.stack(out, axis=1)
    dry = np.vstack([stereo, np.zeros((len(wet_sig) - len(stereo), 2))])
    return dry * (1 - wet) + wet_sig * wet


def stereo(x, width=0.0):
    if width == 0:
        return np.stack([x, x], axis=1)
    d = int(width * SR)
    return np.stack([x, np.concatenate([np.zeros(d), x[:-d]])], axis=1)


def save(name, x, peak_db=-6.0, tail_fade=0.15):
    x = np.asarray(x, dtype=np.float64)
    if x.ndim == 1:
        x = stereo(x)
    # trim trailing silence, fade the end
    level = np.abs(x).max(axis=1)
    last = np.nonzero(level > 10 ** (-70 / 20) * level.max())[0][-1] + 1
    x = x[:last]
    f = int(tail_fade * SR)
    x[-f:] *= np.linspace(1, 0, f)[:, None]
    x *= 10 ** (peak_db / 20) / np.abs(x).max()
    wavfile.write(os.path.join(OUT, f"reflect-{name}.wav"), SR, (x * 32767).astype(np.int16))
    print(f"reflect-{name}.wav  {len(x) / SR:.1f}s")


def bowl(f0=196.0, seconds=5.0):
    """A small singing bowl struck softly: inharmonic partials that beat slowly."""
    t = t_axis(seconds)
    sig = np.zeros_like(t)
    for ratio, amp, tau, beat in [(1, 1.0, 2.4, 0.9), (2.76, 0.5, 1.6, 1.7), (5.40, 0.22, 0.9, 2.3), (8.93, 0.08, 0.5, 3.1)]:
        f = f0 * ratio
        sig += amp * np.sin(2 * np.pi * f * t) * (0.75 + 0.25 * np.cos(2 * np.pi * beat * t)) * np.exp(-t / tau)
    sig *= env(len(t), 0.012, 99)
    return reverb(stereo(sig, 0.004), 3.2, 0.4)


def bell(f0=880.0, seconds=3.0):
    t = t_axis(seconds)
    sig = np.zeros_like(t)
    for ratio, amp, tau in [(1, 1.0, 1.1), (2.0, 0.35, 0.7), (3.01, 0.18, 0.45), (4.17, 0.08, 0.3)]:
        sig += amp * np.sin(2 * np.pi * f0 * ratio * t) * np.exp(-t / tau)
    sig *= env(len(t), 0.006, 99)
    return reverb(stereo(sig, 0.003), 2.6, 0.45)


def air(seconds=1.4):
    """A slow breath of air: filtered noise whose band rises and falls."""
    n = int(seconds * SR)
    noise = rng.standard_normal(n)
    pos = np.linspace(0, 1, n)
    shape = np.sin(np.pi * pos) ** 2.2
    lo = band(noise, 300, 900)
    hi = band(noise, 900, 2600)
    mix = lo * (1 - pos) + hi * pos * 0.6
    return reverb(stereo(mix * shape, 0.006), 1.8, 0.3)


def card(seconds=0.6):
    """A tarot card turned over on cloth: two soft papery flicks."""
    n = int(seconds * SR)
    sig = np.zeros(n)
    for start, length, amp in [(0.0, 0.12, 1.0), (0.09, 0.22, 0.7)]:
        s, m = int(start * SR), int(length * SR)
        burst = rng.standard_normal(m)
        burst = band(burst, 1400, 6500) * env(m, 0.01, length / 3.5)
        sig[s : s + m] += amp * burst
    thump = np.sin(2 * np.pi * 110 * t_axis(seconds)) * env(n, 0.004, 0.05) * 0.25
    return reverb(stereo(lowpass(sig, 7000) + thump, 0.002), 1.0, 0.18)


def shimmer(seconds=2.4):
    """A soft rising shimmer for a reveal: high sine grains climbing a pentatonic."""
    n = int(seconds * SR)
    sig = np.zeros(n)
    notes = [1046.5, 1174.7, 1318.5, 1568.0, 1760.0, 2093.0, 2349.3, 2637.0]
    for i, f in enumerate(notes):
        s = int(i * 0.12 * SR)
        m = int(1.2 * SR)
        if s + m > n:
            m = n - s
        g = np.sin(2 * np.pi * f * np.arange(m) / SR) * env(m, 0.03, 0.45)
        sig[s : s + m] += g * (0.55 + 0.45 * i / len(notes))
    swell = band(rng.standard_normal(n), 3000, 9000) * np.linspace(0, 1, n) ** 2 * np.exp(-np.maximum(np.arange(n) / SR - 1.2, 0) / 0.4) * 0.15
    return reverb(stereo(sig * 0.5 + swell, 0.005), 3.0, 0.5)


def ambient(seconds=72.0, bpm=60):
    """A quiet bed under the voice: a warm pad moving through four chords, a
    low root, and a few sparse soft notes – no beat, nothing that competes."""
    t = t_axis(seconds)
    n = len(t)
    # A minor, slow: Am9 – Fmaj7 – Cmaj7 – G6 (one chord every 8 s)
    chords = [
        [110.0, 164.8, 220.0, 261.6, 329.6, 493.9],
        [87.3, 130.8, 174.6, 220.0, 261.6, 329.6],
        [65.4, 130.8, 196.0, 246.9, 329.6, 392.0],
        [98.0, 146.8, 196.0, 246.9, 293.7, 329.6],
    ]
    pad = np.zeros(n)
    chord_len = 8.0
    for k in range(int(np.ceil(seconds / chord_len)) + 1):
        notes = chords[k % 4]
        s = k * chord_len - 1.5
        w = np.clip((t - s) / 2.5, 0, 1) * np.clip((s + chord_len + 3.0 - t) / 2.5, 0, 1)
        w = np.sin(w * np.pi / 2) ** 2
        if w.max() == 0:
            continue
        for j, f in enumerate(notes):
            for det in (-0.12, 0.0, 0.12):
                ff = f * 2 ** (det / 12)
                ph = rng.uniform(0, 2 * np.pi)
                tone = np.sin(2 * np.pi * ff * t + ph) + 0.25 * np.sin(4 * np.pi * ff * t + ph)
                pad += w * tone * (0.9 if j == 0 else 0.45) / 3
    pad = lowpass(pad, 1600)
    pad *= 0.85 + 0.15 * np.sin(2 * np.pi * t / 11)
    # sparse soft notes (a felt piano feel): one every ~4 s from the chord
    notes_sig = np.zeros(n)
    beat = 60 / bpm
    for i in range(int(seconds / (beat * 4))):
        at = i * beat * 4 + beat * (1.5 if i % 2 else 0.5)
        chord = chords[int(at // chord_len) % 4]
        f = chord[3 + (i % 3)] * 2
        s = int(at * SR)
        m = min(int(3.5 * SR), n - s)
        if m <= 0:
            break
        tt = np.arange(m) / SR
        g = (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(4 * np.pi * f * tt) * np.exp(-tt / 0.3)) * env(m, 0.008, 1.2)
        notes_sig[s : s + m] += lowpass(g, 2600) * 0.35
    mix = stereo(pad * 0.5, 0.012) + stereo(notes_sig, 0.007)
    mix = reverb(mix, 4.0, 0.45)[:n]
    fade = int(3 * SR)
    mix[:fade] *= np.linspace(0, 1, fade)[:, None]
    mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
    return highpass(mix.T, 40).T


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    save("bowl", bowl(), -9)
    save("bell", bell(), -13)
    save("air", air(), -14)
    save("card", card(), -12)
    save("shimmer", shimmer(), -14)
    save("ambient", ambient(), -8, tail_fade=3.0)
