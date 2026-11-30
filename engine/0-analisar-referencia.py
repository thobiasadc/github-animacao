import cv2
import json
import os
import subprocess
import sys
import wave
import numpy as np

def extrair_audio_wav(video_path, wav_path):
    cmd = [
        "ffmpeg", "-y", "-i", video_path,
        "-vn", "-ac", "1", "-ar", "16000", "-sample_fmt", "s16",
        wav_path
    ]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)

def detectar_trechos_fala(wav_path):
    with wave.open(wav_path, "rb") as wf:
        sr = wf.getframerate()
        frames = wf.readframes(wf.getnframes())
        audio = np.frombuffer(frames, dtype=np.int16).astype(np.float32) / 32768.0

    janela = int(sr * 0.05)  # 50ms
    energia = [
        float(np.sqrt(np.mean(audio[i:i + janela] ** 2)))
        for i in range(0, len(audio), janela)
        if len(audio[i:i + janela]) > 0
    ]
    if not energia:
        return []

    limiar = max(0.015, float(np.percentile(energia, 35)) * 1.6)
    falas = []
    em_fala = False
    ini = 0.0
    silencio_seg = 0.0

    for idx, rms in enumerate(energia):
        t = idx * 0.05
        if rms >= limiar:
            if not em_fala:
                em_fala = True
                ini = t
            silencio_seg = 0.0
        else:
            if em_fala:
                silencio_seg += 0.05
                if silencio_seg >= 0.28:
                    fim = max(ini + 0.15, t - silencio_seg)
                    falas.append((round(ini, 2), round(fim, 2)))
                    em_fala = False
    if em_fala:
        falas.append((round(ini, 2), round(len(energia) * 0.05, 2)))
    return falas

def analisar_video(video_path, pasta_saida):
    os.makedirs(pasta_saida, exist_ok=True)
    nome_base = os.path.splitext(os.path.basename(video_path))[0]

    cap = cv2.VideoCapture(video_path)
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    largura = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    altura = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    duracao = total_frames / fps

    prev_gray = None
    prev_hist = None
    cenas = []
    inicio_cena = 0.0
    diffs_cena = []
    bordas_cena = []
    mudancas_significativas = 0

    frame_idx = 0
    while True:
        ret, frame = cap.read()
        if not ret:
            break

        t = frame_idx / fps
        small = cv2.resize(frame, (180, 320))
        gray = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY)
        hist = cv2.calcHist([gray], [0], None, [32], [0, 256])
        cv2.normalize(hist, hist)

        if prev_gray is not None:
            diff = float(np.mean(cv2.absdiff(gray, prev_gray)))
            corr = float(cv2.compareHist(prev_hist, hist, cv2.HISTCMP_CORREL))
            lap_var = float(cv2.Laplacian(gray, cv2.CV_64F).var())

            diffs_cena.append(diff)
            bordas_cena.append(lap_var)

            # Corte seco (mudanca brusca de histograma ou pixel)
            eh_corte = (corr < 0.78 and diff > 14.0) or (diff > 28.0)
            if eh_corte:
                mudancas_significativas += 1
                if (t - inicio_cena) >= 0.35:
                    cenas.append(fechar_cena(len(cenas) + 1, inicio_cena, t, diffs_cena, bordas_cena))
                    inicio_cena = t
                    diffs_cena = []
                    bordas_cena = []

        prev_gray = gray
        prev_hist = hist
        frame_idx += 1

    cap.release()
    if duracao > inicio_cena:
        cenas.append(fechar_cena(len(cenas) + 1, inicio_cena, duracao, diffs_cena, bordas_cena))

    wav_temp = os.path.join(pasta_saida, f"{nome_base}_temp.wav")
    extrair_audio_wav(video_path, wav_temp)
    trechos_fala = detectar_trechos_fala(wav_temp)
    if os.path.exists(wav_temp):
        os.remove(wav_temp)

    # Cruza trechos de fala com as cenas detectadas
    for c in cenas:
        ativas = [
            f"{ini:.2f}s-{fim:.2f}s"
            for (ini, fim) in trechos_fala
            if not (fim < c["inicio"] or ini > c["fim"])
        ]
        c["fala_ativa"] = ", ".join(ativas) if ativas else "(pausa / SFX)"

    trocas_por_10s = round((mudancas_significativas / max(1.0, duracao)) * 10.0, 1)
    fim_gancho = next((c["fim"] for c in cenas if c["fim"] >= 2.5), min(3.5, duracao))

    esqueleto = {
        "referencia": os.path.basename(video_path),
        "resolucao": f"{largura}x{altura}",
        "fps": round(fps, 2),
        "duracao_total": round(duracao, 2),
        "total_cenas": len(cenas),
        "trocas_por_10s": trocas_por_10s,
        "fim_gancho_estimado": round(fim_gancho, 2),
        "cenas": cenas
    }

    json_out = os.path.join(pasta_saida, f"{nome_base}-esqueleto.json")
    with open(json_out, "w", encoding="utf-8") as fj:
        json.dump(esqueleto, fj, ensure_ascii=False, indent=2)

    md_out = os.path.join(pasta_saida, f"{nome_base}-storyboard.md")
    linhas = [
        f"# Storyboard de Referencia: {os.path.basename(video_path)}",
        "",
        f"- **Duracao Total:** {duracao:.2f}s ({largura}x{altura} @ {fps:.0f}fps)",
        f"- **Total de Cortes/Cenas:** {len(cenas)} cenas",
        f"- **Ritmo de Trocas Visuais:** {trocas_por_10s} trocas a cada 10s",
        f"- **Janela do Gancho Inicial:** 0.00s ate {fim_gancho:.2f}s",
        "",
        "| Cena | Inicio | Fim | Duracao | Tipo de Camera | Movimento Medio | Janelas de Voz | O que acontece (preencher/modelar) |",
        "| :--- | :---: | :---: | :---: | :--- | :---: | :--- | :--- |"
    ]
    for c in cenas:
        linhas.append(
            f"| {c['cena']:02d} | {c['inicio']:.2f}s | {c['fim']:.2f}s | {c['duracao']:.2f}s | "
            f"{c['camera']} | {c['movimento']} | {c['fala_ativa']} | [Descrever acao visual] |"
        )

    with open(md_out, "w", encoding="utf-8") as fm:
        fm.write("\n".join(linhas))

    print(f"Analise concluida!")
    print(f"- Storyboard gerado: {md_out}")
    print(f"- Esqueleto JSON:    {json_out}")
    print(f"- Metrica medida:    {trocas_por_10s} trocas/10s | {len(cenas)} cenas em {duracao:.1f}s")

def fechar_cena(num, ini, fim, diffs, bordas):
    mov = float(np.mean(diffs)) if diffs else 0.0
    nitidez = float(np.mean(bordas)) if bordas else 100.0
    if nitidez < 45.0 and mov > 10.0:
        cam = "zoom-blur / transicao"
    elif mov > 7.5:
        cam = "acao / movimento rapido"
    elif mov > 2.2:
        cam = "animacao leve / fala"
    else:
        cam = "static / plano fixo"
    return {
        "cena": num,
        "inicio": round(ini, 2),
        "fim": round(fim, 2),
        "duracao": round(fim - ini, 2),
        "camera": cam,
        "movimento": round(mov, 2)
    }

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Uso: python engine/0-analisar-referencia.py caminho/do/video.mp4")
        sys.exit(1)
    analisar_video(sys.argv[1], "referencias")