/** Renderiza uma parte do pedido: node parte.mjs <numero> <total>. Sai em out/parte-<numero>.mp4 (mudo). */
import {bundle} from '@remotion/bundler';
import {ensureBrowser, renderMedia, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const n = Number(process.argv[2]), de = Number(process.argv[3]), {composition: id, frames = ''} = JSON.parse(fs.readFileSync('pedido-render.json', 'utf8'));
if (!/^[A-Za-z0-9-]{1,60}$/.test(id) || (frames && !/^[0-9]{1,6}-[0-9]{1,6}$/.test(frames))) throw new Error('pedido-render.json invalido');
const browserExecutable = process.env.NAVEGADOR || null, t0 = Date.now(), seg = () => `${Math.round((Date.now() - t0) / 1000)}s`;
if (!browserExecutable) await ensureBrowser();
const serveUrl = await bundle({entryPoint: path.resolve('src/nuko-ff-entry.tsx')});
const chromiumOptions = {gl: process.env.GL || 'swangle'}; // 3D sem placa de vídeo
const composition = await selectComposition({serveUrl, id, browserExecutable, chromiumOptions});
const [a, b] = frames ? frames.split('-').map(Number) : [0, composition.durationInFrames - 1];
if (b >= composition.durationInFrames || a > b) throw new Error(`frames ${frames} fora do video, que vai de 0 a ${composition.durationInFrames - 1}`);
const q = b - a + 1, ini = a + Math.floor((q * n) / de), fim = a + Math.floor((q * (n + 1)) / de) - 1;
if (fim < ini) { console.log(`parte ${n}: vazia`); process.exit(0); }
console.log(`parte ${n}: quadros ${ini}-${fim}, preparou em ${seg()}`);
await renderMedia({composition, serveUrl, browserExecutable, chromiumOptions, timeoutInMilliseconds: 120000, codec: 'h264', crf: 19, muted: true, concurrency: Number(process.env.ABAS) || 2, frameRange: [ini, fim], outputLocation: `out/parte-${n}.mp4`});
console.log(`parte ${n}: pronta em ${seg()}`);
process.exit(0);
