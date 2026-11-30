import asyncio, json, os, sys, html, subprocess
import edge_tts

async def sintetizar_bloco(texto, voz, rate, arq_audio, arq_meta):
    texto_seguro = html.escape(texto)
    for tentativa in range(4):
        try:
            communicate = edge_tts.Communicate(texto_seguro, voz, rate=rate)
            palavras = []
            with open(arq_audio, "wb") as f:
                async for chunk in communicate.stream():
                    if chunk["type"] == "audio":
                        f.write(chunk["data"])
                    elif chunk["type"] == "WordBoundary":
                        palavras.append({
                            "word": chunk["text"],
                            "offset": chunk["offset"] / 10_000_000.0,
                            "duration": chunk["duration"] / 10_000_000.0
                        })
            with open(arq_meta, "w", encoding="utf-8") as fm:
                json.dump(palavras, fm, ensure_ascii=False, indent=2)
            return
        except Exception as e:
            if tentativa == 3:
                raise e
            await asyncio.sleep(1.5 * (tentativa + 1))

def duracao_audio(caminho):
    cmd = ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", caminho]
    return float(subprocess.check_output(cmd).decode().strip())

async def main():
    pasta = sys.argv[1]
    with open(os.path.join(pasta, "roteiro.json"), "r", encoding="utf-8") as f:
        roteiro = json.load(f)

    voz = roteiro.get("voz", "pt-BR-AntonioNeural")
    rate = roteiro.get("rate", "+12%")
    temp_dir = os.path.join(pasta, "temp_voz")
    os.makedirs(temp_dir, exist_ok=True)

    lista_concat = []
    timeline_palavras = []
    cursor_tempo = 0.0

    for idx, bloco in enumerate(roteiro["blocos"]):
        mp3_b = os.path.join(temp_dir, f"b_{idx:03d}.mp3")
        json_b = os.path.join(temp_dir, f"b_{idx:03d}.json")
        await sintetizar_bloco(bloco["fala"], voz, rate, mp3_b, json_b)

        with open(json_b, "r", encoding="utf-8") as fj:
            palavras = json.load(fj)

        for p in palavras:
            timeline_palavras.append({
                "bloco": idx,
                "cena": bloco.get("cena", idx),
                "word": p["word"],
                "start": round(cursor_tempo + p["offset"], 3),
                "end": round(cursor_tempo + p["offset"] + p["duration"], 3),
                "destaque": p["word"].strip(".,!?").upper() in [d.upper() for d in bloco.get("destaques", [])]
            })

        dur = duracao_audio(mp3_b)
        cursor_tempo += dur
        lista_concat.append(f"file '{os.path.abspath(mp3_b)}'")

    txt_concat = os.path.join(temp_dir, "lista.txt")
    with open(txt_concat, "w", encoding="utf-8") as fc:
        fc.write("\n".join(lista_concat))

    voz_final = os.path.join(pasta, "voz.mp3")
    subprocess.run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", txt_concat, "-c:a", "libmp3lame", "-q:a", "2", voz_final], check=True)

    saida_ts = {
        "duracao_total": round(cursor_tempo + 0.35, 3),
        "palavras": timeline_palavras
    }
    with open(os.path.join(pasta, "timestamps.json"), "w", encoding="utf-8") as out:
        json.dump(saida_ts, out, ensure_ascii=False, indent=2)

if __name__ == "__main__":
    asyncio.run(main())
