/**
 * DIRETOR: descreva o filme em dados e o motor cuida de corrida, coice, dano, queda, câmera lenta, tremida, letreiro e som.
 * Tempo em SEGUNDOS da cena. x: esquerda negativo, direita positivo. Exemplo completo em Exemplo.tsx.
 * A câmera lenta é de verdade: `lento` numa batida estica o tempo em volta dela, então a cena dura mais do que os eventos somados.
 */
import React from 'react';
import {AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Adesivo, Cam, Clima, Mundo, Pe} from './mundo';
import {Acao, Cria, Item, ELENCO, K, pose, poseSuave, Rosto, SKINS, Visual} from './cria';
import {Abate, Ator, Caixa, Cascas, Clarao, Dano, Emblema, FaixaNome, Gelo, Legenda, Poeira, Riscos, SOM, Tarja, Tiro, Titulo, Trava, vai} from './efeitos';
import {Campo, Fabrica, Morro, Praca, Quarto} from './praca';
import {batidasVolta, Volta, VoltaF} from './volta';

export const FPS = 30;
type Passos<T> = [number, T][];
export type AtorF = {
  id: string; skin: keyof typeof SKINS | Visual; z?: number; s?: number;
  /** posição: [segundo, x]. Entre dois pontos ele anda; se for rápido, corre sozinho. */
  x: Passos<number>;
  /** pulo: [segundo, altura]. */
  pulo?: [number, number][];
  /** ação a partir do segundo. Sem isso: corre quando anda, mira se tem arma, senão fica parado. */
  acao?: Passos<Acao | 'auto'>; rosto?: Passos<Rosto>; face?: Passos<1 | -1>; arma?: Item; vida?: boolean; some?: number; brilho?: string;
};
export type TiroF = {s: number; de: string; em: string; dano?: number; derruba?: boolean; lento?: boolean; conta?: string; selo?: string; erra?: boolean};
export type CenaF = {
  /** volta no tempo, ano por ano, no lugar da cena normal (volta.tsx). */
  volta?: VoltaF;
  seg: number; lugar?: 'fabrica' | 'morro' | 'praca' | 'campo' | 'quarto'; clima?: Clima; festa?: boolean; placa?: string;
  /** câmera: [segundo, posição]. d = distância (900 perto, 1600 longe); gira/sobe em graus. `segue` = id do ator no centro. */
  cam?: Passos<Cam>; segue?: string; atores?: AtorF[]; tiros?: TiroF[];
  gelo?: {s: number; x: number; z?: number; quebra?: number; golpes?: number[]; giro?: number; skin?: 'gelo' | 'rubro'}[];
  fala?: {s: number; ate: number; de: string; texto: string}[]; nome?: {s: number; ate: number; texto: string; cor: [string, string]; borda: string};
  /** quem viveu o momento, no canto de baixo, cortado no peito, com o celular na mão. É sempre o mesmo personagem do canal: `liso` por padrão. Tempo da cena. Use em planos de até 2 s; depois corte para ele de verdade (lugar 'quarto'). */
  narrador?: {s: number; ate: number; skin?: Visual; x?: number; esc?: number; acao?: Passos<Acao>; rosto?: Passos<Rosto>; olha?: [number, number]};
  /** título de capa no alto, desde o quadro 0: [[texto, cor], …]. */
  titulo?: {ate: number; linhas: [string, string?][]};
  /** a internet trava: a imagem para em `s`, o som e a história seguem, e ela volta em `ate` já com tudo resolvido. */
  trava?: {s: number; ate: number};
  /** capim desfocado na frente da câmera, para dar profundidade. */
  frente?: boolean; tela?: React.ReactNode; mundo?: React.ReactNode; som?: [number, string, number?][];
};
export type FilmeF = {cenas: CenaF[]; /** [início, fim, texto] em segundos do FILME; *palavra* fica amarela */ legendas?: [number, number, string][]};

