/**
 * FF31Dez19hDuo - Nuko Free Fire 3D, 31/12/2026 as 19h (aposta do dia e
 * video para mandar: amigo/duo no centro).
 * Roteiro: ff-duo-parado.json (13 falas). Vivencia, sem pessoa real.
 * Nao sugere morte: o duo so parou de entrar; nada de tumulo, estatua de
 * homenagem ou "modo silencioso". O pombo e uma bolinha cinza sobre a
 * cabeca (o kit nao tem peca de pombo).
 * Quadro 1 = capa: Liso colorido acenando ao lado do duo CINZA parado no
 * meio do aceno, placa PARADO DESDE 2020 e titulo PARADO / DESDE 2020.
 * Mania do gelo antes de pedir aparece na fala 3 (gelo subindo, ~10 s).
 * Viradas: um dia ele nao entrou (fala 5); gelo sobe sozinho na ultima
 * safe (fala 8). Duo volta COLORIDO na fala 10, placa BORA?. Fim: lobby
 * cheio, dois acenando - imagem que volta ao quadro 1 sem o cinza, sem
 * pedido falado alem da ultima fala do roteiro.
 */
import React from 'react';
import {ELENCO, TURMA} from '../nuko-ff/cria';
import type {Ator3, Cena3, Filme3F} from './contrato';
import {duracao3, Filme3D} from './Filme3D';

/**
 * TEMPOS ESTIMADOS (a voz real vem depois e o pai reajusta): vozRealS =
 * palavras/2.35 (2 casas); inicio da 1a = 0; fim = inicio + vozRealS/1.18;
 * inicio da proxima = fim anterior + 0.15. Total estimado: 76.09 s
 * (alvo 1:05-1:20). O seg das cenas de cada fala soma (fim-inicio+0.15);
 * a ultima fala fecha no total, sem cena GAP. Legendas derivam de
 * TEMPOS_FALAS e o motor as divide palavra por palavra.
 * TRILHAS: o motor 3D nao toca trilha nem voz; quem junta o audio usa
 * TRILHAS abaixo. So as 6 trilhas ff-* (ff-lembranca predominante);
 * nenhuma musica comercial no arquivo.
 */
export const ATEMPO_NARRACAO = 1.18;
export const TEMPOS_FALAS = [
  {n: 1, inicio: 0.00, fim: 2.12, vozRealS: 2.50, texto: "Meu duo está *parado aqui desde 2020*."},
  {n: 2, inicio: 2.27, fim: 9.49, vozRealS: 8.52, texto: "Todo dia eu chamo. Todo dia, nada. Ele fica ali, *cinza, no meio do aceno*, com um pombo na cabeça."},
  {n: 3, inicio: 9.64, fim: 18.55, vozRealS: 10.52, texto: "Ele tinha uma mania: *subia o gelo antes de alguém pedir*. Eu nem terminava de falar socorro, o gelo já estava lá."},
  {n: 4, inicio: 18.70, fim: 24.20, vozRealS: 6.49, texto: "A gente perdeu muita partida junto. Ganhou pouca. Mas *nenhuma era chata*, porque ele ria de tudo."},
  {n: 5, inicio: 24.35, fim: 31.11, vozRealS: 7.97, texto: "Aí *um dia ele não entrou*. Nem no outro. A vida chamou ele para outro lugar, e o boneco ficou."},
  {n: 6, inicio: 31.26, fim: 37.55, vozRealS: 7.42, texto: "Eu continuei jogando. Squad novo, gente boa. Mas *ninguém subia o gelo* antes de eu pedir."},
  {n: 7, inicio: 37.70, fim: 41.48, vozRealS: 4.47, texto: "Ontem, *última safe*, eu caí sem saída. Gritei socorro para ninguém, por costume."},
  {n: 8, inicio: 41.63, fim: 47.24, vozRealS: 6.62, texto: "E *subiu um gelo na minha frente*. No lugar certo. Antes de eu terminar de pedir."},
  {n: 9, inicio: 47.39, fim: 55.54, vozRealS: 9.61, texto: "Eu olhei para trás, com o *coração na boca*, igual criança que ouve a voz do amigo na rua."},
  {n: 10, inicio: 55.69, fim: 60.58, vozRealS: 5.77, texto: "Ele estava lá. *Colorido de novo*. Sem pombo. Só falou uma palavra: bora?"},
  {n: 11, inicio: 60.73, fim: 66.26, vozRealS: 6.53, texto: "A gente perdeu aquela partida em dois minutos. Rindo. *Igual a 2020*, só que com a barba maior."},
  {n: 12, inicio: 66.41, fim: 70.34, vozRealS: 4.64, texto: "Hoje o *lobby está cheio de novo*. Dois bonecos acenando, nenhum parado, nenhum cinza."},
  {n: 13, inicio: 70.49, fim: 75.01, vozRealS: 5.33, texto: "Manda para o *duo que sumiu*. Como era o nome dele?"},
] as const;
export const TRILHAS = [
  {de: 0.00, ate: 23.91, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "quadro 1, duo cinza, mania do gelo, partidas juntos"},
  {de: 24.05, ate: 37.00, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: "um dia ele nao entrou; squad novo sem gelo"},
  {de: 37.15, ate: 47.61, trilha: 'ff-x1-final', volume: '-20 dB sob a voz', nota: "ultima safe; gelo sobe sozinho"},
  {de: 47.75, ate: 59.28, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "olhei para tras; ele voltou colorido"},
  {de: 59.43, ate: 65.82, trilha: 'ff-highlight', volume: '-20 dB sob a voz', nota: "perderam rindo, igual a 2020"},
  {de: 65.97, ate: 75.01, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "lobby cheio; fecho nos dois acenando"},
] as const;

