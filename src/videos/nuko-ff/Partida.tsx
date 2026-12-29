/** Demonstração do pacote (26 s): skins que marcaram, avião, mapa, paraquedas, 1x4 na Factory com contador, câmera lenta e mouse. Cortes a 91 bpm, arquivo sem música. */
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Adesivo, Mundo, Pe} from './mundo';
import {Acao, ELENCO, K, SKINS, TURMA, Visual} from './cria';
import {Abate, Ator, Balao, Caixa, Cascas, Clarao, Dano, FaixaNome, Gelo, Legenda, Poeira, Riscos, SOM, Tarja, Tiro, vai} from './efeitos';
import {Fabrica} from './praca';
import {Aviao, Mapa, Queda} from './salto';

const BAT = (60 / 91) * 30, b = (n: number) => Math.round(n * BAT);
const DUR_JOGO = b(27);
const C = {mapa: b(4), queda: b(7), luta: b(11), mouse: b(22)};
const {liso, prime} = ELENCO, L = C.luta;
const MORTE = [4, 6, 8, 10].map((n) => b(11 + n) - L);
const RIV: {v: Visual; x0: number; x: number; arma: 'ouro' | 'neon'}[] = [{v: TURMA[13], x0: 800, x: 345, arma: 'ouro'}, {v: TURMA[8], x0: -800, x: -350, arma: 'ouro'}, {v: TURMA[5], x0: 950, x: 430, arma: 'ouro'}, {v: prime, x0: -950, x: -385, arma: 'neon'}];

