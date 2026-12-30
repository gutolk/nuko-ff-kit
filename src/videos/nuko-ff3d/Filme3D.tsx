/**
 * DIRETOR 3D: lê o MESMO formato de cena do diretor antigo (filme.tsx) e filma em 3D de desenho, com contorno, sol e sombra.
 * Um canvas só para o filme inteiro. Tudo é função do quadro, então cada parte pode ser renderizada em uma máquina diferente.
 */
import React from 'react';
import * as THREE from 'three';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {ELENCO, Rosto, SKINS, Visual} from '../nuko-ff/cria';
import {Abate, Clarao, Emblema, FaixaNome, Riscos, SOM, Tarja, Titulo, Trava, vai} from '../nuko-ff/efeitos';
import {CenaF, FPS, relogio} from '../nuko-ff/filme';
import type {Cam} from '../nuko-ff/mundo';
import {Boneco} from './boneco';
import type {Acao3, Ator3, Cena3, Filme3F, Lugar3, Passos, P3, Vivo} from './contrato';
import {abate3, bocaDoCano, caixa3, gelo3, itemNaMao, objeto3, poeira3, tiro3} from './efeitos3d';
import {LUGARES} from './lugares';
import {pose3Suave} from './poses';
import {arLivre} from './lugares/comum';
import {bola, K, solta as soltaTudo, V} from './toon';

