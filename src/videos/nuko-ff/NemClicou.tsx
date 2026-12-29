/** MOMENTO REAL: X1 dos Crias, Black x Thurzin (meme "nem clicou"). A ordem segue o clipe da época: o narrador para tudo, começa o X1, Thurzin levanta o gelo e cai sem atirar.
 *  Desenho, som e enquadramento nossos. As falas entram como legenda curta; nada de áudio original. */
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Adesivo, Mundo, Pe} from './mundo';
import {Acao, Cria, K, Pose, SKINS, Visual} from './cria';
import {Ator, Clarao, Dano, FaixaNome, Gelo, Legenda, Poeira, Riscos, SOM, Tarja, Tiro, vai} from './efeitos';
import {Morro} from './praca';

const BAT = (60 / 91) * 30, b = (n: number) => Math.round(n * BAT);
export const DUR_NEMCLICOU = b(25);
const C = {luta: b(8), cai: b(15), pausa: b(16), fim: b(20)};
/** Narrador genérico de live: fone, óculos escuros e camiseta lisa. Não imita rosto de ninguém. */
const NARRA: Visual = {pele: '#c98a5e', cabelo: '#2a1d18', corte: 'curto', blusa: '#1d1b28', detalhe: '#ffc42e', calca: '#33405e', oculos: 'escuro', neon: '#191722', barba: '#3a271d'};
const fixa = (f: number, tipo: 'fala' | 'boca' | 'cabeca'): Pose => { const r = Math.sin(f / 5) * 3; return tipo === 'boca' ? {mF: [34, -226 + r], mT: [-14, -224 + r], pF: [24, 0], pT: [-24, 0], cab: r * 0.8, dy: r} : tipo === 'cabeca' ? {mF: [118, -330 + r], mT: [-118, -330 + r], pF: [24, 0], pT: [-24, 0], cab: r} : {mF: [104 + r * 3, -196 + Math.sin(f / 3) * 22], mT: [-96, -170 - Math.sin(f / 3) * 16], pF: [24, 0], pT: [-24, 0], cab: Math.sin(f / 4) * 5, dy: -Math.abs(Math.sin(f / 3)) * 6}; };
const Narrador: React.FC<{tipo: 'fala' | 'boca' | 'cabeca'}> = ({tipo}) => { const f = useCurrentFrame(), s = tipo === 'fala'; return <g><Cria id={`nr${tipo}`} v={NARRA} p={fixa(f, tipo)} f={f} rosto={s ? 'fala' : 'susto'} /><g stroke={K} strokeWidth={7} strokeLinejoin="round" transform={`rotate(${fixa(f, tipo).cab} 0 -212)`}><path d="M -104 -300 Q -106 -440 0 -442 Q 106 -440 104 -300" fill="none" stroke={K} strokeWidth={30} /><path d="M -104 -300 Q -106 -440 0 -442 Q 106 -440 104 -300" fill="none" stroke="#f4f7fb" strokeWidth={17} />{[-1, 1].map((e) => <rect key={e} x={e * 104 - 21} y={-318} width={42} height={76} rx={19} fill="#f4f7fb" />)}</g></g>; };
/** Janela da live no canto. */
const Cam: React.FC<{tipo: 'fala' | 'boca' | 'cabeca'; grande?: boolean; at?: number}> = ({tipo, grande, at = 0}) => {
  const f = useCurrentFrame(), k = vai(f, at, at + 7, 0, 1);
  return <svg width={1080} height={1920} style={{position: 'absolute'}}><defs><clipPath id="cw"><rect x={0} y={0} width={410} height={410} rx={26} /></clipPath><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#4b5320" /><stop offset="1" stopColor="#9aa65a" /></linearGradient></defs>
    <g transform={grande ? `translate(93 420) scale(${2.18 * (0.9 + 0.1 * k)})` : `translate(${40 - 480 * (1 - k)} 1330) scale(.92)`}><g clipPath="url(#cw)"><rect width={410} height={410} fill="url(#cg)" />{[0, 1, 2, 3].map((i) => <rect key={i} x={24 + i * 100} y={30 + (i % 2) * 40} width={62} height={92} rx={8} fill="#fff" opacity={0.14} />)}<g transform="translate(205 520) scale(.94)"><Adesivo id="nrz"><Narrador tipo={tipo} /></Adesivo></g></g><rect width={410} height={410} rx={26} fill="none" stroke={K} strokeWidth={17} /><rect width={410} height={410} rx={26} fill="none" stroke="#ffc42e" strokeWidth={8} /><g transform="translate(22 22)"><rect width={122} height={44} rx={10} fill="#e8322d" stroke={K} strokeWidth={5} /><circle cx={24} cy={22} r={8} fill="#fff" opacity={f % 24 < 14 ? 1 : 0.3} /><text x={42} y={33} fontFamily="Poppins" fontWeight={800} fontSize={29} fill="#fff">LIVE</text></g></g></svg>;
};
const Placar: React.FC<{at: number}> = ({at}) => { const f = useCurrentFrame(), k = vai(f, at, at + 8, -260, 0); return <svg width={1080} height={1920} style={{position: 'absolute'}}><g transform={`translate(540 ${250 + k})`} stroke={K} strokeWidth={9} fontFamily="Poppins" fontWeight={800} fontSize={52} textAnchor="middle"><path d="M -480 -50 H -80 L -110 50 H -510 Z" fill="#1f8fd6" /><path d="M 110 -50 H 510 L 480 50 H 80 Z" fill="#7a35d8" /><path d="M -90 -66 H 110 L 90 66 H -110 Z" fill="#232a16" /><g stroke="none" fill="#fff"><text x={-300} y={19}>BLACK</text><text x={295} y={19}>THURZIN</text><text y={24} fontSize={68} fill="#ffdb3b">X</text></g></g></svg>; };

