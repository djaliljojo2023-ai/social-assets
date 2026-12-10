import fs from 'fs'; import { execFileSync } from 'child_process';
import { clip, done } from './anim.mjs';
const [, , part, parts] = process.argv;
const reels = JSON.parse(fs.readFileSync('w2b/reels.json'));
for (const [k, r] of reels.entries()) {
  if (k % +parts !== +part) continue;
  const dur = r.scenes.length > 4 ? 2.7 : 3.4;
  const files = [];
  for (const [i, h] of r.scenes.entries()) { const f = `w2b/${r.id}-c${i}.mp4`; await clip(h, f, dur); files.push(f); }
  const T = 0.5, n = files.length, total = dur * n - T * (n - 1);
  execFileSync('python3', ['music.py', r.music, String(total + 0.2), `w2b/${r.id}-music.m4a`, String(k + 3)]);
  const inputs = files.flatMap(f => ['-i', f]);
  const fl = []; let prev = '0:v', off = 0;
  const tr = ['fade', 'smoothleft', 'fadeblack', 'smoothup', 'circleopen'];
  for (let i = 1; i < n; i++) { off += dur - T; fl.push(`[${prev}][${i}:v]xfade=transition=${tr[(i - 1) % tr.length]}:duration=${T}:offset=${off.toFixed(2)}[x${i}]`); prev = `x${i}`; }
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-i', `w2b/${r.id}-music.m4a`, '-filter_complex', fl.join(';'), '-map', `[${prev}]`, '-map', `${n}:a`,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', `w2b/${r.id}.mp4`]);
  files.forEach(f => fs.unlinkSync(f));
  console.log('done', r.id, total.toFixed(1) + 's');
}
await done();
