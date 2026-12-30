/** Personagem 3D de desenho: cabeça grande (perto de 45% da altura), corpo pequeno, membros com cotovelo e joelho. Usa o mesmo `Visual` do kit 2D, então todo o elenco já funciona. */
import * as THREE from 'three';
import {bola, caixa, capsula, escurece, K, matContorno, pano, peca, pintura, repinta, sorte, tinta, V} from './toon';
import {desenhaRosto, EstadoRosto} from './rosto';
import type {Pose3, P3} from './poses';
import type {Rosto, Visual} from '../nuko-ff/cria';
import {montaCabeca} from './cabeca';
import {montaTronco} from './roupa';

export type Estado = {x: number; y?: number; z?: number; vira: number; pose: Pose3; rosto: Rosto; olha?: [number, number]; boca?: number; f: number; amassa?: number; s?: number; tomba?: number; mexe?: number};
const CIMA = V(0, 1, 0), QA = new THREE.Quaternion();
/** Cápsula de tamanho fixo levada de um ponto a outro. */
const osso = (r: number, l: number, m: THREE.Material) => { const g = capsula(r, l), o = peca(g, m); o.userData.l = l + r * 0.4; return o; };
const liga = (o: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3) => { const d = b.clone().sub(a), n = d.length() || 1e-3; o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.copy(QA.setFromUnitVectors(CIMA, d.multiplyScalar(1 / n))); o.scale.set(1, n / o.userData.l, 1); };
/** Cotovelo ou joelho: dobra para o lado de `polo`. Devolve [junta, ponta alcançável]. */
const dobra = (a: THREE.Vector3, b: THREE.Vector3, L: number, polo: THREE.Vector3): [THREE.Vector3, THREE.Vector3] => {
  const d = b.clone().sub(a), n = Math.min(d.length(), 2 * L - 0.01), u = d.normalize(), h = Math.sqrt(Math.max(0, L * L - (n * n) / 4)), p = polo.clone().addScaledVector(u, -polo.dot(u)).normalize();
  return [a.clone().addScaledVector(u, n / 2).addScaledVector(p, h), a.clone().addScaledVector(u, n)];
};
export class Boneco {
  raiz = new THREE.Group(); corpo = new THREE.Group(); tronco = new THREE.Group(); cabeca = new THREE.Group(); maoD = new THREE.Group(); maoE = new THREE.Group(); arma = new THREE.Group();
  private ossos: Record<string, THREE.Object3D> = {}; private pes: THREE.Object3D[] = []; private tex: THREE.CanvasTexture; private chave = ''; private molas: ((f: number, k: number) => void)[]; private v: Visual;
  constructor(v: Visual) {
    this.v = v; this.raiz.add(this.corpo); this.corpo.add(this.tronco); this.tex = pintura(1024, 1024, (g) => desenhaRosto(g, v, {rosto: 'normal', olha: [0, 0], boca: 0, pisca: 0}));
    const cm = v.manga ?? v.blusa, nu = cm === v.pele, manga = tinta('#fff', {map: pano(cm, nu ? 'pele' : 'liso', 2)}), pele = tinta(v.pele), curta = nu || (!v.jaqueta && !v.luva), perna = (c: string, n: number) => tinta('#fff', {map: pano(c, 'jeans', n)}), braco = curta ? tinta('#fff', {map: pano(v.pele, 'pele', 3)}) : manga, luva = v.luva ? tinta(v.luva) : pele;
    const ch = montaCabeca(v, this.tex); this.cabeca.add(ch.grupo); this.molas = ch.molas; this.tronco.add(montaTronco(v), this.cabeca);
    for (const s of ['D', 'E']) {
      const cc = s === 'D' && v.calcaF ? v.calcaF : v.calca, b1 = osso(0.215, 0.36, manga), b2 = osso(0.18, 0.38, braco), p1 = osso(0.275, 0.32, perna(cc, 2)), p2 = osso(0.25, 0.32, perna(cc, s === 'D' ? 3 : 4));
      if (curta && !nu) { const p = peca(new THREE.TorusGeometry(0.2, 0.05, 8, 20), v.detalhe ?? escurece(cm, 0.8), 0.7); p.rotation.x = Math.PI / 2; p.position.y = 0.2; b1.add(p); } const ba = peca(new THREE.TorusGeometry(0.235, 0.05, 8, 20), escurece(cc, 0.82), 0.7); ba.rotation.x = Math.PI / 2; ba.position.y = 0.2; p2.add(ba);
      Object.assign(this.ossos, {[`b1${s}`]: b1, [`b2${s}`]: b2, [`p1${s}`]: p1, [`p2${s}`]: p2}); this.corpo.add(b1, b2, p1, p2);
      if (v.faixaCalca) for (const p of [p1, p2]) { const x = new THREE.Mesh(capsula(0.075, 0.42), tinta(v.faixaCalca)); x.position.set(s === 'D' ? -0.215 : 0.215, 0, 0); p.add(x); }
      if (v.tatuagem) { const a = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.03, 6, 18), tinta(v.tatuagem)); a.rotation.x = Math.PI / 2; const c = a.clone(); c.position.y = 0.13; b2.add(a, c); }
      const m = s === 'D' ? this.maoD : this.maoE, palma = peca(bola(0.225, 18), luva); palma.scale.set(0.9, 0.98, 1.05); const dedo = peca(capsula(0.066, 0.1), luva); dedo.position.set(s === 'D' ? 0.13 : -0.13, 0.07, 0.11); dedo.rotation.z = s === 'D' ? -0.8 : 0.8; m.add(palma, dedo); for (let i = 0; i < 3; i++) { const d = peca(capsula(0.07, 0.09), luva, 0.8); d.position.set((s === 'D' ? 1 : -1) * 0.02, 0.12 - i * 0.115, 0.19); d.rotation.set(0.2, 0, Math.PI / 2); m.add(d); } this.corpo.add(m);
      const pe = this.sapato(v, pele); this.pes.push(pe); this.corpo.add(pe);
    }
    this.maoD.add(this.arma);
  }
  private sapato(v: Visual, pele: THREE.Material) {
    const g = new THREE.Group();
    if (v.pe === 'chinelo' || v.pe === 'descalco') {
      const p = peca(bola(0.24, 20), pele); p.scale.set(0.86, 0.6, 1.5); p.position.set(0, 0.2, 0.12); g.add(p); for (let i = 0; i < 4; i++) { const d = peca(bola(0.075, 10), pele, 0.7); d.position.set(-0.13 + i * 0.088, 0.17, 0.47 - Math.abs(i - 1.2) * 0.02); g.add(d); }
      if (v.pe === 'chinelo') { const c = v.sapato ?? '#59d8ff', sola = peca(caixa(0.46, 0.09, 0.92, 0.045), c); sola.position.set(0, 0.05, 0.12); g.add(sola); for (const s of [-1, 1]) { const t = peca(capsula(0.035, 0.26), c, 0.6); t.position.set(s * 0.11, 0.3, 0.24); t.rotation.set(1.15, 0, s * 0.62); g.add(t); } }
    } else { const c = v.sapato ?? '#eceaf2', cor = peca(bola(0.3, 22), c); cor.scale.set(0.92, 0.72, 1.4); const bico = peca(bola(0.2, 16), escurece(c, 1.35), 0.7); bico.scale.set(1.12, 0.66, 0.8); bico.position.set(0, 0.2, 0.42); const lado = [-1, 1].map((q) => { const t = new THREE.Mesh(caixa(0.03, 0.1, 0.26, 0.012), tinta('#59d8ff')); t.position.set(q * 0.268, 0.24, 0.1); t.rotation.x = 0.5; return t; }); g.add(bico, ...lado); cor.position.set(0, 0.24, 0.13); const sola = peca(new THREE.CylinderGeometry(0.5, 0.52, 0.13, 26).scale(0.58, 1, 0.88), '#fbfaf6'); sola.position.set(0, 0.065, 0.13); const cano = peca(new THREE.CylinderGeometry(0.22, 0.24, 0.2, 18), c); cano.position.set(0, 0.36, -0.04); g.add(cor, sola, cano); for (let i = 0; i < 2; i++) { const l = new THREE.Mesh(capsula(0.022, 0.18), tinta('#fff')); l.rotation.z = Math.PI / 2; l.position.set(0, 0.43 - i * 0.07, 0.2 + i * 0.12); g.add(l); } }
    return g;
  }
  poe(e: Estado) {
    const p = e.pose, q = p.quadril ?? [0, 0, 0], t = p.tronco ?? [0, 0, 0], c = p.cabeca ?? [0, 0, 0], am = e.amassa ?? 0, s = e.s ?? 1;
    this.raiz.position.set(e.x, e.y ?? 0, e.z ?? 0); this.raiz.rotation.set(0, e.vira, 0); this.raiz.scale.set(s * (1 + am * 0.6), s * (1 - am), s * (1 + am * 0.6));
    const T = p.tomba ?? [0, 0, 0]; this.corpo.rotation.set(T[0], T[1], T[2] + (e.tomba ?? 0)); this.corpo.position.y = Math.abs(Math.sin(T[0])) * 0.42;
    this.tronco.position.set(q[0], 1.16 + q[1], q[2]); this.tronco.rotation.set(t[0], t[1], t[2]); this.cabeca.position.set(0, 1.14, 0.02); this.cabeca.rotation.set(c[0] - t[0] * 0.55, c[1] - t[1] * 0.5, c[2] - t[2] * 0.4);
    this.tronco.updateMatrix();
    const de = (x: P3) => V(x[0], x[1], x[2]), no = (x: number, y: number, z: number) => V(x, y, z).applyMatrix4(this.tronco.matrix);
    ([['D', p.mD, -1], ['E', p.mE, 1]] as [string, P3, number][]).forEach(([k, m, l]) => { const a = no(l * 0.52, 0.82, 0), [j, b] = dobra(a, de(m), 0.6, V(l * 0.8, -0.75, -0.5)); liga(this.ossos[`b1${k}`], a, j); liga(this.ossos[`b2${k}`], j, b); const mm = k === 'D' ? this.maoD : this.maoE; mm.position.copy(b); mm.rotation.set(0, 0, 0); });
    ([['D', p.pD, -1], ['E', p.pE, 1]] as [string, P3, number][]).forEach(([k, m, l], i) => { const a = no(l * 0.26, 0.02, 0), alvo = de(m); alvo.y += 0.36; const [j, b] = dobra(a, alvo, 0.47, V(l * 0.14, 0.05, 1)); liga(this.ossos[`p1${k}`], a, j); liga(this.ossos[`p2${k}`], j, b); const pe = this.pes[i]; pe.position.set(b.x, b.y - 0.36, b.z); pe.rotation.set(Math.min(0.9, m[1] * 0.9) * (m[2] < 0 ? 1 : -0.4), l * 0.14, 0); });
    const ar = p.arma ?? [0.5, 0.2]; this.arma.rotation.set(ar[0], ar[1] + t[1] * 0, 0);
    const seed = this.v.blusa.charCodeAt(2), ph = (e.f + seed * 7) % (78 + (seed % 5) * 11), pisca = e.rosto === 'susto' ? 0 : ph < 2 ? 0.55 : ph < 4 ? 1 : ph < 6 ? 0.45 : 0, boca = Math.round((e.boca ?? 0) * 8) / 8, o = (e.olha ?? [0, 0]).map((n) => Math.round(n * 12) / 12) as [number, number];
    const ch = `${e.rosto}|${pisca}|${boca}|${o}`; if (ch !== this.chave) { this.chave = ch; const er: EstadoRosto = {rosto: e.rosto, olha: o, boca, pisca}; repinta(this.tex, (g) => desenhaRosto(g, this.v, er)); }
    this.molas.forEach((m) => m(e.f, e.mexe ?? 0));
  }
}
export {K, matContorno, sorte, escurece};
