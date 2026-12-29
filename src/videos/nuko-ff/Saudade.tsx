/** Highlight da saudade (formato B, 26 s). Só fatos reais da cena brasileira de 2019. O arquivo sai SEM música:
 *  os cortes caem na batida de 91 bpm e a música entra pela biblioteca do aplicativo. Ninguém real é retratado: só vultos e apelidos. */
import React from 'react';
import {AbsoluteFill, Audio, Sequence, random, staticFile, useCurrentFrame} from 'remotion';
import {Mundo, Pe, Sombra, Adesivo} from './mundo';
import {Acao, ELENCO, K, Visual} from './cria';
import {Ator, Clarao, Emblema, FaixaNome, Gelo, Legenda, Poeira, SOM, Tarja, Tiro, vai} from './efeitos';
import {Campo, Praca} from './praca';

const BAT = (60 / 91) * 30, b = (n: number) => Math.round(n * BAT);
export const DUR_SAUDADE = b(40);
const C = {luta: b(12) - 148, black: b(14), loud: b(18), dog: b(22), nobru: b(26), fim: b(32)};
const {liso, prime, lenda} = ELENCO;
const vulto = (neon: string): Visual => ({...lenda, detalhe: neon, neon, sapato: neon});

const Chave: React.FC = () => {
  const f = useCurrentFrame();
  return <svg width={1080} height={1920} style={{position: 'absolute'}}>{[['BLACK444', 'MANEL'], ['DANTES', 'DEUS']].map(([x, y], i) => {
    const k = vai(f, b(1) + i * b(1), b(1) + i * b(1) + 6, i ? 1100 : -1100, 0);
    return <g key={x} transform={`translate(${k} ${190 + i * 150})`}><path d="M 90 0 H 1010 L 980 122 H 60 Z" fill="#12141f" stroke="#ffc42e" strokeWidth={7} /><g fontFamily="Poppins" fontWeight={800} fontSize={66} fill="#fff" textAnchor="middle"><text x={305} y={85}>{x}</text><text x={775} y={85}>{y}</text><text x={548} y={82} fill="#ff4b3a" fontSize={58} fontStyle="italic">X</text></g></g>;
  })}</svg>;
};
const Abre: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Mundo cam={{x: 0, y: -300, z: 0, d: vai(f, 0, C.luta, 1240, 1420), sobe: 6, gira: vai(f, 0, C.luta, -12, 12)}}>
      <Praca festa placa="X1 DOS CRIAS" />
      <Ator id="n" v={liso} x={-245} z={60} s={1.15} acao="mira" arma="ouro" rosto="bravo" />
      <Ator id="r" v={prime} x={245} z={60} s={1.15} acao="mira" arma="neon" face={-1} rosto="convencido" seed={4} />
    </Mundo>
  );
};
const TIROS = [40, 50, 59, 79];
const Luta: React.FC = () => {
  const f = useCurrentFrame(), a = C.luta, t = f - a, pulo = (i: number) => (i > 52 && i < 72 ? -130 * Math.sin(((i - 52) / 20) * Math.PI) : 0), lado = (i: number) => 300 + 70 * Math.sin((i - 30) / 6.3);
  const nx = t < 26 ? vai(t, 0, 26, -520, -250) : t < 92 ? -250 : t < 118 ? vai(t, 92, 118, -250, -40) : t < 134 ? -40 : vai(t, 134, 150, -40, 10);
  const na: Acao = t < 26 ? 'corre' : t < 92 ? (t > 32 && t < 78 && Math.floor((t - 32) / 5) % 2 === 0 ? 'agacha' : 'mira') : t < 118 ? 'deita' : 'mira';
  const rx = t < 30 ? vai(t, 0, 30, 560, 300) : t < 100 ? 300 + (lado(t) - 300) * vai(t, 30, 38, 0, 1) * vai(t, 92, 100, 1, 0) + vai(t, 88, 100, 0, 30) : vai(t, 100, 128, 330, 420);
  const ra: Acao = t < 24 || (t > 100 && t < 126) ? 'corre' : t > 152 ? 'caido' : 'mira';
  const cam = t < 74 ? {d: vai(t, 0, 74, 2000, 1700), gira: vai(t, 0, 74, -24, 16), sobe: 13, x: 10}
    : t < 128 ? {d: vai(t, 74, 128, 1700, 1500), gira: vai(t, 74, 128, 16, 38), sobe: vai(t, 74, 128, 13, 18), x: vai(t, 74, 128, 10, 110)}
    : {d: vai(t, 128, 180, 1500, 1260), gira: vai(t, 128, 180, 38, 6), sobe: vai(t, 128, 180, 18, 9), x: vai(t, 128, 180, 110, 200)};
  const tr = [[80, 10, 24], [147, 12, 30]].reduce((m, [i, n, k]) => (t >= i && t < i + n ? k * (1 - (t - i) / n) : m), 0);
  return (
    <>
      <Mundo cam={{...cam, y: t < 128 ? -190 : vai(t, 128, 160, -190, -320), z: 0}} treme={tr}>
        <Praca festa={t > 146} placa="X1 DOS CRIAS" />
        <Ator id="n" v={liso} x={nx} acao={na} arma="ouro" rosto="bravo" vida={t < 84 ? 75 : 25} vel={t < 26 ? 11 : t > 91 && t < 118 ? 12 : 0} />
        <Ator id="r" v={prime} x={rx} y={pulo(t)} acao={ra} arma={t > 152 ? undefined : 'neon'} face={t > 100 && t < 126 ? 1 : -1} rosto={t > 146 ? 'susto' : 'bravo'} vida={t < 148 ? 100 : 0} vel={t < 24 ? -10 : t > 100 && t < 126 ? 8 : 0} seed={4} />
        <Gelo x={-60} at={a + 29} golpes={TIROS.slice(0, 3).map((i) => a + i + 2)} quebra={a + 81} />
        <Gelo x={270} at={a + 118} giro={12} quebra={a + 146} golpes={[a + 140]} />
        {TIROS.map((i) => <Tiro key={i} de={[lado(i) - 150, -200 + pulo(i)]} ate={[-14, -205 + (i % 5) * 14]} at={a + i} cor="#59d8ff" />)}
        <Tiro de={[130, -200]} ate={[222, -190]} at={a + 138} /><Tiro de={[130, -200]} ate={[400, -300]} at={a + 145} />
        <Poeira x={-520} at={a + 1} /><Poeira x={560} at={a + 1} dir={1} /><Poeira x={-240} at={a + 93} /><Poeira x={340} at={a + 101} />
      </Mundo>
      <Emblema at={a + 148} texto="CAPA!" dur={38} />
    </>
  );
};
const Black: React.FC = () => {
  const f = useCurrentFrame(), a = C.black, t = f - a;
  return (
    <>
      <Mundo clima="chuva" cam={{x: 0, y: -330, d: vai(t, 0, 79, 1450, 1080), sobe: 6, gira: vai(t, 0, 79, -16, 8), rola: vai(t, 0, 79, 3, -2)}} treme={t < 6 ? 12 : 0}>
        <Praca clima="chuva" />
        <Ator id="b" v={vulto('#9a6bff')} x={0} z={60} s={1.25} acao="tranca" arma="neon" brilho="#8a5bff" />
      </Mundo>
      <FaixaNome at={a} nome="BLACKN444" cor={['#ffffff', '#a987ff']} borda="#8a5bff" />
    </>
  );
};
const Loud: React.FC = () => {
  const f = useCurrentFrame(), a = C.loud, t = f - a;
  return (
    <Mundo cam={{x: vai(t, 0, 79, -90, 90), y: -330, d: vai(t, 0, 79, 1750, 1560), sobe: 7, gira: vai(t, 0, 79, 14, -8)}} treme={t < 6 ? 12 : 0}>
      <Campo festa painel={['LOUD ANTIGA', 'MANSÃO']} />
      {[-330, -110, 110, 330].map((x, i) => t >= i * BAT / 2 && <Ator key={x} id={`l${i}`} v={vulto('#23e06a')} x={x} z={i % 3 ? 110 : 40} y={-70 * Math.max(0, 1 - (t - i * BAT / 2) / 7)} s={0.98} face={i < 2 ? 1 : -1} acao={i === 1 ? 'acena' : 'tranca'} brilho="#23e06a" seed={i + 2} />)}
    </Mundo>
  );
};
const Cao: React.FC<{x: number; f: number}> = ({x, f}) => {
  const q = f * 0.62, s = {stroke: K, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const}, y = -14 * Math.abs(Math.sin(q));
  const d = <g transform={`translate(0 ${y})`}>
    {[[-92, 0], [-62, 2.6], [58, 1.2], [88, 3.8]].map(([px, o], i) => { const w = Math.sin(q + o) * 44; return <g key={i}><path d={`M ${px} -84 L ${px + w * 0.4} -44 L ${px + w} ${-6 - y}`} fill="none" stroke={K} strokeWidth={48} strokeLinecap="round" strokeLinejoin="round" /><path d={`M ${px} -84 L ${px + w * 0.4} -44 L ${px + w} ${-6 - y}`} fill="none" stroke={i % 2 ? '#8c93a6' : '#a9b0c2'} strokeWidth={31} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
    <path d={`M -118 -138 Q -170 -170 ${-176 + Math.sin(q * 2) * 14} -212`} fill="none" stroke={K} strokeWidth={30} strokeLinecap="round" /><path d={`M -118 -138 Q -170 -170 ${-176 + Math.sin(q * 2) * 14} -212`} fill="none" stroke="#a9b0c2" strokeWidth={14} strokeLinecap="round" />
    <path d="M -124 -140 Q -120 -186 -40 -182 H 60 Q 118 -186 116 -120 Q 104 -64 40 -74 H -70 Q -124 -72 -124 -140 Z" fill="#a9b0c2" {...s} /><path d="M 40 -78 Q 104 -70 108 -122 Q 70 -128 40 -78 Z" fill="#fff" />
    <g transform={`rotate(${Math.sin(q) * 4} 110 -190)`}><path d="M 60 -196 Q 58 -282 138 -280 Q 214 -280 216 -214 Q 252 -210 250 -176 Q 246 -146 196 -146 Q 74 -132 60 -196 Z" fill="#a9b0c2" {...s} /><path d="M 158 -206 Q 206 -226 246 -196 Q 254 -150 196 -148 Q 150 -154 158 -206 Z" fill="#fff" /><path d="M 78 -258 L 58 -318 L 116 -282 Z M 148 -282 L 178 -326 L 190 -266 Z" fill="#8c93a6" {...s} /><ellipse cx={246} cy={-202} rx={15} ry={12} fill={K} /><circle cx={158} cy={-232} r={19} fill="#fff" stroke={K} strokeWidth={6} /><circle cx={163} cy={-230} r={9} fill={K} /><path d="M 138 -262 L 176 -248" {...s} /><path d="M 172 -164 Q 208 -108 240 -164 Z" fill="#7d2030" {...s} /><path d="M 182 -160 l 9 16 l 9 -16 M 214 -160 l 8 14 l 9 -16" fill="#fff" stroke={K} strokeWidth={4} /></g>
    <path d="M 60 -178 Q 80 -138 122 -142" fill="none" stroke="#e5383b" strokeWidth={20} strokeLinecap="round" /><circle cx={92} cy={-132} r={13} fill="#ffc42e" stroke={K} strokeWidth={5} />
  </g>;
  return <><Sombra x={x} z={64} s={1.25}>{d}</Sombra><Pe x={x} z={60} s={1.25}><Adesivo id="cao">{d}</Adesivo></Pe></>;
};
const Cachorro: React.FC = () => {
  const f = useCurrentFrame(), a = C.dog, t = f - a, x = vai(t, 0, 79, -250, 330, (n) => n);
  return (
    <Mundo cam={{x: x - 60, y: -260, d: vai(t, 0, 79, 1500, 1380), sobe: 8, gira: vai(t, 0, 79, 14, -14)}} treme={t < 6 ? 12 : 2}>
      <Campo festa />
      <Ator id="n" v={liso} x={x + 175} z={60} y={-34 * Math.abs(Math.sin(f / 3.2))} s={1.12} acao="corre" rosto="susto" vel={9} />
      <Cao x={x - 215} f={f} />
      {[0, 1, 2, 3].map((i) => <Poeira key={i} x={-420 + i * 150} z={60} at={a + i * 19} />)}
    </Mundo>
  );
};
const Taca: React.FC = () => <g stroke={K} strokeWidth={8} strokeLinejoin="round"><path d="M -60 -150 Q -128 -156 -112 -96 Q -98 -56 -40 -58 M 60 -150 Q 128 -156 112 -96 Q 98 -56 40 -58" fill="none" stroke={K} strokeWidth={30} /><path d="M -60 -150 Q -128 -156 -112 -96 Q -98 -56 -40 -58 M 60 -150 Q 128 -156 112 -96 Q 98 -56 40 -58" fill="none" stroke="#ffb71e" strokeWidth={14} /><path d="M -72 -176 H 72 Q 74 -48 14 -34 V -10 H 48 V 16 H -48 V -10 H -14 V -34 Q -74 -48 -72 -176 Z" fill="#ffc42e" /><path d="M -46 -158 Q -46 -84 -18 -62" fill="none" stroke="#fff6c9" strokeWidth={13} strokeLinecap="round" /></g>;
const Nobru: React.FC = () => {
  const f = useCurrentFrame(), a = C.nobru, t = f - a, sobe = vai(t, 4, 16, 0, 1);
  return (
    <>
      <Mundo clima="tarde" cam={{x: 0, y: vai(t, 0, 118, -300, -400), d: vai(t, 0, 118, 1240, 1640), sobe: 4, gira: vai(t, 0, 118, 18, -14)}} treme={t < 6 ? 14 : 0}>
        <Praca clima="tarde" festa />
        <Pe x={0} z={30} w={700} h={1100}>{Array.from({length: 14}, (_, i) => <path key={i} d="M 0 -500 L -46 -1500 H 46 Z" fill="#ffe28a" opacity={0.26 * sobe} transform={`rotate(${i * 25.7 + f * 0.7} 0 -500)`} />)}</Pe>
        <Ator id="c" v={vulto('#ffc42e')} x={0} z={60} s={1.2} y={-26 * Math.abs(Math.sin((t / BAT) * Math.PI))} acao="festa" brilho="#ffc42e" />
        <Pe x={0} z={80} y={-640 * sobe - 26 * Math.abs(Math.sin((t / BAT) * Math.PI))} s={1.25} h={500}><Adesivo id="tc"><Taca /></Adesivo></Pe>
      </Mundo>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>{Array.from({length: 60}, (_, i) => { const R = (k: string) => random(`cf${k}${i}`), y = ((R('y') * 1900 + t * (9 + R('v') * 12)) % 2000) - 60; return <rect key={i} x={-12} y={-20} width={24} height={40} fill={['#ffc42e', '#fff', '#1d1826', '#23e06a'][i % 4]} transform={`translate(${R('x') * 1080 + Math.sin(f / 9 + i) * 26} ${y}) rotate(${f * 6 + i * 40}) scale(1 ${Math.cos(f / 5 + i)})`} />; })}</svg>
    </>
  );
};
const Fim: React.FC = () => {
  const f = useCurrentFrame(), t = f - C.fim;
  return (
    <>
      <Mundo clima="tarde" cam={{x: vai(t, 0, 158, 0, 30), y: -330, d: vai(t, 0, 158, 1120, 1900), sobe: 8, gira: vai(t, 0, 158, -8, 6)}}>
        <Praca clima="tarde" plateia={false} placa="X1 DOS CRIAS" />
        <Ator id="n" v={liso} x={0} z={60} s={1.12} acao={t < b(4) ? 'parado' : 'caido'} rosto="triste" olha={[0.6, 0.5]} />
      </Mundo>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>{['SEU DUO', 'O RUSHADOR', 'O QUE SÓ CAÍA'].map((n, i) => {
        const at = C.fim + b(i), k = vai(f, at, at + 7, 1000, 0);
        return f >= at && <g key={n} transform={`translate(${k} ${170 + i * 132})`}><rect x={110} width={860} height={112} rx={16} fill="#12141f" opacity={0.93} /><circle cx={176} cy={56} r={17} fill="#7b8094" /><g fontFamily="Poppins" fontWeight={800}><text x={220} y={52} fontSize={44} fill="#fff">{n}</text><text x={220} y={94} fontSize={32} fill="#a2a8bc">visto por último há 6 anos</text></g></g>;
      })}</svg>
    </>
  );
};

export const Saudade: React.FC = () => {
  const f = useCurrentFrame(), a = C.luta, pulsa = f > b(1) && f < C.fim ? 1 + 0.028 * Math.exp(-(f % BAT) / 4) : 1;
  const S = (at: number, s: string, v = 0.5) => <Sequence key={`${s}${at}`} from={at} durationInFrames={90}><Audio src={staticFile(`nuko/sfx/${s}.wav`)} volume={v} /></Sequence>;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{filter: 'saturate(1.2) contrast(1.06)', transform: `scale(${pulsa})`}}>{f < C.luta ? <Abre /> : f < C.black ? <Luta /> : f < C.loud ? <Black /> : f < C.dog ? <Loud /> : f < C.nobru ? <Cachorro /> : f < C.fim ? <Nobru /> : <Fim />}</AbsoluteFill>
      {f < C.luta && <Chave />}
      {f >= C.luta && f < C.luta + 26 && <Tarja k={vai(f, C.luta, C.luta + 24, 1, 0)} />}
      {[C.luta, C.black, C.loud, C.dog, C.nobru, C.fim].map((c) => <Clarao key={c} at={c} dur={6} />)}<Clarao at={a + 147} dur={5} cor="#ffe9a0" />
      <Legenda itens={[[0, b(2), 'você lembra de *2019*?'], [b(2), C.luta, 'a época do *x1 dos crias*'], [C.black, C.loud, 'que *nunca* mostrou o rosto'], [C.loud, C.dog, 'o *Bak* e o x1 na *mansão*'], [C.dog, C.nobru, 'o *pitbull* do Rafão'], [C.nobru, C.nobru + b(3), 'e o *Nobru*...'], [C.nobru + b(3), C.fim, '*campeão* do mundo'], [C.fim + 6, C.fim + b(4), 'ninguém *avisou*'], [C.fim + b(4), DUR_SAUDADE, 'que era a *última partida*']]} />
      {[S(b(1), SOM.abate, 0.4), S(b(2), SOM.abate, 0.4), S(a + 29, SOM.geloAgacha, 0.55), ...TIROS.slice(0, 3).map((i) => S(a + i, SOM.tiro)), S(a + 79, SOM.doze, 0.55), S(a + 81, SOM.geloQuebra, 0.55), S(a + 118, SOM.geloSobe), S(a + 138, SOM.tiro), S(a + 145, SOM.sniper, 0.55), S(a + 146, SOM.geloQuebra, 0.4), S(a + 148, SOM.capa, 0.7), S(C.black, SOM.sniper, 0.4), S(C.loud, SOM.abate, 0.5), S(C.dog, SOM.queda, 0.4), S(C.nobru, SOM.vitoria, 0.55), S(C.fim + b(4), SOM.agacha, 0.4)]}
    </AbsoluteFill>
  );
};