const W = 1080, H = 1920, LENTE = 40, FOCO = H / 2 / Math.tan((LENTE * Math.PI) / 360), U = 100;
const SU = (n: number) => n * n * (3 - 2 * n), G = Math.PI / 180;
const passo = <T,>(p: Passos<T> | undefined, t: number, d: T): T => { let v = d; for (const [s, x] of p ?? []) if (t >= s) v = x; return v; };
const entre = (p: Passos<number>, t: number, e = (n: number) => n) => { if (t <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (t < p[i][0]) return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * e((t - p[i - 1][0]) / (p[i][0] - p[i - 1][0])); return p[p.length - 1][1]; };
const cai = (t: number, a: number, q: number) => (t < a ? 0 : Math.exp(-((t - a) * FPS) / q));
const CAMPOS = {x: 0, y: -320, z: 0, d: 1300, sobe: 8, gira: 0, rola: 0};
const VOO = 26;

/** Contas puras da cena: onde cada um está, o que faz e para onde olha. Usadas pelo 3D e pelos letreiros. */
const contas = (c: Cena3) => {
  const tiros = c.tiros ?? [], atores = c.atores ?? [], acha = (id: string) => atores.find((a) => a.id === id);
  const morte = (id: string) => tiros.find((x) => x.em === id && x.derruba)?.s ?? 1e9;
  const z = (a: Ator3, u: number) => (a.zs ? entre(a.zs, u) : a.z ?? 0);
  const rumo = (a: Ator3) => { const g = tiros.find((x) => x.em === a.id && x.derruba), q = g && acha(g.de), m = morte(a.id); return Math.sign(entre(a.x, m) - (q ? entre(q.x, m) : 0)) || 1; };
  const x = (a: Ator3, u: number) => { const m = morte(a.id); return u < m ? entre(a.x, u) : entre(a.x, m) + rumo(a) * 110 * (1 - Math.exp(-((u - m) * FPS) / 7)); };
  const alto = (a: Ator3, u: number) => (a.pulo ?? []).reduce((y, [s, h]) => (u > s && u < s + 0.9 ? h * Math.sin(((u - s) / 0.9) * Math.PI) : y), 0);
  const ja = (u: number) => Math.max(u, 1 / FPS), vx = (a: Ator3, u: number) => x(a, ja(u)) - x(a, ja(u) - 1 / FPS), vz = (a: Ator3, u: number) => z(a, ja(u)) - z(a, ja(u) - 1 / FPS), vel = (a: Ator3, u: number) => Math.hypot(vx(a, u), vz(a, u));
  const acao = (a: Ator3) => (g: number): Acao3 => { const u = g / FPS, q = passo<Acao3 | 'auto'>(a.acao, u, 'auto'), v = vel(a, u); return u > morte(a.id) ? 'morto' : alto(a, u) > 4 ? 'pula' : v > 4.6 ? 'corre' : v > 0.7 ? 'anda' : q !== 'auto' ? q : a.arma === 'ouro' || a.arma === 'neon' ? 'mira' : 'parado'; };
  /** ângulo em rad: 0 olha para +z */
  const angulo = (a: Ator3, u0: number, az: number): number => {
    const u = Math.max(0, Math.min(u0, morte(a.id)));
    if (a.vira) return entre(a.vira, u, SU) * G;
    if (vel(a, u) > 0.7) return Math.atan2(vx(a, u), vz(a, u));
    const alvo = tiros.filter((k) => k.de === a.id).find((k) => k.s >= u - 0.3) ?? tiros.find((k) => k.em === a.id && k.s >= u - 0.3), o = acha((alvo?.de === a.id ? alvo?.em : alvo?.de) ?? '') ?? atores.find((b) => b.id !== a.id);
    if (a.face) { const f = passo(a.face, u, 1); return f * 66 * G + az * 0.4; }
    if (!o) return az * 0.75;
    const real = Math.atan2(x(o, u) - x(a, u), z(o, u) - z(a, u)); let dif = az - real; dif = Math.atan2(Math.sin(dif), Math.cos(dif)); return real + Math.max(-0.42, Math.min(0.42, dif * 0.3));
  };
  const camera = (t: number) => { const p = (c.cam ?? [[0, {}]]) as Passos<Cam>, q = Object.fromEntries((Object.keys(CAMPOS) as (keyof typeof CAMPOS)[]).map((k) => { let u = CAMPOS[k]; return [k, entre(p.map(([s, e]) => { u = e[k] ?? u; return [s, u] as [number, number]; }), t, SU)]; })) as typeof CAMPOS; const s = acha(c.segue ?? ''); if (s) { q.x += x(s, t); q.z += z(s, t); } return q; };
  const caem = tiros.filter((k) => k.derruba), bate = (t: number) => Math.max(0, ...caem.map((k) => cai(t, k.s, 5))), leve = (t: number) => Math.max(0, ...tiros.filter((k) => !k.derruba).map((k) => cai(t, k.s, 3)));
  /** câmera pronta no instante t (tempo da história) */
  const filma = (cam: THREE.PerspectiveCamera, t: number, f: number) => {
    const q = camera(t), b = bate(t), tr = (24 * b + 7 * leve(t)) / U, d = ((q.d - 150 * b) * FOCO) / 1500 / U, el = q.sobe * G, az = -q.gira * G, alvo = V(q.x / U, -q.y / U, q.z / U), vivo = 0.02;
    cam.fov = LENTE; cam.aspect = W / H; cam.near = 0.1; cam.far = 400; cam.position.set(alvo.x + d * Math.cos(el) * Math.sin(az), Math.max(0.25, alvo.y + d * Math.sin(el)), alvo.z + d * Math.cos(el) * Math.cos(az));
    cam.position.x += Math.sin(f * 2.3) * tr + Math.sin(f / 23) * vivo; cam.position.y += Math.cos(f * 2.9) * tr + Math.sin(f / 31) * vivo; cam.up.set(0, 1, 0); cam.lookAt(alvo); cam.rotateZ(-(q.rola + 2.4 * b) * G); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true); return az;
  };
  const hp = (a: Ator3, t: number) => Math.max(0, 100 - tiros.filter((k) => k.em === a.id && !k.erra && t >= k.s).reduce((n, k) => n + (k.derruba ? 100 : (k.dano ?? 40) / 2), 0));
  return {tiros, atores, acha, morte, rumo, x, z, alto, vel, vx, acao, angulo, filma, hp};
};
type Contas = ReturnType<typeof contas>;
const visual = (s: Ator3['skin']): Visual => { const v = typeof s === 'string' ? SKINS[s] : s; if (!v) throw new Error(`skin "${String(s)}" não existe. Use: ${Object.keys(SKINS).join(', ')}, ELENCO ou TURMA[0 a 15]`); return v; };
const coresDe = (v: Visual) => [v.corChapeu ?? v.cabelo ?? v.blusa, v.blusa, v.detalhe ?? '#ffc42e', '#ffffff', v.calca];