type Extra = Partial<Ator3>;
const at = (id: string, skin: Ator3['skin'], x: number, o: Extra = {}): Ator3 => ({id, skin, x: [[0, x]], vida: false, ...o});
const liso = (x: number, o: Extra = {}) => at('l', ELENCO.liso, x, o);
const turma = (i: number, x: number, o: Extra = {}) => at(`t${i}`, TURMA[i], x, o);
const cam = (seg: number, d: number, gira: number, y = -240, sobe = 4): Cena3['cam'] =>
  [[0, {d: d + 90, gira: gira - 7, y: y - 8, sobe: sobe + 2}], [Math.min(0.3, seg), {d, gira, y, sobe}], [seg, {d: d - 45, gira: gira + 6, y: y + 5, sobe}]];
const gente = (i: number, x: number, z: number, acao: 'festa' | 'parado' = 'festa') =>
  at(`t${i}`, TURMA[i], x, {z, vira: [[0, 180 - x / 14]], acao: [[0, acao]]});

// Duo: colorido (skin da turma) nas lembrancas e na volta; CINZA inteiro
// (pele, cabelo e roupa) enquanto esta parado no lobby, como o boneco
// cinza customizado do exemplo de ontem, sem encolher.
const duo = (x: number, o: Extra = {}) => at('d', TURMA[3], x, o);
const CINZA = {pele: '#9aa0a8', cabelo: '#555b63', corte: 'curto' as const, blusa: '#8a8f98', manga: '#8a8f98', calca: '#6b7078', sapato: '#4a4f58'};
const duoCinza = (x: number, o: Extra = {}) => at('d', CINZA, x, o);
// Pombo: bolinha cinza sobre a cabeca do duo parado (kit nao tem pombo).
const pombo = (x: number) => ({tipo: 'bola', x, z: 40, y: 445, s: 0.32, cor: '#7d838d'});
const placaParado = {tipo: 'placa', x: 0, z: 150, y: 300, s: 0.55, texto: 'PARADO DESDE 2020', cor: '#4b5320'};