const SU = (n: number) => n * n * (3 - 2 * n);
const Luta: React.FC = () => {
  const f = useCurrentFrame(), t = f - L, [m1, m2, m3, m4] = MORTE;
  const dir = t < m1 + 6 ? 1 : t < m2 + 6 ? -1 : t < m3 + 8 ? 1 : -1;
  const chega = t < 14 ? -620 * (1 - t / 14) : 0, pulo = t > m4 - 24 && t < m4 + 12 ? -190 * Math.sin(((t - m4 + 24) / 36) * Math.PI) : 0;
  const nx = t < m2 + 10 ? 0 : t < m3 - 8 ? vai(t, m2 + 10, m3 - 8, 0, 110) : t < m4 - 24 ? 110 : vai(t, m4 - 24, m4 + 12, 110, 0);
  const tiros = MORTE, ult = tiros.filter((i) => t >= i - 2).pop() ?? -99, coice = t - ult < 6 ? -dir * 16 * (1 - (t - ult) / 6) : 0;
  const acaoN = (g: number): Acao => { const u = g - L; return u < 13 ? 'voo' : u > m4 - 24 && u < m4 + 12 ? 'pula' : u > m2 + 10 && u < m3 - 8 ? 'deita' : ((u > 24 && u < m1 - 6) || (u > m1 + 8 && u < m2 - 5)) && Math.floor(u / 7) % 2 ? 'agacha' : 'mira'; };
  const dirN = (g: number) => { const u = g - L; return (u < m1 + 6 ? 1 : u < m2 + 6 ? -1 : u < m3 + 8 ? 1 : -1) as 1 | -1; };
  const na = acaoN(f), solta = (u: number, a: number, q = 5) => (u < a ? 0 : Math.exp(-(u - a) / q)), bate = (a: number) => (t < a ? 0 : 0.26 * Math.exp(-(t - a) / 4) * Math.cos((t - a) / 2.2));
  const tN = Math.max(...MORTE.map((m) => solta(t, m - 3, 3))), amN = bate(13) + bate(m4 + 12) + (t > m4 - 31 && t <= m4 - 24 ? 0.03 * (t - m4 + 31) : 0) - (pulo ? 0.09 : 0);
  const TIR = [[34, 44, 54], [m1 + 15, m1 + 23], [], [m3 + 12, m3 + 20]], soco = Math.max(...MORTE.map((m) => solta(t, m, 4)));
  const by = na === 'agacha' ? -150 : na === 'deita' ? -90 : -200 + pulo;
  const cam = t < m2 ? {x: vai(t, 0, m2, 20, -30), d: vai(t, 0, m2, 1600, 1330, SU), gira: vai(t, 0, m2, -24, 16, SU), sobe: 12}
    : t < m3 + 8 ? {x: vai(t, m2, m3, -30, 120), d: vai(t, m2, m3, 1330, 1270), gira: vai(t, m2, m3, 16, 30, SU), sobe: 14}
    : {x: vai(t, m3 + 8, m4, 120, -170), d: vai(t, m3 + 8, m4, 1270, 1060, SU), gira: vai(t, m3 + 8, m4, 30, -12, SU), sobe: vai(t, m3 + 8, m4, 14, 5)};
  const abalo = [14, ...MORTE].reduce((m, i) => (t >= i && t < i + 9 ? 22 * (1 - (t - i) / 9) : m), 0);
  return (
    <>
      <Mundo cam={{...cam, d: cam.d - 130 * soco, rola: soco * dir * 2.4, y: -345 + pulo * 0.35, z: 0}} treme={abalo}>
        <Fabrica festa={t > m3} />
        {RIV.map((r, i) => {
          const m = MORTE[i], s = Math.sign(r.x0), ch = vai(t, 6 + i * 7, 26 + i * 7, r.x0, r.x), corre = t < 26 + i * 7, x = ch + (corre || t > m ? 0 : Math.sin((t + i * 11) / 6) * 34) + (t > m ? s * 60 * (1 - Math.exp(-(t - m) / 6)) : 0), qd = Math.max(0, Math.min(1, (t - m) / 11));
          if (t > m + 16) return <Caixa key={i} x={r.x + s * 40} at={L + m + 16} />;
          return <Ator key={i} id={`r${i}`} v={r.v} x={x} z={i % 2 ? -20 : 20} face={(corre || true) ? (-s as 1 | -1) : 1} acao={(g) => (g - L < 26 + i * 7 ? 'corre' : g - L > m ? 'voo' : 'mira')} y={t > m ? -150 * Math.sin(qd * Math.PI) : 0} tomba={t > m ? s * 88 * SU(qd) : 0} amassa={t > m + 11 ? 0.12 * Math.exp(-(t - m - 11) / 3) : 0} tranco={Math.max(0, ...TIR[i].map((a) => solta(t, a, 3)))} arma={t > m ? undefined : r.arma} rosto={t > m ? 'susto' : 'bravo'} vida={t > m ? 0 : 100} vel={corre ? -s * 9 : 0} seed={i + 3} filtro={t > m ? `brightness(${1 + 1.2 * Math.max(0, 1 - (t - m) / 6)}) opacity(${vai(t, m + 9, m + 16, 1, 0)})` : undefined} />;
        })}
        <Ator id="n" v={liso} x={nx + coice} y={chega + pulo} faceEm={dirN} acao={acaoN} amassa={amN} tranco={tN} arma={t < 14 ? undefined : 'ouro'} rosto="bravo" vida={t < 30 ? 100 : t < m2 ? 75 : t < m3 ? 50 : 25} vel={na === 'deita' ? 13 : 0} />
        <Gelo x={165} at={L + 28} golpes={[L + 36, L + 46, L + 56]} quebra={L + m1 - 1} /><Gelo x={-190} at={L + m1 + 10} golpes={[L + m1 + 17, L + m1 + 25]} quebra={L + m2 - 1} giro={-8} /><Gelo x={265} at={L + m2 + 22} quebra={L + m3 - 1} giro={14} />
        {[34, 44, 54].map((i) => <Tiro key={i} de={[250, -200]} ate={[215, -190 + (i % 4) * 12]} at={L + i} cor="#ff8a3a" />)}
        {[m1 + 15, m1 + 23].map((i) => <Tiro key={i} de={[-270, -200]} ate={[-230, -200]} at={L + i} cor="#ff8a3a" />)}
        {[m3 + 12, m3 + 20].map((i) => <Tiro key={i} de={[-285, -200]} ate={[nx - 40, -330]} at={L + i} cor="#59d8ff" />)}
        {MORTE.map((m, i) => { const d = i % 2 ? -1 : 1; const ox = i === 2 ? 110 : i === 3 ? 40 : 0; return <React.Fragment key={m}><Tiro de={[ox + d * 145, i === 3 ? by : -200]} ate={[RIV[i].x, -300]} at={L + m - 3} /><Cascas x={ox + d * 60} y={i === 3 ? by : -200} at={L + m - 2} dir={-d} /><Dano x={RIV[i].x - 60 - d * 70} at={L + m} n={[187, 201, 194, 246][i]} /></React.Fragment>; })}
        {RIV.map((r, i) => [6, 13, 20].map((q) => <Poeira key={`${i}${q}`} x={vai(q, 0, 20, r.x0, r.x)} at={L + q + i * 7} dir={Math.sign(r.x0) as 1 | -1} />))}
        <Poeira x={0} at={L + 14} /><Poeira x={0} at={L + 14} dir={1} /><Poeira x={0} at={L + m2 + 11} /><Poeira x={0} at={L + m4 + 12} dir={1} />
      </Mundo>
      <Riscos k={vai(t, m4 - 14, m4 - 5, 0, 0.85) * vai(t, m4 + 6, m4 + 16, 1, 0)} />
      {t > m4 - 20 && t < m4 + 18 && <Tarja k={vai(t, m4 - 20, m4 - 10, 0, 1) * vai(t, m4 + 8, m4 + 18, 1, 0)} />}
      {MORTE.map((m, i) => <Abate key={m} at={L + m} dur={i < 3 ? 32 : 23} conta={`${i + 1}/4`} />)}
    </>
  );
};
const Mouse: React.FC = () => <g stroke={K} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round"><path d="M 0 -112 Q 20 -190 -60 -210 T -40 -300" fill="none" strokeWidth={11} /><path d="M -50 -56 Q -54 -118 0 -120 Q 54 -118 50 -56 Q 48 2 0 4 Q -48 2 -50 -56 Z" fill="#e9e3d4" /><path d="M -50 -62 H 50 M 0 -120 V -62" fill="none" /><rect x={-8} y={-108} width={16} height={32} rx={8} fill="#59d8ff" strokeWidth={5} /></g>;
const Fim: React.FC = () => {
  const f = useCurrentFrame(), t = f - C.mouse, cai = t < 16 ? -900 * (1 - (t / 16) ** 2) : -70 * Math.abs(Math.sin(((t - 16) / 11) * Math.PI)) * Math.exp(-(t - 16) / 9);
  return (
    <>
      <Mundo cam={{x: 0, y: -250, d: vai(t, 0, 99, 1150, 1000), sobe: 6, gira: vai(t, 0, 99, -14, 6)}} treme={t > 15 && t < 22 ? 9 : 0}>
        <Fabrica festa />
        <Ator id="n" v={liso} x={-215} z={50} s={1.12} acao={(g) => (g - C.mouse > 24 ? 'estende' : 'parado')} rosto={t > 46 ? 'feliz' : t > 24 ? 'convencido' : 'normal'} amassa={t > 46 ? 0.035 * Math.sin(t * 0.9) : 0} />
        <Ator id="p" v={prime} x={225} z={50} s={1.12} face={-1} acao="caido" rosto={t > 15 && t < 30 ? 'susto' : 'triste'} olha={[1, 0.8]} seed={4} amassa={t > 15 ? -0.16 * Math.exp(-(t - 15) / 4) : 0} tomba={t > 34 ? 4 * Math.sin((t - 34) / 4) : 0} />
        <Pe x={30} z={130} y={cai} s={1.25}><Adesivo id="ms"><g transform={`rotate(${t < 16 ? t * 24 : 0} 0 -56)`}><Mouse /></g></Adesivo></Pe>
        <Poeira x={30} z={120} at={C.mouse + 16} /><Poeira x={30} z={120} at={C.mouse + 16} dir={1} />
      </Mundo>
      <Balao x={410} y={500} at={C.mouse + 26} ate={DUR_JOGO} texto="Quer um mouse?" lado={-1} />
    </>
  );
};
const Jogo: React.FC = () => {
  const f = useCurrentFrame(), [m1, m2, m3, m4] = MORTE.map((m) => L + m), pulsa = f > C.mapa && f < C.mouse ? 1 + 0.022 * Math.exp(-(f % BAT) / 4) : 1;
  const S = (at: number, s: string, v = 0.5) => <Sequence key={`${s}${at}`} from={at} durationInFrames={105}><Audio src={staticFile(`nuko/sfx/${s}.wav`)} volume={v} /></Sequence>;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{filter: 'saturate(1.2) contrast(1.06)', transform: `scale(${pulsa})`}}>
        {f < C.mapa ? <Aviao v={liso} at={0} abre={b(2)} fim={C.mapa} /> : f < C.queda ? <Mapa v={liso} at={C.mapa} dur={C.queda - C.mapa} destino="FACTORY" lugares={[['FACTORY', 420, 980], ['CLOCK TOWER', 720, 760], ['PEAK', 540, 520], ['BULLSEYE', 260, 440], ['POCHINOK', 300, 720], ['MILL', 840, 430], ['HANGAR', 790, 1130], ['MARS', 560, 1330]]} /> : f < L ? <Queda v={liso} at={C.queda} abre={b(9)} fim={L} /> : f < C.mouse ? <Luta /> : <Fim />}
      </AbsoluteFill>
      {[L, C.mouse].map((c) => <Clarao key={c} at={c} dur={6} />)}{[m1, m2, m3, m4].map((c) => <Clarao key={c} at={c} dur={4} cor="#ffe9a0" />)}
      <Legenda itens={[[0, b(2), 'só quem é *raiz*'], [b(2), C.mapa, 'lembra dessa *porta*'], [C.mapa + 6, C.queda, 'cai *Factory*'], [C.queda, b(9), 'sem *colete*'], [b(9), L, 'sem *medo*']]} />
      {[S(0, 'ff-aviao', 0.6), S(b(2), 'ff-porta', 0.6), S(C.mapa - 8, 'ff-vento', 0.55), S(C.queda - 6, 'ff-vento', 0.6), S(b(9), 'ff-paraquedas', 0.75), S(L + 14, SOM.queda, 0.3), S(L + 14, 'ff-agacha', 0.5), S(L + 16, 'ff-passos', 0.45), S(L + 28, SOM.geloAgacha, 0.6), ...[34, 44, 54].map((i) => S(L + i, SOM.tiro, 0.42)), S(m1 - 3, SOM.sniper, 0.5), S(m1 - 1, SOM.geloQuebra, 0.45), S(m1, 'ff-capa-1', 0.75), S(m1 + 4, 'ff-casca', 0.3), S(m1 + 10, SOM.geloAgacha, 0.55), S(m1 + 15, SOM.tiro, 0.4), S(m1 + 23, SOM.tiro, 0.4), S(m2 - 3, SOM.doze, 0.5), S(m2 - 1, SOM.geloQuebra, 0.4), S(m2, 'ff-capa-2', 0.75), S(m2 + 10, SOM.agacha, 0.5), S(m2 + 22, SOM.geloSobe, 0.5), S(m3 - 3, SOM.sniper, 0.5), S(m3 - 1, SOM.geloQuebra, 0.4), S(m3, 'ff-capa-3', 0.75), S(m3 + 12, SOM.tiro, 0.4), S(m3 + 20, SOM.tiro, 0.4), S(m4 - 20, 'ff-lento', 0.7), S(m4 - 3, SOM.sniper, 0.55), S(m4, 'ff-capa-4', 0.85), S(C.mouse + 16, 'ff-clique', 0.8), S(C.mouse + 26, SOM.abate, 0.4)]}
    </AbsoluteFill>
  );
};