/** Cena montada uma vez e reposicionada a cada quadro. */
class Montada {
  s = new THREE.Scene(); cam = new THREE.PerspectiveCamera(); k: Contas; lugar: Lugar3; gente: {a: Ator3; b: Boneco; seed: number}[]; vivos: Vivo[] = []; narra?: Boneco; sol: THREE.DirectionalLight; ceu: THREE.Mesh; frente = new THREE.Scene(); camN = new THREE.PerspectiveCamera(LENTE, W / H, 0.1, 60);
  constructor(public c: Cena3) {
    if (c.volta) throw new Error('`volta` é do motor antigo. No 3D, faça um plano curto por ano, com `titulo`.'); if (!LUGARES[c.lugar ?? 'morro']) throw new Error(`lugar "${c.lugar}" não existe. Use: ${Object.keys(LUGARES).join(', ')}`);
    const k = (this.k = contas(c)), s = this.s, l = (this.lugar = LUGARES[c.lugar ?? 'morro']({clima: c.clima, festa: c.festa, placa: c.placa})); s.add(l.grupo, this.cam); if (c.lugar !== 'quarto') s.add(arLivre(l.luz, c.clima)); this.abre();
    const [cs, fs, ps] = l.luz.sol, sol = (this.sol = new THREE.DirectionalLight(cs, fs)); sol.position.set(...ps); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, {left: -11, right: 11, top: 11, bottom: -11, near: 0.5, far: 60}); sol.shadow.normalBias = 0.035; sol.shadow.radius = 2.5; s.add(sol, sol.target, new THREE.HemisphereLight(...l.luz.hemi)); s.fog = new THREE.Fog(...l.luz.neblina);
    const [a, b, d] = l.luz.ceu.map((x) => new THREE.Color(x)), nv = new THREE.Color(l.luz.nuvem ?? '#fff');
    this.ceu = new THREE.Mesh(bola(180, 32), new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, fog: false, uniforms: {a: {value: a}, b: {value: b}, d: {value: d}, n: {value: nv}, t: {value: 0}, q: {value: c.clima === 'chuva' ? 1 : 0}}, vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
      fragmentShader: `varying vec3 p; uniform vec3 a,b,d,n; uniform float t,q; float h(vec2 x){ return fract(sin(dot(x,vec2(127.1,311.7)))*43758.5453); } float r(vec2 x){ vec2 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ float y = p.y; vec3 c = mix(d,b,smoothstep(-.02,.17,y)); c = mix(c,a,smoothstep(.13,.42,y)); if(q>.5 && y>.01){ vec2 u = vec2(atan(p.x,-p.z)*4.2+t*.0006, y*9.); float m = r(u)*.6 + r(u*2.1+3.)*.28 + r(u*4.3+7.)*.12, e = smoothstep(.53,.57,m)*smoothstep(.02,.12,y); vec3 k = mix(n*.86+a*.1, n, smoothstep(.56,.66,m)); c = mix(c,k,e*.95); } gl_FragColor = vec4(c,1.); \n#include <colorspace_fragment>\n }`})); this.ceu.renderOrder = -10; s.add(this.ceu);
    this.gente = k.atores.map((x, i) => { const v = visual(x.skin), q = new Boneco(v); if (x.arma) q.arma.add(itemNaMao(x.arma, x.texto)); s.add(q.raiz); return {a: x, b: q, seed: x.id.charCodeAt(0) + i * 3}; });
    const F = (n: number) => Math.round(n * FPS), mais = (...v: Vivo[]) => v.forEach((x) => { this.vivos.push(x); s.add(x.grupo); });
    (c.gelo ?? []).forEach((g) => mais(gelo3({x: g.x / U, z: (g.z ?? 0) / U, at: F(g.s), quebra: g.quebra === undefined ? undefined : F(g.quebra), golpes: g.golpes?.map(F), giro: g.giro, skin: g.skin}))); (c.objetos ?? []).forEach((o) => mais(objeto3({...o, x: o.x / U, z: (o.z ?? 0) / U, y: (o.y ?? 0) / U, de: o.de === undefined ? undefined : F(o.de), ate: o.ate === undefined ? undefined : F(o.ate)})));
    k.atores.forEach((x) => { const m = k.morte(x.id); if (m < 1e8) { const px = (k.x(x, m + 2) + 0) / U, pz = k.z(x, m) / U; mais(abate3({x: k.x(x, m) / U, z: pz, at: F(m), cores: coresDe(visual(x.skin))}), caixa3({x: px, z: pz, at: F(m) + VOO})); } x.x.slice(1).forEach(([t1, x1], i) => { const [t0, x0] = x.x[i]; if (Math.abs(x1 - x0) / (t1 - t0) > 130) for (let d = 0; t0 + d < t1; d += 0.2) mais(poeira3({x: k.x(x, t0 + d) / U, z: k.z(x, t0 + d) / U, at: F(t0 + d), dir: x1 > x0 ? -1 : 1})); }); });
    k.tiros.forEach((q) => { const de = k.acha(q.de), em = k.acha(q.em); if (!de || !em) return; const boca = this.boca(de, q.s - 0.1), xa = k.x(em, q.s), za = k.z(em, q.s), l2 = Math.sign(xa - k.x(de, q.s)) || 1; mais(tiro3({de: boca, ate: q.erra ? [xa / U + l2 * 7, 4.6, za / U - 1] : [xa / U, (q.derruba ? 3 : 2) * (em.s ?? 1) + k.alto(em, q.s) / U, za / U], at: F(q.s) - 3, cor: de.arma === 'neon' ? '#59d8ff' : '#ffe14a'})); });
    if (c.narrador) { this.narra = new Boneco(c.narrador.skin ?? ELENCO.liso); this.narra.arma.add(itemNaMao(c.narrador.item ?? 'celular')); const s2 = new THREE.DirectionalLight(cs, fs); s2.position.set(-5, 6, 8); this.frente.add(this.narra.raiz, s2, new THREE.HemisphereLight(...l.luz.hemi)); }
  }
  /** Tira de cena, no plano inteiro, a casa ou árvore que ficaria entre a câmera e os atores. */
  private abre() { const n = Math.ceil(this.c.seg * 6); for (let i = 0; i <= n; i++) { const t = (i / n) * this.c.seg; this.k.filma(this.cam, t, 0); const d = V(0, 0, -1).applyQuaternion(this.cam.quaternion).setY(0).normalize(), p = this.cam.position; this.lugar.grupo.children.forEach((o) => { const q = o.userData.tapa as [number, number, number] | undefined; if (!q) return; const x = q[0] - p.x, z = q[1] - p.z, fr = x * d.x + z * d.z, lado = Math.abs(x * d.z - z * d.x); if (fr > -q[2] && fr < 11 + q[2] && lado < q[2] + Math.max(0, fr) * 0.24) o.visible = false; }); } }
  /** Ponta do cano no mundo, no instante u: põe o boneco na pose e mede. */
  private boca(a: Ator3, u: number): P3 { const g = this.gente.find((q) => q.a === a)!; this.pessoa(g, u, u * FPS, 0); g.b.raiz.updateMatrixWorld(true); const v = g.b.arma.localToWorld(V(...bocaDoCano)); return [v.x, v.y, v.z]; }
  private pessoa({a, b, seed}: {a: Ator3; b: Boneco; seed: number}, t: number, g: number, az: number) {
    const k = this.k, m = k.morte(a.id), u = (t - m) * FPS; b.raiz.visible = !(a.some !== undefined && t > a.some) && u < VOO; if (!b.raiz.visible) return;
    const dor = Math.max(0, ...k.tiros.filter((q) => q.em === a.id && !q.erra && !q.derruba).map((q) => cai(t, q.s, 4))), pousa = (a.pulo ?? []).reduce((n, [p]) => Math.max(n, cai(t, p + 0.9, 4)), 0), arranca = (a.pulo ?? []).reduce((n, [p]) => Math.max(n, t < p ? Math.max(0, 1 - (p - t) * 9) : 0), 0), tranco = Math.max(0, ...k.tiros.filter((q) => q.de === a.id).map((q) => cai(t, q.s - 0.1, 3)));
    const ac = k.acao(a), p = pose3Suave(ac as never, g, seed), q = Math.max(0, Math.min(1, u / 12)), w = k.vel(a, t);
    if (tranco && a.arma) { p.mD = [p.mD[0], p.mD[1] + 0.1 * tranco, p.mD[2] - 0.22 * tranco]; p.mE = [p.mE[0], p.mE[1] + 0.12 * tranco, p.mE[2] - 0.22 * tranco]; p.arma = [(p.arma?.[0] ?? 0) - 0.4 * tranco, p.arma?.[1] ?? 0]; p.tronco = [(p.tronco?.[0] ?? 0) - 0.12 * tranco, p.tronco?.[1] ?? 0, p.tronco?.[2] ?? 0]; }
    if (dor) { p.tronco = [(p.tronco?.[0] ?? 0) - 0.3 * dor, (p.tronco?.[1] ?? 0) + 0.2 * dor, p.tronco?.[2] ?? 0]; p.cabeca = [(p.cabeca?.[0] ?? 0) - 0.3 * dor, p.cabeca?.[1] ?? 0, 0.16 * dor]; }
    let vira = 0; for (let i = 0; i < 6; i++) { let d = k.angulo(a, t - i / FPS, az) - (i ? vira / i : 0); d = Math.atan2(Math.sin(d), Math.cos(d)); vira += (i ? vira / i : 0) + d; } vira /= 6;
    const ros = u > 0 || dor > 0.3 ? 'susto' : passo(a.rosto, t, a.arma === 'ouro' || a.arma === 'neon' ? 'bravo' : ('normal' as Rosto)), fala = ros === 'fala';
    b.poe({x: k.x(a, t) / U, y: (u > 0 ? 1.7 * Math.sin(q * Math.PI) : 0) + k.alto(a, t) / U, z: k.z(a, t) / U, vira: u > 0 ? k.angulo(a, m, az) : vira, pose: p, rosto: fala ? 'normal' : ros, boca: fala ? 0.25 + 0.6 * Math.abs(Math.sin(g * 0.55) * Math.cos(g * 0.21 + seed)) : 0, olha: a.olha ? passo(a.olha, t, [0, 0]) : [Math.sin(Math.floor(g / 37 + seed) * 2.4) * 0.35, 0.05], f: g + seed * 11, amassa: 0.16 * pousa + 0.12 * arranca + 0.07 * dor, s: a.s ?? 1, mexe: Math.min(1, w / 14) + dor});
    b.arma.visible = u <= 0;
  }
  poe(g: number, fc: number) {
    const t = g / FPS, az = this.k.filma(this.cam, t, g); this.ceu.position.copy(this.cam.position); (this.ceu.material as THREE.ShaderMaterial).uniforms.t.value = g; this.lugar.vivo?.(g);
    this.gente.forEach((q) => this.pessoa(q, t, g, az)); this.vivos.forEach((v) => v.poe(g, this.cam));
    const alvo = this.k.filma(new THREE.PerspectiveCamera(), t, 0), c = V(0, 0, -1).applyQuaternion(this.cam.quaternion), foco = this.cam.position.clone().addScaledVector(c, Math.min(26, Math.max(6, this.cam.position.y / Math.max(0.08, -c.y)))); void alvo; const ps = this.lugar.luz.sol[2]; this.sol.target.position.set(foco.x, 0, foco.z); this.sol.position.set(foco.x + ps[0] * 1.6, ps[1] * 1.6, foco.z + ps[2] * 1.6);
    const n = this.c.narrador; if (n && this.narra) { const tc = fc / FPS, vis = tc >= n.s && tc < n.ate, e = (n.esc ?? 1.6) / 2.1, sobe = n.s === 0 ? 0 : vai(fc, n.s * FPS, n.s * FPS + 8, 1, 0); this.narra.raiz.visible = vis; if (vis) { const ros = passo(n.rosto, tc, 'normal' as Rosto), fala = ros === 'fala'; this.narra.poe({x: ((n.x ?? 300) - 540) / 540 * 1.88, y: -1.9 - 2.95 * e - 4 * sobe, z: -9.2, vira: 0.12, pose: pose3Suave(((q: number) => passo(n.acao, q / FPS, 'celular' as Acao3)) as never, fc, 3), rosto: fala ? 'normal' : ros, boca: fala ? 0.25 + 0.6 * Math.abs(Math.sin(fc * 0.55)) : 0, olha: n.olha ?? [0.5, 0.5], f: fc, s: e}); } }
  }
  /** ponto do mundo -> tela */
  tela(p: THREE.Vector3): [number, number, number] { const v = p.clone().project(this.cam); return [(v.x * 0.5 + 0.5) * W, (0.5 - v.y * 0.5) * H, v.z]; }
  pinta(r: THREE.WebGLRenderer) { r.autoClear = true; r.render(this.s, this.cam); if (this.narra?.raiz.visible) { r.autoClear = false; r.clearDepth(); r.render(this.frente, this.camN); } }
  fim() { soltaTudo(this.s); soltaTudo(this.frente); this.sol.shadow.map?.dispose(); }
}

