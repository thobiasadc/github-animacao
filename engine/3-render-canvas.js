const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('playwright');

(async () => {
  const pasta = process.argv[2];
  const modo = process.argv[3] || '--preview';
  const isFinal = modo === '--final';

  const width = isFinal ? 1080 : 540;
  const height = isFinal ? 1920 : 960;
  const fps = isFinal ? 60 : 30;

  const tsPath = path.resolve(pasta, 'timestamps.json');
  const tsData = JSON.parse(fs.readFileSync(tsPath, 'utf-8'));
  const totalFrames = Math.ceil(tsData.duracao_total * fps);

  const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });

  const htmlUrl = 'file://' + path.resolve(pasta, 'cena.html');
  await page.goto(htmlUrl, { waitUntil: 'networkidle' });
  await page.evaluate((data) => { window.TIMESTAMPS = data; }, tsData);

  const outVideo = path.resolve(pasta, 'video_sem_audio.mp4');
  const ffmpeg = spawn('ffmpeg', [
    '-y',
    '-f', 'image2pipe',
    '-vcodec', 'png',
    '-r', String(fps),
    '-i', '-',
    '-c:v', 'libx264',
    '-pix_fmt', 'yuv420p',
    '-preset', isFinal ? 'medium' : 'ultrafast',
    '-crf', isFinal ? '18' : '24',
    outVideo
  ]);

  for (let f = 0; f < totalFrames; f++) {
    await page.evaluate(({ frame, fps }) => {
      if (typeof window.renderFrame === 'function') {
        window.renderFrame(frame, fps);
      }
    }, { frame: f, fps });

    const buffer = await page.screenshot({ type: 'png' });
    if (!ffmpeg.stdin.write(buffer)) {
      await new Promise((resolve) => ffmpeg.stdin.once('drain', resolve));
    }
  }

  ffmpeg.stdin.end();
  await new Promise((resolve) => ffmpeg.on('close', resolve));
  await browser.close();
})();
