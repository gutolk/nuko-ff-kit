import React from 'react';
import * as THREE from 'three';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ELENCO, SKINS, TURMA, Visual} from '../nuko-ff/cria';
import {Boneco} from './boneco'; import {pose3} from './poses'; import {peca, tinta} from './toon';
export const Teste3D: React.FC<{lista?: number}> = ({lista = 0}) => {
  const f = useCurrentFrame(), c = React.useRef<HTMLCanvasElement>(null), q = React.useRef<{r: THREE.WebGLRenderer; s: THREE.Scene; k: THREE.PerspectiveCamera; b: Boneco[]} | null>(null);
  React.useLayoutEffect(() => {
    if (!q.current) {
      const r = new THREE.WebGLRenderer({canvas: c.current!, antialias: true, preserveDrawingBuffer: true}); r.setSize(1080, 1920, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
      const s = new THREE.Scene(); s.background = new THREE.Color('#8fcdf5'); const sol = new THREE.DirectionalLight('#ffe3b0', 2.6); sol.position.set(-6, 11, 8); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, {left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40}); sol.shadow.normalBias = 0.04; s.add(sol, new THREE.HemisphereLight('#bcd8ff', '#c98f5a', 1.7));
      const ch = peca(new THREE.CircleGeometry(60, 40).rotateX(-Math.PI / 2), tinta('#e2a75a', {borda: 0}), 0); ch.castShadow = false; s.add(ch);
      const vs: Visual[] = lista ? [...TURMA] : [ELENCO.liso, SKINS.black, SKINS.thurzin, SKINS.nobru, SKINS.two9, SKINS.since, ELENCO.prime, SKINS.bak, SKINS.dantes]; const b = vs.map((v) => { const x = new Boneco(v); s.add(x.raiz); return x; });
      q.current = {r, s, k: new THREE.PerspectiveCamera(34, 1080 / 1920, 0.1, 200), b};
    }
    const {r, s, k, b} = q.current, ac = ['celular', 'mira', 'corre', 'festa', 'agacha', 'cata', 'cabeca', 'acena', 'caido'] as const;
    b.forEach((x, i) => { const col = i % 3, li = Math.floor(i / 3); x.poe({x: (col - 1) * 2.7, z: -li * 4.2, y: 0, vira: [0.35, 0.8, -0.7][col], pose: pose3(ac[i % 9] as never, f + 8, i), rosto: (['feliz', 'bravo', 'normal', 'susto', 'convencido', 'triste'] as const)[i % 6], boca: i === 0 ? 0.6 : 0, f: f + 30}); });
    k.position.set(0, 9, 17); k.lookAt(0, 1.6, -4); r.render(s, k);
  }, [f, lista]);
  return <AbsoluteFill style={{filter: 'saturate(1.15) contrast(1.05)'}}><canvas ref={c} width={1080} height={1920} /></AbsoluteFill>;
};
