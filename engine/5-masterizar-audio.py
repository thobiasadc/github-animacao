import os, sys, subprocess

def main():
    pasta = sys.argv[1]
    video = os.path.join(pasta, "video_sem_audio.mp4")
    voz = os.path.join(pasta, "voz.mp3")
    trilha = os.path.join(pasta, "trilha_sfx.wav")
    final_mp4 = os.path.join(pasta, "final.mp4")

    filtro_audio = (
        "[1:a]aresample=44100,volume=1.0,asplit=2[v1][v2];"
        "[2:a]aresample=44100,volume=0.58[bg];"
        "[bg][v2]sidechaincompress=threshold=0.03:ratio=3.5:attack=15:release=180[duck];"
        "[v1][duck]amix=inputs=2:duration=first:dropout_transition=0,"
        "loudnorm=I=-14:TP=-1.3:LRA=7[aout]"
    )

    cmd = [
        "ffmpeg", "-y",
        "-i", video,
        "-i", voz,
        "-i", trilha,
        "-filter_complex", filtro_audio,
        "-map", "0:v:0",
        "-map", "[aout]",
        "-c:v", "copy",
        "-c:a", "aac",
        "-b:a", "192k",
        "-shortest",
        final_mp4
    ]
    subprocess.run(cmd, check=True)

if __name__ == "__main__":
    main()