const SU = (n: number) => n * n * (3 - 2 * n);
const passo = <T,>(p: Passos<T> | undefined, t: number, d: T): T => { let v = d; for (const [s, x] of p ?? []) if (t >= s) v = x; return v; };
const entre = (p: Passos<number>, t: number, ease = (n: number) => n) => {
  if (t <= p[0][0]) return p[0][1];
  for (let i = 1; i < p.length; i++) if (t < p[i][0]) return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * ease((t - p[i - 1][0]) / (p[i][0] - p[i - 1][0]));
  return p[p.length - 1][1];
};
const CAMPOS = {x: 0, y: -320, z: 0, d: 1300, sobe: 8, gira: 0, rola: 0};
const camera = (p: Passos<Cam>, t: number): Required<Cam> => Object.fromEntries((Object.keys(CAMPOS) as (keyof Cam)[]).map((k) => { let u = CAMPOS[k]; return [k, entre(p.map(([s, c]) => { u = c[k] ?? u; return [s, u]; }), t, SU)]; })) as Required<Cam>;
const solta = (t: number, a: number, q: number) => (t < a ? 0 : Math.exp(-((t - a) * FPS) / q));

/** Relógio da cena: quadro do filme -> quadro da história. Pausa curta no impacto e câmera lenta em volta dele. */
export const relogio = (c: CenaF): number[] => {
  const n = Math.round(c.seg * FPS), r: number[] = [], lentos = (c.tiros ?? []).filter((x) => x.lento).map((x) => x.s * FPS), secos = (c.tiros ?? []).filter((x) => x.derruba && !x.lento).map((x) => x.s * FPS);
  let g = 0; const pausa = new Map<number, number>();
  for (let i = 0; i < n; i++) {
    r.push(g);
    const alvo = [...lentos, ...secos].find((s) => g >= s + 1 && g < s + 2.2);
    if (alvo !== undefined && (pausa.get(alvo) ?? 0) < (lentos.includes(alvo) ? 5 : 2)) { pausa.set(alvo, (pausa.get(alvo) ?? 0) + 1); continue; }
    g += lentos.some((s) => g > s - 12 && g < s + 9) ? 0.34 : 1;
  }
  return r;
};
const saida = (r: number[], s: number) => { const i = r.findIndex((g) => g >= s * FPS); return i < 0 ? r.length + 999 : i; };

const Fala: React.FC<{x: number; y: number; at: number; ate: number; texto: string}> = ({x, y, at, ate, texto}) => {
  const f = useCurrentFrame(); if (f < at || f > ate) return null;
  const w = Math.max(200, texto.length * 34 + 70), k = vai(f, at, at + 5, 0.2, 1) * vai(f, ate - 3, ate, 1, 0.2);
  return <Pe x={x} y={y} z={240} w={w + 60} h={260}><g transform={`scale(${k}) translate(0 ${Math.sin(f / 7) * 3})`} stroke={K} strokeWidth={9} strokeLinejoin="round"><path d={`M ${-w / 2} -150 Q ${-w / 2} -180 ${-w / 2 + 30} -180 H ${w / 2 - 30} Q ${w / 2} -180 ${w / 2} -150 V -80 Q ${w / 2} -50 ${w / 2 - 30} -50 H 26 L 0 -8 L -20 -50 H ${-w / 2 + 30} Q ${-w / 2} -50 ${-w / 2} -80 Z`} fill="#fff" /><text y={-95} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={56} fill={K} stroke="none">{texto}</text></g></Pe>;
};
/** Capim grande e desfocado colado na lente. */
const Frente: React.FC = () => { const f = useCurrentFrame(); return <svg width={1080} height={1920} style={{position: 'absolute', filter: 'blur(9px)'}}>{[[-60, 0], [130, 1], [960, 2], [1130, 3]].map(([x, i]) => <g key={i} transform={`translate(${x} 1960) rotate(${Math.sin(f / 19 + i) * 3 + (i < 2 ? 10 : -10)}) scale(${1.15 + (i % 2) * 0.3})`}>{[-46, -22, 4, 27, 50].map((a, j) => <path key={a} d="M -20 0 Q -16 -220 26 -400 Q 20 -200 24 0 Z" fill={j % 2 ? '#2f4a1c' : '#3f6126'} transform={`rotate(${a * 0.55})`} />)}</g>)}</svg>; };

