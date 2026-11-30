import json, os, sys
import numpy as np
from scipy.io import wavfile

def main():
    pasta = sys.argv[1]
    with open(os.path.join(pasta, "timestamps.json"), "r", encoding="utf-8") as f:
        ts = json.load(f)

    sr = 44100
    dur = ts["duracao_total"]
    t = np.linspace(0, dur, int(sr * dur), endpoint=False)

    bpm = 124.0
    beat_phase = (t * (bpm / 60.0)) % 1.0
    kick = np.sin(2 * np.pi * (95 * np.exp(-18 * beat_phase) + 42) * t) * np.exp(-12 * beat_phase) * 0.32
    pad = (np.sin(2 * np.pi * 110 * t) + 0.5 * np.sin(2 * np.pi * 164.81 * t) + 0.4 * np.sin(2 * np.pi * 220 * t)) * 0.08
    ruido_ar = np.random.default_rng(42).normal(0, 0.012, len(t))

    mix = kick + pad + ruido_ar

    for p in ts["palavras"]:
        if p.get("destaque"):
            ini = int(p["start"] * sr)
            tam = int(0.22 * sr)
            if ini + tam < len(mix):
                tw = np.linspace(0, 0.22, tam, endpoint=False)
                sweep = np.sin(2 * np.pi * (280 - 210 * (tw / 0.22)) * tw) * np.exp(-14 * tw) * 0.45
                mix[ini:ini+tam] += sweep

    mix = np.clip(mix, -0.95, 0.95)
    wavfile.write(os.path.join(pasta, "trilha_sfx.wav"), sr, (mix * 32767).astype(np.int16))

if __name__ == "__main__":
    main()
