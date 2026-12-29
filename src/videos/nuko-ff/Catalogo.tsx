/** Folha com todas as skins do kit, só para conferir o desenho. */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Mundo} from './mundo';
import {SKINS} from './cria';
import {Ator} from './efeitos';
import {Morro} from './praca';

const L = Object.keys(SKINS) as (keyof typeof SKINS)[];
export const Catalogo: React.FC = () => <AbsoluteFill><Mundo cam={{x: 0, y: -330, d: 1500, sobe: 14}}><Morro />{L.map((k, i) => <Ator key={k} id={`c${k}`} v={SKINS[k]} x={((i % 4) - 1.5) * 235} y={i < 4 ? 0 : -470} z={i < 4 ? 150 : 140} s={0.78} acao="mira" seed={i + 2} />)}</Mundo></AbsoluteFill>;