/** O personagem do canal dentro do momento: busto em primeiro plano, olhando para o lance. */
const NaFrente: React.FC<{n: NonNullable<CenaF['narrador']>}> = ({n}) => {
  const f = useCurrentFrame(), a = n.s * FPS, b = n.ate * FPS; if (f < a || f >= b) return null;
  const k = n.s === 0 ? 0 : vai(f, a, a + 7, 1, 0), e = n.esc ?? 2.1, t = f / FPS, troca = Math.max(0, ...(n.rosto ?? []).filter(([s]) => s > 0).map(([s]) => solta(t, s, 4))), ros = passo(n.rosto, t, 'normal' as Rosto);
  return <svg width={1080} height={1920} style={{position: 'absolute'}}><g transform={`translate(${n.x ?? 300} ${1620 + 200 * e + 900 * k - 46 * troca - 9 * Math.abs(Math.sin(f / 6))}) scale(${e * (1 - 0.05 * troca)} ${e * (1 + 0.09 * troca)}) rotate(${2 + Math.sin(f / 9) * 2.2 + (ros === 'susto' ? Math.sin(f * 1.9) * 0.9 : 0)})`}><Adesivo id="nafrente" r={3.5}><Cria id="nafrente" luz arma="celular" v={n.skin ?? ELENCO.liso} p={n.acao ? poseSuave((g) => passo(n.acao, g / FPS, 'parado' as Acao), f, 3) : pose('celular', f, 3)} f={f} rosto={ros} olha={n.olha ?? [0.7, -0.75]} seed={3} /></Adesivo></g></svg>;
};

