/** O rosto é desenhado numa textura e projetado na frente da cabeça: traço nítido de desenho em cima de volume 3D. Coordenadas do desenho: centro 0,0; a cabeça vai de -512 a 512. */
import {escurece, K} from './toon';
import type {Rosto, Visual} from '../nuko-ff/cria';
export type EstadoRosto = {rosto: Rosto; olha: [number, number]; boca: number; pisca: number};
const TAU = Math.PI * 2;
export const desenhaRosto = (g: CanvasRenderingContext2D, v: Visual, e: EstadoRosto) => {
  const W = g.canvas.width, capuz = v.chapeu === 'capuz', pele = capuz ? '#2a2440' : v.chapeu === 'coelho' ? v.corChapeu ?? v.pele : v.mascara === 'raposa' || v.mascara === 'palhaco' || v.mascara === 'sorriso' ? '#fbf7f0' : v.pele;
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = pele; g.fillRect(0, 0, W, W); g.setTransform(W / 1024, 0, 0, W / 1024, W / 2, W / 2); g.lineJoin = g.lineCap = 'round';
  const traco = (w: number, c = K) => { g.lineWidth = w; g.strokeStyle = c; g.stroke(); }, {rosto, olha, boca, pisca} = e, susto = rosto === 'susto', bravo = rosto === 'bravo' || rosto === 'convencido', triste = rosto === 'triste';
  if (!capuz) { g.fillStyle = escurece(pele, 0.93); g.globalAlpha = 0.55; g.beginPath(); g.ellipse(0, 640, 620, 420, 0, 0, TAU); g.fill(); g.globalAlpha = 1; }
  // bochecha
  if (!capuz && !v.mascara) for (const s of [-1, 1]) { g.fillStyle = 'rgba(232,84,72,.34)'; g.beginPath(); g.ellipse(s * 262, 150, 62, 40, 0, 0, TAU); g.fill(); }
  if (v.chapeu === 'coelho') { g.fillStyle = '#fbf7f0'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 96, 262, 158, 122, s * 0.3, 0, TAU); g.fill(); } g.beginPath(); g.moveTo(0, 190); g.lineTo(0, 236); traco(12); for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { g.beginPath(); g.moveTo(s * 190, 232 + i * 46); g.lineTo(s * 330, 214 + i * 66); traco(9); } }
  if (capuz) { const c = v.olho ?? '#fff'; g.fillStyle = '#4a4266'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 20, -470); g.lineTo(s * 210, -250); g.lineTo(s * 90, -120); g.lineTo(s * 14, -210); g.closePath(); g.fill(); traco(11); g.beginPath(); g.moveTo(s * 400, 40); g.lineTo(s * 190, 130); g.lineTo(s * 120, 330); g.lineTo(s * 330, 420); g.closePath(); g.fill(); traco(11); g.shadowColor = c; g.shadowBlur = 30; g.beginPath(); g.moveTo(s * 250, 120); g.lineTo(s * 205, 210); g.lineTo(s * 262, 250); g.lineTo(s * 214, 350); traco(13, c); g.shadowBlur = 0; } g.beginPath(); g.moveTo(-86, 300); g.lineTo(-30, 276); g.lineTo(0, 300); g.lineTo(30, 276); g.lineTo(86, 300); traco(13); }
  const oy = 10, ox = 146, R = 110;
  for (const s of [-1, 1]) {
    g.save(); g.translate(s * (ox + (capuz ? 24 : 0)), oy);
    if (capuz || v.mascara === 'raposa') { g.scale(1.42, 1.42);
      const c = capuz ? v.olho ?? '#fff' : K; g.beginPath(); g.moveTo(-s * 78, 34); g.quadraticCurveTo(0, -62, s * 96, -52); g.quadraticCurveTo(s * 52, 44, -s * 78, 34); g.closePath();
      if (pisca > 0.6) { g.beginPath(); g.moveTo(-60, 0); g.lineTo(60, 0); traco(16, c); } else { if (capuz) { g.shadowColor = c; g.shadowBlur = 46; } g.fillStyle = c; g.fill(); g.shadowBlur = 0; g.fillStyle = '#fff'; g.globalAlpha = 0.75; g.beginPath(); g.ellipse(s * 14, -10, 24, 12, -s * 0.4, 0, TAU); g.fill(); }
      g.restore(); continue;
    }
    const ry = R * (susto ? 1.1 : 1);
    g.beginPath(); g.ellipse(0, 0, R, ry, 0, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.save(); g.clip();
    g.fillStyle = 'rgba(60,70,130,.2)'; g.beginPath(); g.ellipse(0, -ry * 0.98, R * 1.3, ry * 0.5, 0, 0, TAU); g.fill();
    const ix = olha[0] * 30, iy = -olha[1] * 28, ir = susto ? 46 : 68; g.beginPath(); g.arc(ix, iy, ir, 0, TAU); { const q = g.createLinearGradient(0, iy - ir, 0, iy + ir); q.addColorStop(0, escurece(v.olho ?? '#7a5236', 0.55)); q.addColorStop(1, escurece(v.olho ?? '#7a5236', 1.5)); g.fillStyle = q; } g.fill(); traco(12, escurece(v.olho ?? '#6a4128', 0.45));
    g.fillStyle = K; g.beginPath(); g.arc(ix, iy, ir * 0.5, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(ix - ir * 0.36, iy - ir * 0.42, ir * 0.32, 0, TAU); g.fill(); g.beginPath(); g.arc(ix + ir * 0.4, iy + ir * 0.4, ir * 0.15, 0, TAU); g.fill();
    // pálpebra: fecha no piscar, desce de lado no bravo e no triste
    const fecha = Math.max(pisca, rosto === 'convencido' ? 0.36 : bravo ? 0.27 : triste ? 0.24 : susto ? 0 : 0.03), inc = bravo ? s * 0.26 : triste ? -s * 0.24 : 0; g.rotate(inc); g.fillStyle = v.mascara === 'ninja' && v.chapeu ? pele : pele; g.fillRect(-200, -260, 400, 260 - ry + 2 * ry * fecha); g.beginPath(); g.moveTo(-200, -ry + 2 * ry * fecha); g.lineTo(200, -ry + 2 * ry * fecha); traco(13);  g.restore();
    g.beginPath(); g.ellipse(0, 0, R, ry, 0, 0, TAU); traco(15); g.restore();
  }
  // sobrancelha
  if (!capuz && v.mascara !== 'raposa' && v.mascara !== 'sorriso' && v.oculos !== 'esqui' && v.oculos !== 'escuro') for (const s of [-1, 1]) { const y = -150 - (susto ? 52 : rosto === 'feliz' ? 34 : 0), i = bravo ? 38 : triste ? -34 : susto ? -14 : 12; g.beginPath(); g.moveTo(s * 62, y + i); g.quadraticCurveTo(s * 140, y - 26, s * 226, y - i * 0.5 + 6); traco(42, v.cabelo ? escurece(v.cabelo, 0.8) : K); }
  // boca
  if (!capuz && !(v.mascara && v.mascara !== 'palhaco') && !v.barba) {
    const y = 262, ab = Math.max(boca * 1.25, rosto === 'feliz' ? 0.8 : susto ? 0.9 : 0);
    if (ab > 0.08) {
      const w = susto ? 52 : rosto === 'feliz' ? 150 : 112 - 20 * ab, h = (susto ? 92 : 108) * ab;
      g.beginPath(); if (susto) g.ellipse(0, y, w, h, 0, 0, TAU); else { g.moveTo(-w, y - 22); g.quadraticCurveTo(0, y - (rosto === 'triste' ? 60 : 12), w, y - 22); g.quadraticCurveTo(w * 0.72, y - 22 + h * 1.35, 0, y - 22 + h * 1.35); g.quadraticCurveTo(-w * 0.72, y - 22 + h * 1.35, -w, y - 22); } g.closePath();
      g.fillStyle = '#6d1526'; g.fill(); g.save(); g.clip(); g.fillStyle = '#f2707c'; g.beginPath(); g.ellipse(0, y + h * 1.12, w * 0.62, h * 0.52, 0, 0, TAU); g.fill(); if (!susto) { g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-w * 0.8, y - 40, w * 1.6, 34 + 16 * ab, 14); g.fill(); } g.restore(); traco(14);
    } else { g.beginPath(); if (triste) { g.moveTo(-64, y + 22); g.quadraticCurveTo(0, y - 28, 64, y + 22); } else if (rosto === 'convencido') { g.moveTo(-56, y + 6); g.quadraticCurveTo(26, y + 34, 86, y - 30); } else if (bravo) { g.moveTo(-60, y + 6); g.quadraticCurveTo(0, y - 12, 60, y + 6); } else { g.moveTo(-60, y - 4); g.quadraticCurveTo(0, y + 28, 60, y - 4); } traco(16); }
  }
  // máscaras de pano
  if (v.mascara === 'ninja' || v.mascara === 'bandana' || v.mascara === 'dentes') {
    const c = v.corMascara ?? '#2b2740', dy = Math.max(0, boca) * 22; g.beginPath(); g.moveTo(-620, 92); g.quadraticCurveTo(-240, 128, 0, 106); g.quadraticCurveTo(240, 128, 620, 92); g.lineTo(620, 700); g.lineTo(-620, 700); g.closePath(); g.fillStyle = c; g.fill(); traco(14);
    g.strokeStyle = escurece(c, 0.72); g.lineWidth = 10; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 330, 190); g.quadraticCurveTo(s * 190, 236, s * 110, 214); g.stroke(); g.beginPath(); g.moveTo(s * 300, 330); g.quadraticCurveTo(s * 190, 340, s * 120, 300 + dy); g.stroke(); }
    if (v.mascara === 'dentes') { g.beginPath(); g.moveTo(-230, 220); g.quadraticCurveTo(0, 300, 230, 220); g.quadraticCurveTo(190, 380 + dy, 0, 392 + dy); g.quadraticCurveTo(-190, 380 + dy, -230, 220); g.fillStyle = '#fbfaf6'; g.fill(); traco(13); g.lineWidth = 9; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * 58, 250 + 18 * (1 - Math.abs(i) / 3)); g.lineTo(i * 54, 380 - Math.abs(i) * 14 + dy); g.stroke(); } g.beginPath(); g.moveTo(-205, 300); g.quadraticCurveTo(0, 350 + dy, 205, 300); g.stroke(); }
  }
};
