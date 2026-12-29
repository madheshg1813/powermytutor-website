// Draws every frame in the repo's own headless browser, in parallel parts, then joins them with the sound.
import { launchHeadlessBrowser } from './repo/core/render/browser.mjs'; import { startStaticServer } from './repo/core/render/server.mjs'; import { spawn, execFileSync } from 'node:child_process'; import fs from 'node:fs';
const FPS = 30, N = Math.round(45.4 * FPS), PARTS = 5; fs.mkdirSync('out', { recursive: true }); const s = await startStaticServer({});
for (const [tag, w, h, ow, oh, crf] of [['wide', 1920, 960, 1600, 800, 24], ['tall', 1080, 1350, 864, 1080, 25]]) {
  const t0 = Date.now(); await Promise.all(Array.from({ length: PARTS }, async (_, k) => {
    const b = await launchHeadlessBrowser(), p = await b.newPage({ viewport: { width: w, height: h } }); await p.goto(`${s.baseUrl}/film/index.html?capture=1`); await p.waitForFunction(() => window.READY, null, { timeout: 60000 });
    const f = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '10', '-pix_fmt', 'yuv420p', `out/${tag}${k}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] }); const done = new Promise((ok) => f.on('close', ok));
    for (let i = Math.floor((N * k) / PARTS); i < Math.floor((N * (k + 1)) / PARTS); i++) { await p.evaluate((t) => { window.seekTo(t); }, i / FPS); const q = await p.screenshot({ type: 'jpeg', quality: 95 }); if (!f.stdin.write(q)) await new Promise((ok) => f.stdin.once('drain', ok)); }
    f.stdin.end(); await done; await b.close();
  }));
  fs.writeFileSync(`out/${tag}.txt`, Array.from({ length: PARTS }, (_, k) => `file '${tag}${k}.mp4'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-i', `out/${tag}.txt`, '-i', 'film/master.wav', '-vf', `scale=${ow}:${oh}:flags=lanczos:in_range=full:in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709,format=yuv420p`, '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-g', '60', '-c:a', 'aac', '-b:a', '112k', '-ar', '48000', '-t', '45.4', '-movflags', '+faststart', `out/explainer-${tag}.mp4`]);
  console.log(tag, Math.round((Date.now() - t0) / 1000) + 's', (fs.statSync(`out/explainer-${tag}.mp4`).size / 1e6).toFixed(2) + 'MB');
}
process.exit(0);