const Palco: React.FC<{c: CenaF}> = ({c}) => {
  const f = useCurrentFrame(), t = f / FPS, tiros = c.tiros ?? [], atores = c.atores ?? [];
  const morte = (id: string) => tiros.find((x) => x.em === id && x.derruba)?.s ?? 1e9;
  const pos = (a: AtorF, u: number) => { const m = morte(a.id), golpe = tiros.find((x) => x.em === a.id && x.derruba), quem = atores.find((b) => b.id === golpe?.de); return u < m ? entre(a.x, u, (n) => n) : entre(a.x, m) + Math.sign(entre(a.x, m) - (quem ? entre(quem.x, m) : 0) || 1) * 60 * (1 - Math.exp(-((u - m) * FPS) / 6)); };
  const alto = (a: AtorF, u: number) => (a.pulo ?? []).reduce((y, [s, h]) => (u > s && u < s + 0.9 ? -h * Math.sin(((u - s) / 0.9) * Math.PI) : y), 0);
  const v = (a: AtorF, u: number) => (pos(a, u) - pos(a, u - 1 / FPS));
  const acao = (a: AtorF) => (g: number): Acao => { const u = g / FPS, q = passo<Acao | 'auto'>(a.acao, u, 'auto'); return u > morte(a.id) ? 'voo' : alto(a, u) < -4 ? 'pula' : Math.abs(v(a, u)) > 4 ? 'corre' : q !== 'auto' ? q : a.arma ? 'mira' : 'parado'; };
  const vira = (a: AtorF) => (g: number): 1 | -1 => { const u = Math.max(0, Math.min(g / FPS, morte(a.id))); if (a.face) return passo(a.face, u, 1); const w = v(a, u); if (Math.abs(w) > 4) return w > 0 ? 1 : -1; const alvo = tiros.filter((x) => x.de === a.id).find((x) => x.s >= u - 0.3) ?? tiros.find((x) => x.em === a.id && x.s >= u - 0.3), o = atores.find((b) => b.id === (alvo?.de === a.id ? alvo?.em : alvo?.de)) ?? atores.find((b) => b.id !== a.id); return o && pos(o, u) < pos(a, u) ? -1 : 1; };
  const cam = camera(c.cam ?? [[0, {}]], t), cai = tiros.filter((x) => x.derruba), bat = Math.max(0, ...cai.map((x) => solta(t, x.s, 5))), leve = Math.max(0, ...tiros.filter((x) => !x.derruba).map((x) => solta(t, x.s, 3)));
  const seg = atores.find((a) => a.id === c.segue), Lugar = {fabrica: <Fabrica clima={c.clima} festa={c.festa} />, campo: <Campo clima={c.clima} festa={c.festa} />, praca: <Praca clima={c.clima} festa={c.festa} placa={c.placa} />, morro: <Morro />, quarto: <Quarto />}[c.lugar ?? 'morro'];
  const mao = (a: AtorF, u: number): [number, number] => { const lado = vira(a)(u * FPS), ac = acao(a)(u * FPS); return [pos(a, u) + lado * 145 * (a.s ?? 1), (ac === 'agacha' ? -150 : -200) * (a.s ?? 1) + alto(a, u)]; };
  return (
    <>
      <Mundo cam={{...cam, x: cam.x + (seg ? pos(seg, t) : 0), d: cam.d - 150 * bat, rola: cam.rola + 2.4 * bat}} clima={c.clima} treme={24 * bat + 8 * leve}>
        {Lugar}
        {atores.map((a) => {
          if (a.some !== undefined && t > a.some) return null;
          const m = morte(a.id), u = (t - m) * FPS, q = Math.max(0, Math.min(1, u / 11)), x = pos(a, t), s = Math.sign(x - entre(a.x, Math.min(m, 1e6))) || 1;
          if (u > 18) return <Caixa key={a.id} x={x} z={a.z} at={(m * FPS) + 18} />;
          const levou = tiros.filter((k) => k.em === a.id && !k.erra && t >= k.s), hp = Math.max(0, 100 - levou.reduce((n, k) => n + (k.derruba ? 100 : (k.dano ?? 40) / 2), 0));
          const dor = Math.max(0, ...levou.filter((k) => !k.derruba).map((k) => solta(t, k.s, 4))), cas = (a.pulo ?? []).reduce((n, [p]) => Math.max(n, solta(t, p + 0.9, 4)), 0), w = v(a, t);
          return <Ator key={a.id} id={a.id} v={typeof a.skin === 'string' ? SKINS[a.skin] : a.skin} x={x + dor * s * 14} z={a.z} s={a.s} y={u > 0 ? -150 * Math.sin(q * Math.PI) : alto(a, t)} tomba={u > 0 ? s * 88 * SU(q) : 0}
            faceEm={vira(a)} acao={acao(a)} arma={u > 0 ? undefined : a.arma} vida={a.vida === false ? undefined : hp} vel={Math.abs(w) > 6 && u < 0 ? w : 0} seed={a.id.length + a.id.charCodeAt(0)} brilho={a.brilho} rosto={u > 0 || dor > 0.3 ? 'susto' : passo(a.rosto, t, a.arma ? 'bravo' : 'normal')}
            tranco={Math.max(0, ...tiros.filter((k) => k.de === a.id).map((k) => solta(t, k.s - 0.1, 3)))} amassa={0.2 * dor + 0.26 * cas} filtro={u > 0 ? `brightness(${1 + 1.2 * Math.max(0, 1 - u / 6)}) opacity(${vai(u, 11, 18, 1, 0)})` : undefined} />;
        })}
        {atores.map((a) => a.x.slice(1).map(([s], i) => Math.abs(a.x[i + 1][1] - a.x[i][1]) / (s - a.x[i][0]) < 130 ? null : [0, 0.25, 0.5].filter((d) => a.x[i][0] + d < s).map((d) => <Poeira key={`${a.id}${i}${d}`} x={entre(a.x, a.x[i][0] + d)} z={a.z} at={Math.round((a.x[i][0] + d) * FPS)} dir={a.x[i + 1][1] > a.x[i][1] ? -1 : 1} />)))}
        {(c.gelo ?? []).map((g, i) => <Gelo key={i} x={g.x} z={g.z} at={Math.round(g.s * FPS)} quebra={g.quebra === undefined ? undefined : Math.round(g.quebra * FPS)} golpes={g.golpes?.map((k) => Math.round(k * FPS))} giro={g.giro} skin={g.skin} />)}
        {tiros.map((k, i) => { const de = atores.find((a) => a.id === k.de), em = atores.find((a) => a.id === k.em); if (!de || !em) return null; const m = mao(de, k.s - 0.1), at = Math.round(k.s * FPS), xa = pos(em, k.s), lado = Math.sign(xa - m[0]) || 1;
          return <React.Fragment key={i}><Tiro de={m} ate={k.erra ? [xa + lado * 420, -520] : [xa, (k.derruba ? -300 : -210) + alto(em, k.s)]} at={at - 3} z={(de.z ?? 0) + 30} cor={de.arma === 'neon' ? '#59d8ff' : '#ffe14a'} /><Cascas x={m[0] - lado * 80} y={m[1]} at={at - 2} dir={-lado} />{!k.erra && <Dano x={xa - 60} z={em.z} at={at} n={k.dano ?? (k.derruba ? 201 : 40)} />}</React.Fragment>; })}
        {(c.fala ?? []).map((q, i) => { const a = atores.find((b) => b.id === q.de); return a ? <Fala key={i} x={pos(a, t)} y={-430 * (a.s ?? 1) + alto(a, t)} at={q.s * FPS} ate={q.ate * FPS} texto={q.texto} /> : null; })}
        {c.mundo}
      </Mundo>
      {c.frente && <Frente />}
      {tiros.filter((k) => k.lento).map((k) => <React.Fragment key={k.s}><Riscos k={vai(t, k.s - 0.4, k.s - 0.15, 0, 0.8) * vai(t, k.s + 0.12, k.s + 0.4, 1, 0)} /><Tarja k={vai(t, k.s - 0.5, k.s - 0.25, 0, 0.9) * vai(t, k.s + 0.15, k.s + 0.4, 1, 0)} /></React.Fragment>)}
      {cai.map((k) => <Clarao key={k.s} at={Math.round(k.s * FPS)} dur={4} cor="#ffe9a0" />)}
    </>
  );
};

