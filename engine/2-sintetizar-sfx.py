import json
import os
import sys
import wave
import numpy as np

def gerar_sfx_semantico(pasta_ep):
    ts_path = os.path.join(pasta_ep, "timestamps.json")
    wav_out = os.path.join(pasta_ep, "trilha_sfx.wav")

    with open(ts_path, "r", encoding="utf-8") as f:
        ts = json.load(f)

    sr = 44100
    dur = float(ts.get("duracao_total", 35.0))
    n = int(dur * sr)
    t = np.linspace(0, dur, n, endpoint=False)

    # 1. Cama musical atmosferica continua (sem batida de metronomo repetitiva)
    acordes = [220.0, 261.63, 196.0, 246.94]  # Am - C - G - Bdim suave
    pad = np.zeros(n, dtype=np.float32)
    dur_acorde = 4.0
    for idx in range(int(dur / dur_acorde) + 1):
        i0 = int(idx * dur_acorde * sr)
        i1 = min(n, int((idx + 1) * dur_acorde * sr))
        if i0 >= i1:
            break
        seg_t = t[i0:i1] - (idx * dur_acorde)
        f0 = acordes[idx % len(acordes)]
        env = np.sin(np.pi * np.clip(seg_t / dur_acorde, 0, 1)) ** 0.6
        onda = 0.5 * np.sin(2 * np.pi * f0 * seg_t) + 0.35 * np.sin(2 * np.pi * (f0 * 1.5) * seg_t)
        pad[i0:i1] = onda * env * 0.055

    sfx = np.zeros(n, dtype=np.float32)

    def injetar(tempo_s, amostra):
        i0 = int(tempo_s * sr)
        i1 = min(n, i0 + len(amostra))
        if i0 < n and i1 > i0:
            sfx[i0:i1] += amostra[:i1 - i0]

    # 2. Efeitos sonoros pontuais apenas nas mudancas de cena e acoes reais
    palavras = ts.get("palavras", [])
    metas = ts.get("blocos_meta", [])

    for idx_b, meta in enumerate(metas):
        pals = [p for p in palavras if p.get("bloco") == idx_b]
        if not pals:
            continue
        t_ini = pals[0]["start"]

        # Whoosh suave na entrada de cada nova cena (exceto a primeira)
        if idx_b > 0:
            w_dur = 0.22
            wt = np.linspace(0, w_dur, int(sr * w_dur), endpoint=False)
            ruido = np.random.default_rng(idx_b).uniform(-1, 1, len(wt))
            whoosh = ruido * np.sin(np.pi * wt / w_dur) * 0.14
            injetar(t_ini, whoosh)

        # Som de pulo quando acao envolve salto
        acao = meta.get("acao", "")
        if "pulando" in acao:
            j_dur = 0.26
            jt = np.linspace(0, j_dur, int(sr * j_dur), endpoint=False)
            freq_j = np.linspace(260, 680, len(jt))
            boing = np.sin(2 * np.pi * np.cumsum(freq_j) / sr) * np.exp(-jt * 8) * 0.22
            injetar(t_ini + 0.35, boing)

        # Som de tensao/alerta em cenas de choque ou perigo
        if meta.get("expressao") in ("choque", "bravo"):
            a_dur = 0.30
            at = np.linspace(0, a_dur, int(sr * a_dur), endpoint=False)
            sting = np.sin(2 * np.pi * 155 * at) * np.exp(-at * 7) * 0.24
            injetar(t_ini, sting)

    mix = np.clip(pad + sfx, -0.95, 0.95)
    pcm = (mix * 32767).astype(np.int16)
    with wave.open(wav_out, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())

    print(f"Trilha atmosferica e SFX pontuais gerados em: {wav_out}")

if __name__ == "__main__":
    gerar_sfx_semantico(sys.argv[1])