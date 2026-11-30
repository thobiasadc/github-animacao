import asyncio, json, os, sys, html, subprocess
import edge_tts

def duracao_audio(caminho):
    cmd = ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", caminho]
    return float(subprocess.check_output(cmd).decode().strip())

def estimar_palavras(texto, dur_total):
    tokens = texto.split()
    total_chars = max(1, sum(len(t) for t in tokens))
    cursor = 0.0
    res = []
    for tok in tokens:
        d = (len(tok) / total_chars) * dur_total
        res.append({"word": tok, "offset": round(cursor, 3), "duration": round(d, 3)})
        cursor += d
    return res

async def sintetizar_bloco(texto, voz, rate, arq_audio, arq_meta):
    texto_seguro = html.escape(texto)
    for tentativa in range(3):
        try:
            communicate = edge_tts.Communicate(texto_seguro, voz, rate=rate, boundary="WordBoundary")
            palavras = []
            with open(arq_audio, "wb") as f:
                async for chunk in communicate.stream():
                    if chunk["type"] == "audio":
                        f.write(chunk["data"])
                    elif chunk["type"] == "WordBoundary":
                        palavras.append({
                            "word": chunk["text"],
                            "offset": float(chunk["offset"]),
                            "duration": float(chunk["duration"])
                        })
            if os.path.exists(arq_audio) and os.path.getsize(arq_audio) > 500:
                dur = duracao_audio(arq_audio)
                if not palavras:
                    palavras = estimar_palavras(texto, dur)
                else:
                    max_end = max(p["offset"] + p["duration"] for p in palavras)
                    fator = 1.0
                    if max_end > dur * 500_000_000:
                        fator = 1_000_000_000.0
                    elif max_end > dur * 5_000_000:
                        fator = 10_000_000.0
                    elif max_end > dur * 500:
                        fator = 1_000.0
                    for p in palavras:
                        p["offset"] = round(p["offset"] / fator, 3)
                        p["duration"] = round(max(0.08, p["duration"] / fator), 3)
                    if max(p["offset"] for p in palavras) > dur * 1.2:
                        palavras = estimar_palavras(texto, dur)
                with open(arq_meta, "w", encoding="utf-8") as fm:
                    json.dump(palavras, fm, ensure_ascii=False, indent=2)
                return
        except Exception:
            await asyncio.sleep(1.5 * (tentativa + 1))

    raw_mp3 = arq_audio + ".raw.mp3"
    from gtts import gTTS; gTTS(text=texto, lang="pt", tld="com.br").save(raw_mp3)
    subprocess.run(["ffmpeg", "-y", "-i", raw_mp3, "-filter:a", "atempo=1.18", arq_audio], check=True)
    dur = duracao_audio(arq_audio)
    palavras = estimar_palavras(texto, dur)
    with open(arq_meta, "w", encoding="utf-8") as fm:
        json.dump(palavras, fm, ensure_ascii=False, indent=2)

async def main():
    pasta = sys.argv[1]
    with open(os.path.join(pasta, "roteiro.json"), "r", encoding="utf-8") as f:
        roteiro = json.load(f)

    voz = roteiro.get("voz", "pt-BR-AntonioNeural")
    rate = roteiro.get("rate", "+15%")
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

        dur = duracao_audio(mp3_b)
        for i, p in enumerate(palavras):
            ini = round(cursor_tempo + p["offset"], 3)
            fim = round(cursor_tempo + (palavras[i + 1]["offset"] if i + 1 < len(palavras) else dur), 3)
            timeline_palavras.append({
                "bloco": idx,
                "cena": bloco.get("cena", idx),
                "word": p["word"],
                "start": ini,
                "end": max(ini + 0.08, fim),
                "destaque": p["word"].strip(".,!?").upper() in [d.upper() for d in bloco.get("destaques", [])]
            })

        cursor_tempo += dur
        lista_concat.append(f"file '{os.path.abspath(mp3_b)}'")

    txt_concat = os.path.join(temp_dir, "lista.txt")
    with open(txt_concat, "w", encoding="utf-8") as fc:
        fc.write("\n".join(lista_concat))

    voz_final = os.path.join(pasta, "voz.mp3")
    subprocess.run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", txt_concat, "-c:a", "libmp3lame", "-q:a", "2", voz_final], check=True)

    saida_ts = {
        "duracao_total": round(cursor_tempo + 0.35, 3), "blocos_meta": roteiro["blocos"],
        "palavras": timeline_palavras
    }
    with open(os.path.join(pasta, "timestamps.json"), "w", encoding="utf-8") as out:
        json.dump(saida_ts, out, ensure_ascii=False, indent=2)

if __name__ == "__main__":
    asyncio.run(main())