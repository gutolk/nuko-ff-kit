/** Tronco e roupa: forma simples com o desenho da camisa projetado de frente e de costas. Origem no quadril; ombro em y = 0,86. */
import * as THREE from 'three';
import {bola, caixa, capsula, escurece, K, peca, pintura, tinta, V} from './toon';
import type {Visual} from '../nuko-ff/cria';
const camisa = (v: Visual) => pintura(1024, 512, (g) => {
  g.fillStyle = v.blusa; g.fillRect(0, 0, 1024, 512); g.lineJoin = g.lineCap = 'round';
  for (const cx of [256, 768]) {
    const frente = cx === 256; g.save(); g.translate(cx, 256); g.strokeStyle = K; g.lineWidth = 10;
    if (v.jaqueta) { g.fillStyle = v.jaqueta; if (frente) { g.fillRect(-256, -256, 176, 512); g.fillRect(80, -256, 176, 512); g.beginPath(); g.moveTo(-80, -256); g.lineTo(-80, 256); g.moveTo(80, -256); g.lineTo(80, 256); g.stroke(); } else g.fillRect(-256, -256, 512, 512); if (v.listra) { g.fillStyle = v.listra; g.fillRect(-256, 30, frente ? 170 : 256, 34); g.fillRect(frente ? 86 : 0, 30, frente ? 170 : 256, 34); } }
    if (frente && v.emblema) { g.fillStyle = v.detalhe ?? '#ffc42e'; g.beginPath(); if (v.emblema === 'raio') { [[26, -92], [-54, 24], [-6, 24], [-30, 104], [58, -22], [8, -22]].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.stroke(); } else if (v.emblema === 'caveira') { g.arc(0, -20, 62, 0, 7); g.rect(-36, 22, 72, 44); g.fill(); g.fillStyle = K; g.beginPath(); g.arc(-24, -14, 16, 0, 7); g.arc(24, -14, 16, 0, 7); g.fill(); } else { g.font = '800 170px Poppins, sans-serif'; g.textAlign = 'center'; g.fillText(v.emblema === 'nota' ? '♪' : '$', 0, 60); } }
    if (v.tatuagem && v.blusa === v.pele) { g.strokeStyle = v.tatuagem; g.lineWidth = 12; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 40, -120); g.quadraticCurveTo(s * 150, -90, s * 120, 10); g.moveTo(s * 70, -70); g.quadraticCurveTo(s * 120, -50, s * 96, 0); g.stroke(); } if (frente) { g.lineWidth = 8; g.strokeStyle = escurece(v.pele, 0.7); g.beginPath(); g.moveTo(-90, -34); g.quadraticCurveTo(-44, 0, 0, -34); g.quadraticCurveTo(44, 0, 90, -34); g.moveTo(0, 20); g.lineTo(0, 130); g.stroke(); } }
    g.globalAlpha = 0.5; for (let i = 0; i < 9; i++) { const sx = i % 2 ? 1 : -1, y = -150 + i * 44; g.strokeStyle = i % 3 ? 'rgba(20,14,40,.5)' : 'rgba(255,255,255,.75)'; g.lineWidth = 7; g.beginPath(); g.moveTo(sx * 235, y); g.quadraticCurveTo(sx * 170, y + 20, sx * (105 + 20 * (i % 3)), y + 6); g.stroke(); } g.globalAlpha = 1; if (frente && v.blusa !== v.pele) { g.strokeStyle = escurece(v.blusa, 0.6); g.lineWidth = 14; g.beginPath(); g.ellipse(0, -262, 104, 66, 0, 0, Math.PI); g.stroke(); }
    g.restore();
  }
});
export const montaTronco = (v: Visual) => {
  const g = new THREE.Group(), geo = new THREE.LatheGeometry([[0, -0.2], [0.34, -0.19], [0.5, -0.04], [0.53, 0.2], [0.55, 0.5], [0.58, 0.72], [0.5, 0.94], [0.24, 1.06], [0, 1.07]].map(([x, y]) => new THREE.Vector2(x, y)), 36).scale(1, 1, 0.8), p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) / 1.0, fr = p.getZ(i) >= 0; uv.setXY(i, fr ? 0.25 + x * 0.42 : 0.75 - x * 0.42, (p.getY(i) + 0.05) / 1.02); }
  g.add(peca(geo, tinta('#fff', {map: camisa(v), borda: 0.14})));
  const cal = peca(new THREE.CylinderGeometry(0.55, 0.5, 0.32, 30).scale(1, 1, 0.82), v.calca); cal.position.y = -0.02; g.add(cal);
  const cin = peca(new THREE.CylinderGeometry(0.565, 0.565, 0.12, 30).scale(1, 1, 0.84), v.cinto ?? escurece(v.calca, 0.7)); cin.position.y = 0.13; g.add(cin); const fiv = peca(caixa(0.17, 0.14, 0.05, 0.03), '#ffc42e', 0.6); fiv.position.set(0, 0.13, 0.48); g.add(fiv);
  if (v.corrente) { const ou = tinta('#ffc42e', {brilho: 0.7}); for (let i = 0; i < 13; i++) { const a = -1.25 + (i / 12) * 2.5, b = peca(new THREE.TorusGeometry(0.07, 0.032, 8, 14), ou, 0.6); b.position.set(Math.sin(a) * 0.4, 0.92 - 0.3 * Math.cos(a), 0.24 + 0.26 * Math.cos(a)); b.rotation.set(0.3, i % 2 ? 0.9 : -0.3, a * 0.6); g.add(b); } const me = peca(new THREE.CylinderGeometry(0.15, 0.15, 0.06, 6).rotateX(Math.PI / 2), ou, 0.8); me.position.set(0, 0.5, 0.53); g.add(me); }
  if (v.lenco) { const l = peca(new THREE.TorusGeometry(0.34, 0.11, 12, 30).scale(1, 0.92, 1), v.lenco); l.rotation.x = Math.PI / 2 - 0.12; l.position.y = 0.95; g.add(l); const n = peca(new THREE.ConeGeometry(0.2, 0.36, 4), v.lenco); n.rotation.set(Math.PI, 0, 0); n.scale.z = 0.4; n.position.set(0, 0.74, 0.42); g.add(n); }
  if (v.mochila) { const m = peca(caixa(0.72, 0.8, 0.4, 0.16), v.mochila); m.position.set(0, 0.52, -0.52); const b = peca(caixa(0.5, 0.32, 0.16, 0.08), escurece(v.mochila, 0.85)); b.position.set(0, 0.36, -0.74); g.add(m, b); for (const s of [-1, 1]) { const a = peca(new THREE.TorusGeometry(0.34, 0.045, 8, 22, Math.PI * 1.1), escurece(v.mochila, 0.75), 0.7); a.rotation.set(0, Math.PI / 2, -0.15); a.position.set(s * 0.3, 0.6, 0.06); g.add(a); } }
  return g;
};
export {capsula, V};