export const filme19h: Filme3F = {
  cenas: [
    // fala 1a - quadro 1/capa: Liso colorido acenando, duo CINZA parado no meio do aceno
    {seg: 1.13, lugar: 'vila', clima: 'tarde', cam: cam(1.13, 820, -8, -245, 6), titulo: {ate: 1.34, linhas: [['PARADO'], ['DESDE 2020', '#ffd23a']]}, objetos: [placaParado, pombo(140)], atores: [liso(-170, {acao: [[0, 'acena']], rosto: [[0, 'feliz']]}), duoCinza(140, {vira: [[0, 0]], acao: [[0, 'acena']], rosto: [[0, 'normal']]})]},
    // fala 1b - mesmo quadro, titulo continua ate ~2,6 s; so o Liso se mexe
    {seg: 1.14, lugar: 'vila', clima: 'tarde', cam: cam(1.14, 760, 6, -250, 5), titulo: {ate: 1.26, linhas: [['PARADO'], ['DESDE 2020', '#ffd23a']]}, objetos: [placaParado, pombo(140)], atores: [liso(-170, {acao: [[0, 'acena']], rosto: [[0, 'normal']]}), duoCinza(140, {vira: [[0, 0]], acao: [[0, 'acena']], rosto: [[0, 'normal']]})]},
    // fala 2a - todo dia eu chamo: Liso chama, duo cinza nao responde
    {seg: 2.45, lugar: 'vila', clima: 'tarde', cam: cam(2.45, 780, -10, -250, 5), objetos: [placaParado, pombo(180)], atores: [liso(-200, {acao: [[0, 'aponta']], rosto: [[0, 'normal']]}), duoCinza(180, {vira: [[0, 0]], acao: [[0, 'acena']]})], fala: [{s: 0.3, ate: 2.1, de: 'l', texto: 'BORA?'}]},
    // fala 2b - close no duo cinza, pombo na cabeca, meio do aceno
    {seg: 2.45, lugar: 'vila', clima: 'tarde', cam: cam(2.45, 520, 8, -265, 3), objetos: [pombo(0)], atores: [duoCinza(0, {vira: [[0, 0]], acao: [[0, 'acena']], rosto: [[0, 'normal']]})]},
    // fala 2c - todo dia, nada: Liso acena de novo e desanima
    {seg: 2.47, lugar: 'vila', clima: 'tarde', cam: cam(2.47, 800, 0, -250, 5), objetos: [placaParado, pombo(200)], atores: [liso(-190, {acao: [[0, 'acena'], [1.6, 'parado']], rosto: [[0, 'feliz'], [1.6, 'triste']]}), duoCinza(200, {vira: [[0, 0]], acao: [[0, 'acena']]})]},
    // fala 3a - lembranca colorida: a mania, gelo subindo antes de pedir (~10 s)
    {seg: 3.02, lugar: 'campo', clima: 'tarde', cam: cam(3.02, 800, -12, -248, 5), atores: [duo(160, {acao: [[0.3, 'estende'], [1.4, 'parado']], rosto: [[0, 'feliz']]}), liso(-220, {acao: [[0, 'caido']], rosto: [[0, 'susto']]})], gelo: [{s: 0.3, x: -90, golpes: [1.5]}]},
    // fala 3b - nem terminava de falar socorro, o gelo ja estava la
    {seg: 3.02, lugar: 'campo', clima: 'tarde', cam: cam(3.02, 720, 10, -255, 4), atores: [liso(-180, {acao: [[0, 'caido'], [1.8, 'parado']], rosto: [[0, 'susto'], [1.8, 'feliz']]}), duo(200, {arma: 'ouro', rosto: [[0, 'feliz']]})], gelo: [{s: 0.1, x: -50, golpes: [1.2]}], fala: [{s: 0.2, ate: 1.6, de: 'l', texto: 'SOCOR—'}]},
    // fala 3c - duo colorido ri da propria mania
    {seg: 3.03, lugar: 'campo', clima: 'tarde', cam: cam(3.03, 680, -6, -258, 3), atores: [duo(60, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), liso(-240, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]})]},
    // fala 4a - perdeu muita partida junto: dois caidos rindo
    {seg: 1.88, lugar: 'morro', clima: 'tarde', cam: cam(1.88, 820, -10, -248, 5), atores: [liso(-180, {acao: [[0, 'caido']], rosto: [[0, 'feliz']]}), duo(140, {acao: [[0, 'caido']], rosto: [[0, 'feliz']]})]},
    // fala 4b - ganhou pouca: placa de vitoria e comemoracao exagerada
    {seg: 1.88, lugar: 'morro', clima: 'tarde', cam: cam(1.88, 860, 8, -245, 6), objetos: [{tipo: 'placa', x: 0, z: -300, y: 260, s: 1.3, texto: 'VITÓRIA', cor: '#4b5320'}], atores: [liso(-170, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), duo(160, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]})]},
    // fala 4c - nenhuma era chata: ele ria de tudo
    {seg: 1.89, lugar: 'vila', clima: 'tarde', cam: cam(1.89, 700, 0, -255, 4), atores: [duo(80, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), liso(-220, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]})]},
    // fala 5a - VIRADA: um dia ele nao entrou; Liso acena para o espaco vazio
    {seg: 2.30, lugar: 'vila', clima: 'tarde', cam: cam(2.30, 800, -10, -250, 5), objetos: [placaParado], atores: [liso(-180, {acao: [[0, 'acena'], [1.7, 'parado']], rosto: [[0, 'feliz'], [1.7, 'triste']]})]},
    // fala 5b - nem no outro: noite, Liso sozinho olhando o lugar dele
    {seg: 2.30, lugar: 'vila', clima: 'noite', cam: cam(2.30, 740, 10, -255, 4), objetos: [placaParado], atores: [liso(-160, {vira: [[0, 40]], acao: [[0, 'parado']], rosto: [[0, 'triste']]})]},
    // fala 5c - a vida chamou ele para outro lugar, e o boneco ficou (cinza)
    {seg: 2.30, lugar: 'vila', clima: 'tarde', cam: cam(2.30, 820, 0, -248, 5), objetos: [placaParado, pombo(190)], atores: [liso(-200, {rosto: [[0, 'triste']]}), duoCinza(190, {vira: [[0, 0]], acao: [[0, 'acena']]})]},
    // fala 6a - continuei jogando: squad novo, gente boa, festa
    {seg: 2.14, lugar: 'campo', clima: 'tarde', cam: cam(2.14, 880, -12, -245, 6), atores: [liso(-280, {arma: 'ouro', rosto: [[0, 'normal']]}), turma(4, -80, {arma: 'neon', acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(12, 120, {acao: [[0, 'festa']]}), turma(7, 300, {arma: 'ouro', acao: [[0, 'festa']]})]},
    // fala 6b - Liso cai e ninguem sobe o gelo antes de ele pedir
    {seg: 2.14, lugar: 'campo', clima: 'tarde', cam: cam(2.14, 800, 10, -250, 5), atores: [liso(-220, {acao: [[0, 'caido']], rosto: [[0, 'susto']]}), turma(4, 160, {arma: 'neon', acao: [[0, 'mira']]}), turma(12, 330, {acao: [[0, 'mira']]})]},
    // fala 6c - close no Liso caido, sem gelo nenhum na frente
    {seg: 2.16, lugar: 'campo', clima: 'tarde', cam: cam(2.16, 560, -6, -262, 3), objetos: [{tipo: 'placa', x: 170, z: 60, y: 260, s: 0.45, texto: 'SEM GELO', cor: '#4b5320'}], atores: [liso(-60, {acao: [[0, 'caido']], rosto: [[0, 'triste']]})]},
    // fala 7a - ontem, ultima safe: Liso sozinho no morro, mirando
    {seg: 1.97, lugar: 'morro', clima: 'tarde', cam: cam(1.97, 840, -14, -245, 6), atores: [liso(-120, {acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(11, 340, {z: -110, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})], tiros: [{s: 1.2, de: 't11', em: 'l', erra: true}]},
    // fala 7b - caiu sem saida, gritou socorro para ninguem, por costume
    {seg: 1.97, lugar: 'morro', clima: 'tarde', cam: cam(1.97, 720, 10, -255, 4), atores: [liso(-140, {acao: [[0.3, 'caido']], rosto: [[0, 'susto']]})], fala: [{s: 0.7, ate: 2.4, de: 'l', texto: 'SOCORRO!'}]},
    // fala 8a - VIRADA: gelo sobe sozinho na frente dele, ninguem atras
    {seg: 1.92, lugar: 'morro', clima: 'tarde', cam: cam(1.92, 760, -10, -252, 5), atores: [liso(-220, {acao: [[0, 'caido']], rosto: [[0, 'susto']]})], gelo: [{s: 0.3, x: -60, golpes: [1.3]}]},
    // fala 8b - no lugar certo: close no gelo recem-subido
    {seg: 1.92, lugar: 'morro', clima: 'tarde', cam: cam(1.92, 580, 12, -260, 3), atores: [liso(-260, {acao: [[0, 'caido']], rosto: [[0, 'susto']]})], gelo: [{s: 0.05, x: 40, golpes: [1.4]}]},
    // fala 8c - antes de terminar de pedir: Liso se levanta olhando o gelo
    {seg: 1.92, lugar: 'morro', clima: 'tarde', cam: cam(1.92, 700, -6, -255, 4), atores: [liso(-200, {acao: [[0, 'caido'], [1.0, 'parado']], vira: [[1.0, 60]], rosto: [[0, 'susto']]})], gelo: [{s: 0.05, x: -40, golpes: [1.5]}]},
    // fala 9a - olhei para tras, coracao na boca
    {seg: 2.76, lugar: 'morro', clima: 'tarde', cam: cam(2.76, 680, 14, -258, 3), atores: [liso(-60, {vira: [[0, 0], [0.5, 150]], rosto: [[0, 'susto']]})]},
    // fala 9b - igual crianca que ouve a voz do amigo na rua: Liso corre
    {seg: 2.76, lugar: 'vila', clima: 'tarde', segue: 'l', cam: cam(2.76, 800, -20, -235, 4), atores: [liso(-420, {x: [[0, -420], [2.3, 260]], acao: [[0, 'anda']], rosto: [[0, 'feliz']]})]},
    // fala 9c - close no rosto, procurando de onde veio o gelo
    {seg: 2.77, lugar: 'vila', clima: 'tarde', cam: cam(2.77, 520, 8, -265, 3), atores: [liso(0, {vira: [[0, -30], [1.2, 30]], rosto: [[0, 'susto'], [1.6, 'feliz']]})]},
    // fala 10a - ele estava la, COLORIDO de novo, sem pombo, placa BORA?
    {seg: 2.52, lugar: 'vila', clima: 'tarde', cam: cam(2.52, 760, -8, -250, 5), objetos: [{tipo: 'placa', x: 0, z: 150, y: 300, s: 0.55, texto: 'BORA?', cor: '#4b5320'}], atores: [duo(150, {vira: [[0, 0]], acao: [[0, 'acena']], rosto: [[0, 'feliz']]}), liso(-220, {rosto: [[0, 'susto']]})], fala: [{s: 1.2, ate: 2.5, de: 'd', texto: 'BORA?'}]},
    // fala 10b - so falou uma palavra: os dois acenando, coloridos
    {seg: 2.52, lugar: 'vila', clima: 'tarde', cam: cam(2.52, 800, 8, -248, 5), objetos: [{tipo: 'placa', x: 0, z: 150, y: 300, s: 0.55, texto: 'BORA?', cor: '#4b5320'}], atores: [liso(-180, {acao: [[0, 'acena']], rosto: [[0, 'feliz']]}), duo(160, {acao: [[0, 'acena']], rosto: [[0, 'feliz']]})]},
    // fala 11a - perderam aquela partida em dois minutos: dois caidos
    {seg: 1.89, lugar: 'campo', clima: 'tarde', cam: cam(1.89, 820, -12, -248, 5), atores: [liso(-180, {acao: [[0, 'caido']], rosto: [[0, 'feliz']]}), duo(150, {acao: [[0, 'caido']], rosto: [[0, 'feliz']]})]},
    // fala 11b - rindo, igual a 2020
    {seg: 1.89, lugar: 'campo', clima: 'tarde', cam: cam(1.89, 700, 10, -255, 4), atores: [liso(-170, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), duo(140, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]})]},
    // fala 11c - so que com a barba maior: comemoram a derrota juntos
    {seg: 1.90, lugar: 'campo', clima: 'tarde', cam: cam(1.90, 780, 0, -250, 5), atores: [liso(-180, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), duo(160, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]})]},
    // fala 12a - lobby cheio de novo: gente em festa atras, dois no centro
    {seg: 2.04, lugar: 'vila', clima: 'tarde', cam: cam(2.04, 920, -8, -242, 6), atores: [gente(4, -420, -160), gente(12, -260, -200), gente(7, 300, -190), gente(10, 450, -150), liso(-150, {acao: [[0, 'acena']], rosto: [[0, 'feliz']]}), duo(150, {acao: [[0, 'acena']], rosto: [[0, 'feliz']]})]},
    // fala 12b - volta ao quadro 1 sem o cinza: dois coloridos acenando
    {seg: 2.04, lugar: 'vila', clima: 'tarde', cam: cam(2.04, 820, 6, -245, 6), objetos: [{tipo: 'placa', x: 0, z: 150, y: 300, s: 0.55, texto: 'BORA?', cor: '#4b5320'}], atores: [liso(-170, {acao: [[0, 'acena']], rosto: [[0, 'feliz']]}), duo(150, {acao: [[0, 'acena']], rosto: [[0, 'feliz']]})]},
    // fala 13a - manda para o duo que sumiu: placa verde, dois acenando
    {seg: 2.25, lugar: 'vila', clima: 'tarde', cam: cam(2.25, 840, -6, -245, 6), objetos: [{tipo: 'placa', x: 0, z: 150, y: 300, s: 0.55, texto: 'MANDA PRO DUO', cor: '#4b5320'}], atores: [gente(4, -400, -170), gente(7, 420, -170), liso(-160, {acao: [[0, 'acena']], rosto: [[0, 'feliz']]}), duo(160, {acao: [[0, 'acena']], rosto: [[0, 'feliz']]})]},
    // fala 13b - fim e imagem: lobby cheio, dois acenando, corta no meio do aceno
    {seg: 2.27, lugar: 'vila', clima: 'tarde', cam: cam(2.27, 880, 6, -243, 6), atores: [gente(12, -380, -180), gente(10, 400, -180), liso(-160, {acao: [[0, 'acena']], rosto: [[0, 'feliz']]}), duo(160, {acao: [[0, 'acena']], rosto: [[0, 'feliz']]})]},
  ],
  legendas: TEMPOS_FALAS.map((f) => [f.inicio, f.fim, f.texto] as [number, number, string]),
};
export const DUR_FF31DEZ19H = duracao3(filme19h);
export const FF31Dez19hDuo: React.FC = () => <Filme3D m={filme19h} />;