/** Vestiário: uma combinação por vez, dois tempos cada. */
const LISTA: {k: keyof typeof SKINS; nome: string; cor: [string, string]; borda: string; ac: Acao}[] = [
  {k: 'black', nome: 'BLACKN444', cor: ['#d8f3ff', '#2fa8ff'], borda: '#ff6a2e', ac: 'mira'}, {k: 'thurzin', nome: 'THURZIN', cor: ['#f3dcff', '#b04dff'], borda: '#c95cff', ac: 'agacha'}, {k: 'nobru', nome: 'NOBRU', cor: ['#fff3b8', '#ffb01f'], borda: '#ffc42e', ac: 'festa'},
  {k: 'bak', nome: 'BAK', cor: ['#c9fff6', '#1fd0b8'], borda: '#ff7a2e', ac: 'mira'}, {k: 'dantes', nome: 'DANTES', cor: ['#e2f8ff', '#1fb4ea'], borda: '#59d8ff', ac: 'agacha'}, {k: 'apelapato', nome: 'APELAPATO', cor: ['#ffe9c4', '#ff8a2a'], borda: '#ff8a2a', ac: 'estende'}];
const ABRE = b(12);
const Vestiario: React.FC = () => {
  const f = useCurrentFrame(), i = Math.min(5, LISTA.findIndex((_, j) => f < b(j * 2 + 2))), at = b(i * 2), t = f - at, s = LISTA[i], lado = i % 2 ? -1 : 1;
  return (
    <AbsoluteFill style={{filter: 'saturate(1.2) contrast(1.06)'}}>
      <Mundo cam={{x: 0, y: -285, d: vai(t, 0, 40, 1120, 900, (n) => 1 - (1 - n) ** 3), sobe: 5, gira: lado * vai(t, 0, 40, -34, 10, (n) => 1 - (1 - n) ** 3)}} treme={t < 6 ? 10 : 0}>
        <Fabrica festa />
        {LISTA.map((o, j) => j === i ? null : <Ator key={o.k} id={`f${o.k}`} v={SKINS[o.k]} x={[0, -470, -245, 245, 470, 700][(j - i + 6) % 6]} z={-330} s={0.9} acao="festa" seed={j + 2} filtro="brightness(.72)" />)}
        <Ator id={`s${s.k}`} v={SKINS[s.k]} x={0} z={90} y={-260 * Math.max(0, 1 - t / 6)} s={1.13} acao={(g) => (g - at < 6 ? 'voo' : g - at < 13 ? 'agacha' : s.ac)} faceEm={(g) => (g - at < 9 && Math.floor((g - at + 40) / 4) % 2 ? -1 : 1)} amassa={t >= 6 ? 0.3 * Math.exp(-(t - 6) / 4) * Math.cos((t - 6) / 2) : -0.14} tranco={s.ac === 'mira' && t > 20 ? Math.exp(-((t - 20) % 7) / 2.5) : 0} rosto="convencido" arma={t >= 7 && s.ac === 'mira' ? (i ? 'neon' : 'ouro') : undefined} />
        <Poeira x={0} z={120} at={at + 6} /><Poeira x={0} z={120} at={at + 6} dir={1} />
      </Mundo>
      <AbsoluteFill style={{transform: 'translateY(-115px)'}}><FaixaNome key={s.k} at={at} nome={s.nome} cor={s.cor} borda={s.borda} /></AbsoluteFill><Clarao at={at} dur={5} />
    </AbsoluteFill>
  );
};
export const DUR_PARTIDA = ABRE + DUR_JOGO;
export const Partida: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Sequence durationInFrames={ABRE}><Vestiario /><Legenda itens={[[0, b(4), 'lembra dessa *skin*?'], [b(4), b(10), 'quem viveu *sabe*'], [b(10), ABRE, 'bora *cair*']]} />
      {LISTA.map((_, i) => <React.Fragment key={i}><Sequence from={b(i * 2)} durationInFrames={40}><Audio src={staticFile('nuko/sfx/ff-lento.wav')} volume={0.45} /></Sequence><Sequence from={b(i * 2) + 6} durationInFrames={34}><Audio src={staticFile('nuko/sfx/ff-queda.wav')} volume={0.4} /></Sequence></React.Fragment>)}</Sequence>
    <Sequence from={ABRE}><Jogo /></Sequence>
  </AbsoluteFill>
);
