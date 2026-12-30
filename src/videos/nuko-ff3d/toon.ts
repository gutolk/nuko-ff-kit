/** Material de desenho em 3D: três tons de luz, luz de borda e contorno escuro por casca invertida. Tudo procedural, sem arquivo de fora. */
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const K = '#1d1826';
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const degrau = (() => { const t = new THREE.DataTexture(new Uint8Array([118, 118, 205, 255, 255, 255, 255, 255].flatMap((n) => [n, n, n, 255])), 8, 1, THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })();

export type OpTinta = {map?: THREE.Texture; brilho?: number; emissive?: string; ei?: number; lado?: THREE.Side; borda?: number; transp?: number};
/** Tinta de desenho. `brilho` liga um reflexo duro (cabelo, capacete, gelo); `borda` é a luz quente no contorno. */
export const tinta = (cor: string, o: OpTinta = {}) => {
  const m = new THREE.MeshToonMaterial({color: cor, gradientMap: degrau, map: o.map ?? null, emissive: o.emissive ?? '#000', emissiveIntensity: o.ei ?? 1, side: o.lado ?? THREE.FrontSide, transparent: o.transp !== undefined, opacity: o.transp ?? 1});
  const b = o.borda ?? 0.22, g = o.brilho ?? 0;
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `
      { vec3 vd = normalize(vViewPosition); float fr = 1.0 - max(0.0, dot(normal, vd)); float cima = clamp(normal.y * .6 + .55, 0., 1.);
        outgoingLight += diffuseColor.rgb * vec3(1.0,.93,.8) * smoothstep(.62,.74,fr) * cima * ${b.toFixed(3)};
        ${g ? `vec3 h = normalize(vd + normalize(vec3(-.45,.8,.5))); outgoingLight += vec3(1.0) * smoothstep(.989,.992,dot(normal,h)) * ${g.toFixed(3)};` : ''} }
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => `t${b}|${g}`;
  return m;
};
/** Contorno: a mesma forma, virada do avesso e engordada na tela, com espessura quase igual de perto e de longe. */
const contornos = new Map<string, THREE.ShaderMaterial>();
export const matContorno = (esp = 1, cor = K) => {
  const k = `${esp}|${cor}`; let m = contornos.get(k);
  if (!m) {
    m = new THREE.ShaderMaterial({side: THREE.BackSide, fog: true, uniforms: {...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), esp: {value: esp}, cor: {value: new THREE.Color(cor)}},
      vertexShader: 'uniform float esp; \n#include <fog_pars_vertex>\n void main(){ vec4 p = modelViewMatrix * vec4(position,1.); vec3 n = normalize(normalMatrix * normal); float d = clamp(-p.z, 3., 26.); p.xyz += n * esp * (.008 + .0024 * d); gl_Position = projectionMatrix * p; vec4 mvPosition = p; \n#include <fog_vertex>\n }',
      fragmentShader: 'uniform vec3 cor; \n#include <fog_pars_fragment>\n void main(){ gl_FragColor = vec4(cor,1.); \n#include <colorspace_fragment>\n#include <fog_fragment>\n }'});
    contornos.set(k, m);
  }
  return m;
};
/** Forma do contorno: vértices do mesmo lugar viram um só, para a casca não rasgar em quina e ponta. */
const cascas = new WeakMap<THREE.BufferGeometry, THREE.BufferGeometry>();
export const casca = (g: THREE.BufferGeometry) => {
  let c = cascas.get(g);
  if (!c) { const q = new THREE.BufferGeometry(); q.setAttribute('position', g.attributes.position.clone()); if (g.index) q.setIndex(g.index.clone()); c = mergeVertices(q, 2e-3); c.computeVertexNormals(); cascas.set(g, c); }
  return c;
};
/** Peça pronta: forma + tinta + contorno + sombra. `c` = espessura do contorno (0 tira). */
export const peca = (g: THREE.BufferGeometry, m: THREE.Material | string, c = 1) => {
  const o = new THREE.Mesh(g, typeof m === 'string' ? tinta(m) : m); o.castShadow = o.receiveShadow = true;
  if (c) { const b = new THREE.Mesh(casca(g), matContorno(c)); b.name = 'contorno'; o.add(b); }
  return o;
};
export const caixa = (w: number, h: number, d: number, r = 0.06) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
export const bola = (r = 1, s = 28) => new THREE.SphereGeometry(r, s, Math.round(s * 0.7));
export const capsula = (r: number, l: number) => new THREE.CapsuleGeometry(r, l, 6, 14);
/** Pinta um desenho 2D numa textura. */
export const pintura = (w: number, h: number, f: (g: CanvasRenderingContext2D) => void) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; f(g);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
export const repinta = (t: THREE.Texture, f: (g: CanvasRenderingContext2D) => void) => { f((t.image as HTMLCanvasElement).getContext('2d')!); t.needsUpdate = true; };
export const escurece = (c: string, k: number) => { const q = new THREE.Color(c); const h = {h: 0, s: 0, l: 0}; q.getHSL(h); q.setHSL(h.h, Math.min(1, h.s * 1.05), Math.max(0, Math.min(1, h.l * k))); return `#${q.getHexString()}`; };
/** Sorteio fixo: o mesmo número dá sempre o mesmo resultado. */
export const sorte = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const solta = (o: THREE.Object3D) => o.traverse((x) => { const m = x as THREE.Mesh; m.geometry?.dispose(); const t = m.material; (Array.isArray(t) ? t : t ? [t] : []).forEach((q) => { const y = q as THREE.MeshToonMaterial; if (!(q instanceof THREE.ShaderMaterial)) { y.map?.dispose(); q.dispose(); } }); });
