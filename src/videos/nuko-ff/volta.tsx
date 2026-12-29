/**
 * VOLTA NO TEMPO: o mesmo jogador corre para trás e, a cada batida, muda o ano, a roupa e o lugar. Para no ano da história.
 * Use como cena do diretor: {seg: 7, volta: {anos: [[2026, TURMA[0], 'praca'], [2025, ...], ..., [2020, 'black', 'morro']]}}
 * Os anos descem. `passo` = segundos por ano (0,6 é bom); o último ano fica até o fim da cena, com a câmera chegando perto.
 */
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {K, SKINS, Visual} from './cria';
import {Ator, Clarao, vai} from './efeitos';
import {Mundo} from './mundo';
import {Campo, Fabrica, Morro, Praca} from './praca';

export type VoltaF = {anos: [number, keyof typeof SKINS | Visual, ('fabrica' | 'morro' | 'praca' | 'campo')?][]; passo?: number; /** frase pequena sob o último ano */ chegada?: string};
const LUGAR = {fabrica: () => <Fabrica />, morro: () => <Morro />, praca: () => <Praca plateia={false} />, campo: () => <Campo />};
export const batidasVolta = (v: VoltaF) => v.anos.slice(1).map((_, i) => (i + 1) * (v.passo ?? 0.6));

export const Volta: React.FC<{v: VoltaF}> = ({v}) => {
  const f = useCurrentFrame(), n = (v.passo ?? 0.6) * 30, i = Math.min(v.anos.length - 1, Math.floor(f / n)), fim = i === v.anos.length - 1, u = f - i * n;
  const [ano, skin, lugar = 'praca'] = v.anos[i], anda = fim ? vai(u, 0, 14, 1, 0) : 1, chega = fim ? vai(u, 4, 34, 0, 1) : 0;
  const x = 260 - (f % n) * (520 / n) * anda, lado = i % 2 ? 1 : -1;
  const pula = interpolate(u, [0, 3, 7], [1.5, 0.94, 1], {extrapolateRight: 'clamp'});
  return (
    <>
      <Mundo cam={{x: fim ? 0 : x * 0.35, y: -330, d: 1420 - 380 * chega - 90 * Math.exp(-u / 4), sobe: 9 - 4 * chega, gira: lado * (16 - 10 * Math.min(1, u / n)) * (1 - 0.8 * chega), rola: lado * 2.2 * Math.exp(-u / 5)}} clima={fim ? 'tarde' : 'dia'} treme={7 * Math.exp(-u / 3)}>
        {LUGAR[lugar]()}
        <Ator id={`v${i}`} v={typeof skin === 'string' ? SKINS[skin] : skin} x={fim ? 260 - 260 * vai(u, 0, 14, 0, 1) : x} face={-1} acao={fim && u > 13 ? 'parado' : 'corre'} vel={fim && u > 13 ? 0 : -24} rosto={fim ? 'feliz' : 'normal'} seed={3} s={1.12} />
      </Mundo>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(540 455) rotate(${-3 * lado * (1 - chega)}) scale(${pula * (1 + 0.12 * chega)})`} fontFamily="Poppins" fontWeight={800} textAnchor="middle" stroke={K} strokeLinejoin="round" paintOrder="stroke">
          <text fontSize={290} strokeWidth={46} letterSpacing={-8} fill={fim ? '#ffc42e' : '#fff'}>{ano}</text>
          {fim && v.chegada && <text y={112} fontSize={74} strokeWidth={22} fill="#fff" opacity={vai(u, 10, 18, 0, 1)}>{v.chegada}</text>}
        </g>
      </svg>
      {i > 0 && <Clarao at={i * n} dur={fim ? 8 : 4} cor={fim ? '#ffe9a0' : '#fff'} />}
    </>
  );
};