/** Letreiros presos no espaço: vida, nome, dano e fala. Desenhados em SVG para o texto sair nítido. */
const Presos: React.FC<{c: Cena3; g: number}> = ({c, g}) => {
  const {k, cam} = React.useMemo(() => ({k: contas(c), cam: new THREE.PerspectiveCamera()}), [c]), t = g / FPS; k.filma(cam, t, g);
  const tela = (x: number, y: number, z: number) => { const p = V(x / U, y / U, z / U), d = p.distanceTo(cam.position), v = p.project(cam); return {x: (v.x * 0.5 + 0.5) * W, y: (0.5 - v.y * 0.5) * H, s: Math.min(1.5, FOCO / 100 / d), ok: v.z < 1}; };
  const topo = (a: Ator3) => { const ac = k.acao(a)(g); return ((ac === 'agacha' ? 400 : 455) + (visual(a.skin).chapeu === 'coelho' ? 95 : 0)) * (a.s ?? 1) + k.alto(a, t); };
  return <svg width={W} height={H} style={{position: 'absolute', overflow: 'visible'}} fontFamily="Poppins" fontWeight={800} textAnchor="middle" strokeLinejoin="round">
    {k.atores.map((a) => { if (t > k.morte(a.id) || (a.some !== undefined && t > a.some) || (a.vida === false && !a.nome)) return null; const p = tela(k.x(a, t), topo(a), k.z(a, t)); if (!p.ok) return null; const v = k.hp(a, t), cor = v > 50 ? '#49e06a' : v > 25 ? '#ffc42e' : '#ff4040'; return <g key={a.id} transform={`translate(${p.x} ${p.y}) scale(${p.s})`}>{a.vida !== false && <><rect x={-80} y={-26} width={160} height={30} rx={8} fill="#0d0c14" />{[0, 1, 2, 3].map((i) => <rect key={i} x={-74 + i * 37.5} y={-20} width={34 * Math.max(0, Math.min(1, v / 25 - i))} height={18} rx={4} fill={cor} />)}</>}{a.nome && <text y={a.vida !== false ? -40 : -8} fontSize={40} fill={a.corNome ?? '#fff'} stroke={K} strokeWidth={11} paintOrder="stroke">{a.nome}</text>}</g>; })}
    {k.tiros.map((q, i) => { const a = k.acha(q.em), u = g - q.s * FPS; if (!a || q.erra || u < 0 || u > 24) return null; const p = tela(k.x(a, q.s) + 60, topo(a) - 60 + 95 * (1 - Math.exp(-u / 5)), k.z(a, q.s)); return <text key={i} transform={`translate(${p.x + u * 2} ${p.y}) scale(${p.s * vai(u, 0, 4, 0.5, 1.25) * vai(u, 4, 8, 1, 0.85)}) rotate(-6)`} opacity={vai(u, 17, 24, 1, 0)} fontStyle="italic" fontSize={q.derruba ? 150 : 104} fill={q.derruba ? '#ff4a3d' : '#ffe14a'} stroke={q.derruba ? '#fff' : K} strokeWidth={q.derruba ? 18 : 20} paintOrder="stroke">{q.dano ?? (q.derruba ? 201 : 40)}</text>; })}
    {(c.fala ?? []).map((q, i) => { const a = k.acha(q.de), f0 = q.s * FPS, f1 = q.ate * FPS; if (!a || g < f0 || g > f1) return null; const p = tela(k.x(a, t), topo(a) + 20, k.z(a, t)), l = q.texto.length > 16 ? (() => { const w = q.texto.split(' '), m = q.texto.length / 2; let a1 = '', b1 = ''; w.forEach((x) => (a1.length < m && !b1 ? (a1 += `${x} `) : (b1 += `${x} `))); return [a1.trim(), b1.trim()].filter(Boolean); })() : [q.texto], w = Math.max(200, Math.max(...l.map((x) => x.length)) * 35 + 80), h = 66 * l.length + 44, x = Math.max(w / 2 + 24, Math.min(W - w / 2 - 24, p.x)), e = vai(g, f0, f0 + 5, 0.2, 1) * vai(g, f1 - 3, f1, 1, 0.2); return <g key={i} transform={`translate(${x} ${p.y - 26}) scale(${e})`}><path d={`M ${-w / 2} ${-h + 26} q 0 -30 30 -30 H ${w / 2 - 30} q 30 0 30 30 V -34 q 0 30 -30 30 H ${p.x - x + 34} L ${p.x - x} 34 L ${p.x - x - 26} -4 H ${-w / 2 + 30} q -30 0 -30 -30 Z`} fill="#fff" stroke={K} strokeWidth={10} />{l.map((s, j) => <text key={j} y={-h + 66 + j * 64} fontSize={56} fill={K}>{s}</text>)}</g>; })}
  </svg>;
};

