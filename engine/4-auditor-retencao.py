import os, sys, cv2
import numpy as np
from PIL import Image

def main():
    pasta = sys.argv[1]
    video_path = os.path.join(pasta, "video_sem_audio.mp4")
    cap = cv2.VideoCapture(video_path)

    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    duracao = total_frames / fps

    prev_gray = None
    parados = 0
    trocas_visuais = 0
    amostras_grid = []
    passo_grid = max(1, total_frames // 12)

    idx = 0
    while True:
        ret, frame = cap.read()
        if not ret:
            break
        if idx % passo_grid == 0 and len(amostras_grid) < 12:
            rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            amostras_grid.append(Image.fromarray(rgb).resize((270, 480)))

        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        if prev_gray is not None:
            diff = cv2.absdiff(gray, prev_gray)
            pct_mudanca = (np.count_nonzero(diff > 18) / diff.size) * 100.0
            if pct_mudanca < 0.8:
                parados += 1
            if pct_mudanca > 30.0:
                trocas_visuais += 1
        prev_gray = gray
        idx += 1

    cap.release()

    if amostras_grid:
        sheet = Image.new("RGB", (270 * 4, 480 * 3), (15, 15, 20))
        for i, img in enumerate(amostras_grid):
            sheet.paste(img, ((i % 4) * 270, (i // 4) * 480))
        sheet.save(os.path.join(pasta, "contact_sheet.png"))

    pct_parados = (parados / max(1, total_frames)) * 100.0
    trocas_10s = (trocas_visuais / max(0.1, duracao)) * 10.0

    relatorio = (
        f"AUDITORIA DE RETENCAO ({os.path.basename(pasta)})\n"
        f"- Duracao: {duracao:.2f}s ({total_frames} frames @ {fps:.0f}fps)\n"
        f"- Quadros parados: {pct_parados:.1f}% (Meta: <30%) -> {'APROVADO' if pct_parados < 30 else 'REPROVADO'}\n"
        f"- Trocas visuais (>30% tela) / 10s: {trocas_10s:.1f} (Meta: ~12-13)\n"
    )
    with open(os.path.join(pasta, "relatorio-auditoria.txt"), "w", encoding="utf-8") as fr:
        fr.write(relatorio)
    print(relatorio)

if __name__ == "__main__":
    main()
