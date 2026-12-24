/** Renders all spoken lines with Piper: npx tsx scripts/voices.ts <voice.onnx> <out dir>. Needs `piper` and `ffmpeg`. */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { CLUTCH_SAY, COACH_SAY, FAULTS, NAV_SAY } from '../src/sim/catalog';
const [model, out, only = ''] = process.argv.slice(2); // only: id prefix
const lines = [...Object.entries(FAULTS).map(([k, f]) => ['f_' + k, f.say, 'c']), ...Object.entries(COACH_SAY).map(([k, s]) => ['c_' + k, s, 'c']), ...Object.entries(CLUTCH_SAY).map(([k, s]) => ['k_' + k, s, 'c']), ...Object.entries(NAV_SAY).map(([k, s]) => ['n_' + k, s, 'n'])].filter(([id]) => id.startsWith(only));
for (const [id, text, who] of lines) {
  const wav = `${out}/${id}.wav`;
  execFileSync(process.env.PIPER ?? 'piper', ['-m', model, '-f', wav, '--length-scale', who === 'n' ? '1.05' : '0.95'], { input: text, stdio: ['pipe', 'ignore', 'ignore'] });
  const fx = who === 'n' ? 'asetrate=22050*1.13,aresample=44100,atempo=0.92,highpass=f=180' : 'aresample=44100,highpass=f=80';
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', wav, '-af', `${fx},loudnorm=I=-18:TP=-2`, '-ac', '1', '-ar', '32000', '-c:a', 'libmp3lame', '-b:a', '48k', `${out}/${id}.mp3`]);
  fs.unlinkSync(wav);
}
console.log(lines.length, 'lines');