const Tela3D: React.FC<{m: Filme3F}> = ({m}) => {
  const f = useCurrentFrame(), c = React.useRef<HTMLCanvasElement>(null), q = React.useRef<{r: THREE.WebGLRenderer; i: number; s?: Montada} | null>(null), relogios = React.useMemo(() => m.cenas.map((x) => relogio(x as CenaF)), [m]);
  const {i, fc, g} = onde(m, relogios, f);
  React.useLayoutEffect(() => {
    if (!q.current) { const r = new THREE.WebGLRenderer({canvas: c.current!, antialias: true, preserveDrawingBuffer: true}); r.setSize(W, H, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; q.current = {r, i: -1}; }
    const e = q.current; if (e.i !== i) { e.s?.fim(); e.s = new Montada(m.cenas[i]); e.i = i; }
    if (e.s) { e.s.poe(g, fc); e.s.pinta(e.r); } else e.r.clear();
  }, [f, g, fc, i, m]);
  React.useEffect(() => () => { q.current?.s?.fim(); q.current?.r.dispose(); q.current?.r.forceContextLoss(); q.current = null; }, []);
  return <><canvas ref={c} width={W} height={H} style={{position: 'absolute', width: W, height: H}} /><Presos key={i} c={m.cenas[i]} g={g} /></>;
};
/** quadro do filme -> cena, quadro dentro dela e quadro da história */
const onde = (m: Filme3F, relogios: number[][], f: number) => { let ini = 0, i = 0; for (; i < m.cenas.length - 1; i++) { const n = relogios[i].length; if (f < ini + n) break; ini += n; } const fc = f - ini, c = m.cenas[i], r = relogios[i], k = c.trava && fc >= c.trava.s * FPS && fc < c.trava.ate * FPS ? Math.round(c.trava.s * FPS) : fc; return {i, fc, ini, g: r[Math.max(0, Math.min(k, r.length - 1))]}; };
const saida = (r: number[], s: number) => { const i = r.findIndex((g) => g >= s * FPS); return i < 0 ? r.length + 999 : i; };

/** Letreiros de tela cheia e som de uma cena, no relógio do filme. */
const PorCima: React.FC<{c: Cena3}> = ({c}) => {
  const f = useCurrentFrame(), r = React.useMemo(() => relogio(c as CenaF), [c]), t = r[Math.min(f, r.length - 1)] / FPS, tiros = c.tiros ?? [], S = (s: number, som: string, v = 0.5) => <Sequence key={`${som}${s}`} from={saida(r, s)} durationInFrames={90}><Audio src={staticFile(`nuko/sfx/${som}.wav`)} volume={v} /></Sequence>;
  return <>
    {tiros.filter((k) => k.lento).map((k) => <React.Fragment key={k.s}><Riscos k={vai(t, k.s - 0.4, k.s - 0.15, 0, 0.8) * vai(t, k.s + 0.12, k.s + 0.4, 1, 0)} /><Tarja k={vai(t, k.s - 0.5, k.s - 0.25, 0, 0.9) * vai(t, k.s + 0.15, k.s + 0.4, 1, 0)} /></React.Fragment>)}
    {tiros.filter((k) => k.derruba).map((k) => <Clarao key={k.s} at={saida(r, k.s)} dur={4} cor="#ffe9a0" />)}{tiros.filter((k) => k.derruba && k.conta).map((k) => <Abate key={k.s} at={saida(r, k.s)} conta={k.conta} />)}{tiros.filter((k) => k.selo).map((k) => <Emblema key={k.s} at={saida(r, k.s)} texto={k.selo!} />)}
    {c.nome && f < c.nome.ate * FPS && <FaixaNome at={c.nome.s * FPS} nome={c.nome.texto} cor={c.nome.cor} borda={c.nome.borda} />}{c.tela}{c.trava && <Trava at={Math.round(c.trava.s * FPS)} ate={Math.round(c.trava.ate * FPS)} />}{c.titulo && <Titulo ate={c.titulo.ate * FPS} linhas={c.titulo.linhas} />}
    {tiros.map((k, i) => <React.Fragment key={i}>{S(k.s - 0.1, k.derruba ? SOM.sniper : SOM.tiro, k.derruba ? 0.55 : 0.42)}{k.derruba && S(k.s, `ff-capa-${1 + (i % 4)}`, 0.8)}{k.lento && S(Math.max(0, k.s - 0.45), 'ff-lento', 0.7)}</React.Fragment>)}{(c.gelo ?? []).map((g, i) => <React.Fragment key={i}>{S(g.s, SOM.geloSobe, 0.55)}{g.quebra !== undefined && S(g.quebra, SOM.geloQuebra, 0.45)}</React.Fragment>)}{(c.som ?? []).map(([s, n, v]) => S(s, n, v))}
  </>;
};
const comNarrador = (m: Filme3F, f: number) => { let a = 0; for (const c of m.cenas) { const n = Math.round(c.seg * FPS); if (f < a + n) return !!c.narrador && (f - a) / FPS >= c.narrador.s && (f - a) / FPS < c.narrador.ate; a += n; } return false; };
export const duracao3 = (m: Filme3F) => m.cenas.reduce((n, c) => n + Math.round(c.seg * FPS), 0);
/** Legenda que entra palavra por palavra, em blocos curtos, no ritmo da fala. */
const LegendaViva: React.FC<{itens: [number, number, string][]; y: (f: number) => number}> = ({itens, y}) => {
  const f = useCurrentFrame(), i = itens.find(([a, b]) => f >= a && f < b); if (!i) return null; let cor = false;
  const ps = i[2].split(' ').map((p) => { if (p.startsWith('*')) cor = true; const q = {t: p.replace(/\*/g, ''), cor}; if (p.replace(/[.!?,]+$/, '').endsWith('*')) cor = false; return q; }), tot = ps.reduce((n, p) => n + p.t.length + 2, 0), dur = (i[1] - i[0]) * 0.8;
  let t = i[0], n = 0; const bl: {t: string; cor: boolean; em: number}[][] = [[]]; ps.forEach((p) => { if (bl[bl.length - 1].length && n + p.t.length > 15) { bl.push([]); n = 0; } bl[bl.length - 1].push({...p, em: t}); n += p.t.length + 1; t += ((p.t.length + 2) / tot) * dur; });
  const b = [...bl].reverse().find((q) => f >= q[0].em) ?? bl[0], vis = b.filter((p) => f >= p.em);
  return <div style={{position: 'absolute', left: 40, right: 40, top: y(f), textAlign: 'center', fontFamily: 'Poppins', fontWeight: 800, fontSize: 84, lineHeight: 1.12, letterSpacing: -1, color: '#fff', WebkitTextStroke: `20px ${K}`, paintOrder: 'stroke fill', textTransform: 'uppercase', filter: `drop-shadow(0 7px 0 ${K})`}}>{vis.map((p, k) => <span key={k} style={{display: 'inline-block', margin: '0 11px', color: p.cor ? '#ffd23a' : '#fff', transform: `scale(${vai(f, p.em, p.em + 4, 0.72, 1)})`}}>{p.t}</span>)}</div>;
};
export const Filme3D: React.FC<{m: Filme3F}> = ({m}) => {
  let de = 0; const f = useCurrentFrame(), cortes: number[] = [];
  const cenas = m.cenas.map((c, i) => { const n = Math.round(c.seg * FPS), at = de; de += n; if (i) cortes.push(at); return <Sequence key={i} from={at} durationInFrames={n}><PorCima c={c} /></Sequence>; });
  return <AbsoluteFill style={{background: '#000'}}>
    <AbsoluteFill style={{filter: 'saturate(1.14) contrast(1.05)'}}><Tela3D m={m} /></AbsoluteFill>
    <AbsoluteFill style={{background: 'radial-gradient(120% 78% at 50% 46%, transparent 60%, rgba(20,8,30,.4))'}} />{cenas}
    {cortes.filter((c) => f >= c && f < c + 4).map((c) => <Clarao key={c} at={c} dur={3} />)}
    <LegendaViva y={(q) => (comNarrador(m, q) ? 1110 : 1390)} itens={(m.legendas ?? []).map(([a, b, s]) => [Math.round(a * FPS), Math.round(b * FPS), s])} />
  </AbsoluteFill>;
};