const Luta: React.FC = () => {
  const f = useCurrentFrame(), t = f - C.luta, m = C.cai - C.luta, caiu = t >= m, q = Math.max(0, Math.min(1, (t - m) / 13));
  const g1 = 34, g2 = 62, esp = m - 30, SU = (n: number) => n * n * (3 - 2 * n), so = caiu ? Math.exp(-(t - m) / 5) : 0;
  const acT = (g: number): Acao => { const u = g - C.luta; return u > m ? 'voo' : u < g1 - 4 ? 'corre' : u < g2 - 8 && u > g2 - 24 ? 'corre' : Math.floor(u / 8) % 2 ? 'agacha' : 'mira'; };
  const acB = (g: number): Acao => { const u = g - C.luta; return u < 26 ? 'corre' : u > esp + 6 && u < m + 12 ? 'pula' : u > 26 && u < 60 && Math.floor(u / 9) % 2 ? 'agacha' : 'mira'; };
  const xT = vai(t, 0, g1 - 4, 760, 255) - vai(t, g2 - 24, g2 - 8, 0, 45) + (caiu ? 60 * (1 - Math.exp(-(t - m) / 6)) : 0), xB = vai(t, 0, 26, -820, -290) + vai(t, esp - 16, esp + 10, 0, 60), pB = t > esp + 6 && t < m + 16 ? -300 * Math.sin(((t - esp - 6) / (m + 10 - esp)) * Math.PI) : 0;
  return (
    <>
      <Mundo cam={t < esp ? {x: 0, y: -190, d: vai(t, 0, esp, 1500, 1180, SU), sobe: 11, gira: vai(t, 0, esp, 26, -14, SU)} : {x: vai(t, esp, m, 0, 60, SU), y: -205 + pB * 0.4, d: vai(t, esp, m, 1180, 1060, SU) - 140 * so, sobe: vai(t, esp, m, 11, 4), gira: vai(t, esp, m + 20, -14, 12, SU), rola: -3 * so}} treme={caiu ? 24 * so : t < 30 ? 3 : 0}>
        <Morro />
        {[4, 12, 20, 28].map((i) => <React.Fragment key={i}><Poeira x={vai(i, 0, g1 - 4, 760, 255) + 30} at={C.luta + i} dir={1} /><Poeira x={vai(i, 0, 26, -820, -290) - 30} at={C.luta + i} /></React.Fragment>)}
        <Ator id="bl" v={SKINS.black} x={xB} y={Math.min(0, pB)} s={1.06} faceEm={() => 1} acao={acB} arma="ouro" rosto="bravo" vida={100} vel={t < 26 ? 12 : 0} tranco={Math.max(0, ...[44, 52, m - 3].map((a) => (t < a ? 0 : Math.exp(-(t - a) / 3))))} amassa={t > m + 16 ? 0.2 * Math.exp(-(t - m - 16) / 4) : 0} />
        <Ator id="th" v={SKINS.thurzin} x={xT} y={caiu ? -170 * Math.sin(q * Math.PI) : 0} s={1.06} faceEm={() => -1} acao={acT} arma={caiu ? undefined : 'neon'} vida={caiu ? 0 : 100} vel={t < g1 - 4 ? -12 : 0} tomba={caiu ? 88 * SU(q) : 0} seed={5} />
        <Gelo x={130} at={C.luta + g1} golpes={[C.luta + 46, C.luta + 54]} giro={10} skin="rubro" /><Gelo x={90} z={-240} at={C.luta + g2} giro={-16} skin="rubro" />
        {[44, 52].map((a) => <Tiro key={a} de={[xB + 150, -200]} ate={[80, -200]} at={C.luta + a} />)}
        <Tiro de={[xB + 150, -200 + pB]} ate={[xT, -300]} at={C.cai - 3} /><Dano x={xT - 60} at={C.cai} n={201} />
        <Poeira x={xT} at={C.cai + 13} dir={1} /><Poeira x={xT} at={C.cai + 13} />
      </Mundo>
      <Riscos k={vai(t, m - 12, m - 4, 0, 0.8) * vai(t, m + 4, m + 14, 1, 0)} />
      {t > esp && <Tarja k={vai(t, esp, esp + 10, 0, 0.8)} />}
      <Placar at={C.luta} />
      <Cam tipo={caiu ? 'cabeca' : t > 40 ? 'boca' : 'fala'} at={C.luta} />
    </>
  );
};
/** O mouse parado do lado do teclado: a piada do momento. */
const Mesa: React.FC = () => {
  const f = useCurrentFrame(), t = f - C.pausa, z = vai(t, 0, 78, 1, 1.22);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(900px 900px at 50% 45%,#6f7a35,#171c0d 75%)'}}><svg width={1080} height={1920} stroke={K} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">
      <g transform={`translate(540 960) scale(${z}) translate(-540 -960)`}><path d="M -80 1290 L 200 700 H 880 L 1160 1290 Z" fill="#8a5a3c" /><path d="M 330 780 H 760 L 850 1220 H 250 Z" fill="#23202c" /><path d="M 330 780 H 760" stroke="#c95cff" strokeWidth={9} />
        <path d="M 548 850 Q 560 700 700 660 T 900 480" fill="none" strokeWidth={22} /><path d="M 430 960 Q 424 832 545 830 Q 666 832 660 960 Q 656 1130 545 1134 Q 434 1130 430 960 Z" fill="#f4f1ea" /><path d="M 430 962 H 660 M 545 830 V 962" fill="none" /><rect x={526} y={856} width={38} height={74} rx={19} fill="#c95cff" /><path d="M 456 1000 Q 462 1082 504 1106" fill="none" stroke="#fff" strokeWidth={15} />
        <g opacity={vai(t, 22, 34, 0, 0.9)} stroke="#fff" strokeWidth={5} fill="none"><path d="M 660 900 L 800 800 M 660 960 L 830 940 M 650 1030 L 790 1090 M 700 872 Q 716 920 712 954 Q 712 1004 694 1050 M 748 838 Q 772 900 766 947 Q 766 1020 740 1070" /></g></g>
    </svg></AbsoluteFill>
  );
};
const Fim: React.FC = () => {
  const f = useCurrentFrame(), t = f - C.fim;
  return <Mundo cam={{x: 0, y: -330, d: vai(t, 0, 98, 1250, 980), sobe: 5, gira: vai(t, 0, 98, 22, -8)}}><Morro /><Ator id="bf" v={SKINS.black} x={vai(t, 0, 98, -260, 60, (n) => n)} z={60} s={1.2} acao="corre" arma="ouro" rosto="convencido" vel={0} />{[8, 22, 36, 50, 64, 78].map((i) => <Poeira key={i} x={vai(i, 0, 98, -260, 60, (n) => n) - 30} z={60} at={C.fim + i} />)}<Pe x={360} z={-120} w={300} h={900}><path d="M -26 -60 L -60 -860 H 60 L 26 -60 Z" fill="#ffd23a" opacity={0.35} /><g stroke={K} strokeWidth={7}><path d="M -76 0 V -70 L 0 -92 L 76 -70 V 0 Z" fill="#7a35d8" /><path d="M -76 -70 L 0 -92 L 76 -70 L 0 -50 Z" fill="#b06bff" /></g></Pe></Mundo>;
};
export const NemClicou: React.FC = () => {
  const f = useCurrentFrame(), S = (at: number, s: string, v = 0.5) => <Sequence key={`${s}${at}`} from={at} durationInFrames={105}><Audio src={staticFile(`nuko/sfx/${s}.wav`)} volume={v} /></Sequence>, L = C.luta;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{filter: 'saturate(1.2) contrast(1.06)'}}>
        {f < b(4) ? <><Mundo cam={{x: 0, y: -300, d: vai(f, 0, b(4), 1330, 1080), sobe: 6, gira: vai(f, 0, b(4), -22, 10)}}><Morro /><Ator id="ab" v={SKINS.black} x={-235} z={40} y={-500 * Math.max(0, 1 - f / 7)} s={1.15} acao={(g) => (g < 7 ? 'voo' : 'mira')} arma="ouro" rosto="bravo" amassa={f > 6 ? 0.25 * Math.exp(-(f - 7) / 4) : 0} /><Ator id="at" v={SKINS.thurzin} x={235} z={40} y={-500 * Math.max(0, 1 - (f - 5) / 7)} s={1.15} faceEm={() => -1} acao={(g) => (g < 12 ? 'voo' : 'mira')} arma="neon" seed={4} amassa={f > 11 ? 0.25 * Math.exp(-(f - 12) / 4) : 0} /><Poeira x={-235} z={60} at={7} /><Poeira x={235} z={60} at={12} dir={1} /></Mundo><AbsoluteFill style={{transform: 'translateY(-90px)'}}><FaixaNome at={0} nome="X1 DOS CRIAS" cor={['#fff3b8', '#ffb01f']} borda="#ffc42e" /></AbsoluteFill></>
          : f < L ? <><AbsoluteFill style={{background: 'linear-gradient(#3c4520,#12160d)'}} /><Cam tipo={f < b(6) ? 'boca' : 'fala'} grande at={b(4)} /></> : f < C.pausa ? <Luta /> : f < C.fim ? <Mesa /> : <Fim />}
      </AbsoluteFill>
      {[b(4), L, C.cai, C.pausa, C.fim].map((c) => <Clarao key={c} at={c} dur={5} />)}
      <Legenda itens={[[0, b(2), 'lembra desse *dia*?'], [b(2), b(4), 'Black contra *Thurzin*'], [b(4), b(6), 'meu Deus... *não*...'], [b(6), L, 'vai *começar!*'], [C.pausa + 8, C.fim, 'nem *clicou*...'], [C.fim, b(22) + 8, 'quem viu *ao vivo*'], [b(22) + 8, DUR_NEMCLICOU, 'nunca *esqueceu*']]} />
      {[S(7, SOM.queda, 0.4), S(12, SOM.queda, 0.4), S(b(4), 'ff-lento', 0.5), S(b(6), SOM.contagem, 0.4), S(L + 2, 'ff-passos', 0.5), S(L + 34, SOM.geloSobe, 0.6), S(L + 44, SOM.tiro, 0.45), S(L + 52, SOM.tiro, 0.45), S(L + 62, SOM.geloAgacha, 0.6), S(L + 76, SOM.agacha, 0.4), S(C.cai - 30, 'ff-lento', 0.7), S(C.cai - 3, SOM.doze, 0.6), S(C.cai, 'ff-capa-1', 0.85), S(C.cai + 13, SOM.queda, 0.45), S(C.pausa + 20, 'ff-clique', 0.25), S(C.fim, 'ff-passos', 0.4), S(C.fim + 22, 'ff-passos', 0.4), S(C.fim, SOM.abate, 0.4)]}
    </AbsoluteFill>
  );
};