/** Uma cena: imagem no relógio da história; letreiros e som no relógio do filme. */
const Cena: React.FC<{c: CenaF}> = ({c}) => {
  const f = useCurrentFrame(), r = React.useMemo(() => relogio(c), [c]), S = (s: number, som: string, v = 0.5) => <Sequence key={`${som}${s}`} from={saida(r, s)} durationInFrames={90}><Audio src={staticFile(`nuko/sfx/${som}.wav`)} volume={v} /></Sequence>;
  return (
    <>
      <Freeze frame={r[Math.min(c.trava && f >= c.trava.s * FPS && f < c.trava.ate * FPS ? Math.round(c.trava.s * FPS) : f, r.length - 1)]}>{c.volta ? <Volta v={c.volta} /> : <Palco c={c} />}</Freeze>
      {c.volta && batidasVolta(c.volta).map((s, i, l) => S(s, i === l.length - 1 ? SOM.sniper : SOM.geloSobe, i === l.length - 1 ? 0.5 : 0.3))}
      {(c.tiros ?? []).filter((k) => k.derruba && k.conta).map((k) => <Abate key={k.s} at={saida(r, k.s)} conta={k.conta} />)}{(c.tiros ?? []).filter((k) => k.selo).map((k) => <Emblema key={k.s} at={saida(r, k.s)} texto={k.selo!} />)}
      {c.nome && f < c.nome.ate * FPS && <FaixaNome at={c.nome.s * FPS} nome={c.nome.texto} cor={c.nome.cor} borda={c.nome.borda} />}{c.tela}
      {c.trava && <Trava at={Math.round(c.trava.s * FPS)} ate={Math.round(c.trava.ate * FPS)} />}{c.narrador && <NaFrente n={c.narrador} />}{c.titulo && <Titulo ate={c.titulo.ate * FPS} linhas={c.titulo.linhas} />}
      {(c.tiros ?? []).map((k, i) => <React.Fragment key={i}>{S(k.s - 0.1, k.derruba ? SOM.sniper : SOM.tiro, k.derruba ? 0.55 : 0.42)}{k.derruba && S(k.s, `ff-capa-${1 + (i % 4)}`, 0.8)}{k.lento && S(Math.max(0, k.s - 0.45), 'ff-lento', 0.7)}</React.Fragment>)}
      {(c.gelo ?? []).map((g, i) => <React.Fragment key={i}>{S(g.s, SOM.geloSobe, 0.55)}{g.quebra !== undefined && S(g.quebra, SOM.geloQuebra, 0.45)}</React.Fragment>)}{(c.som ?? []).map(([s, n, v]) => S(s, n, v))}
    </>
  );
};
export const duracao = (m: FilmeF) => m.cenas.reduce((n, c) => n + Math.round(c.seg * FPS), 0);
export const Filme: React.FC<{m: FilmeF}> = ({m}) => {
  let de = 0; const f = useCurrentFrame(), cortes: number[] = [];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{filter: 'saturate(1.2) contrast(1.06)'}}>{m.cenas.map((c, i) => { const n = Math.round(c.seg * FPS), at = de; de += n; if (i) cortes.push(at); return <Sequence key={i} from={at} durationInFrames={n}><Cena c={c} /></Sequence>; })}</AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(120% 78% at 50% 46%, transparent 62%, rgba(8,8,24,.42))'}} />
      {cortes.filter((c) => f >= c && f < c + 5).map((c) => <Clarao key={c} at={c} dur={4} />)}
      <Legenda y={(q) => { let ini = 0; for (const c of m.cenas) { const n = Math.round(c.seg * FPS), g = q - ini; if (g < n) return c.narrador && g >= c.narrador.s * FPS && g < c.narrador.ate * FPS ? 1040 : 1512; ini += n; } return 1512; }} itens={(m.legendas ?? []).map(([a, b, s]) => [Math.round(a * FPS), Math.round(b * FPS), s])} />
    </AbsoluteFill>
  );
};
