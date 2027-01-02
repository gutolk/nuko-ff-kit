/**
 * FF02Jan09hVo - Nuko Free Fire 3D, 02/01/2027 as 09h. Roteiro: ff-vo-rezava.json
 * (13 falas, so o Liso narrando). vivência, sem pessoa real (não é caso documentado; a vó é citada na narração do Liso, sem voz separada).
 * Quadro 1 = capa: MINHA VÓ / REZAVA POR ELE. Tempos estimados por palavras/3,0;
 * audio final ajusta cada fala ao tempo da cena (atempo por fala).
 * So as 6 trilhas ff-*; nenhuma musica comercial no arquivo.
 */
import React from 'react';
import {ELENCO, TURMA} from '../nuko-ff/cria';
import type {Ator3, Cena3, Filme3F} from './contrato';
import {duracao3, Filme3D} from './Filme3D';
export const ATEMPO_NARRACAO = 1.0;
export const TEMPOS_FALAS = [
  {n: 1, inicio: 0.00, fim: 3.00, vozRealS: 3.00, texto: "Minha vó rezava pelo meu boneco no Free Fire."},
  {n: 2, inicio: 3.15, fim: 7.15, vozRealS: 4.00, texto: "Ela não entendia nada do jogo, mas entendia quando eu tava perdendo."},
  {n: 3, inicio: 7.30, fim: 13.63, vozRealS: 6.33, texto: "Todo domingo ela sentava do meu lado, com o terço na mão, olhando a tela como quem olha novela."},
  {n: 4, inicio: 13.78, fim: 19.12, vozRealS: 5.33, texto: "Quando meu boneco caía, ela fazia o sinal da cruz e falava: levanta, meu filho, levanta."},
  {n: 5, inicio: 19.27, fim: 24.93, vozRealS: 5.67, texto: "Eu explicava que precisava de alguém pra me levantar. Ela só respondia: então chama, que eu rezo."},
  {n: 6, inicio: 25.08, fim: 30.75, vozRealS: 5.67, texto: "Um dia fiquei sozinho na última safe, sem gelo, sem bala e com o coração na boca."},
  {n: 7, inicio: 30.90, fim: 36.23, vozRealS: 5.33, texto: "Minha vó apertou o terço, fechou os olhos e começou a rezar baixinho do meu lado."},
  {n: 8, inicio: 36.38, fim: 42.05, vozRealS: 5.67, texto: "O rival passou bem na minha frente, olhou para o meu boneco e simplesmente não me viu."},
  {n: 9, inicio: 42.20, fim: 48.20, vozRealS: 6.00, texto: "Ele deu a volta na pedra, procurou atrás do gelo e foi embora, como se eu nem existisse."},
  {n: 10, inicio: 48.35, fim: 54.02, vozRealS: 5.67, texto: "A zona fechou nele, do outro lado, e eu ganhei a partida sem dar um tiro sequer."},
  {n: 11, inicio: 54.17, fim: 59.50, vozRealS: 5.33, texto: "Eu pulei da cadeira gritando. Minha vó só sorriu e falou: viu? Quem reza, não cai."},
  {n: 12, inicio: 59.65, fim: 64.65, vozRealS: 5.00, texto: "Depois disso, toda partida importante eu chamava ela pra sentar do meu lado no sofá."},
  {n: 13, inicio: 64.80, fim: 71.13, vozRealS: 6.33, texto: "Ela já não senta mais ali. Mas até hoje, antes da última safe, eu olho pro lado e espero."},
] as const;
export const TRILHAS = [
  {de: 0.00, ate: 13.63, trilha: 'ff-x1-batalha', volume: '-20 dB sob a voz', nota: 'falas 1-3'},
  {de: 13.78, ate: 30.75, trilha: 'ff-highlight', volume: '-20 dB sob a voz', nota: 'falas 4-6'},
  {de: 30.90, ate: 48.20, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: 'falas 7-9'},
  {de: 48.35, ate: 59.50, trilha: 'ff-x1-final', volume: '-20 dB sob a voz', nota: 'falas 10-11'},
  {de: 59.65, ate: 71.13, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: 'falas 12-13'},
] as const;
type Extra = Partial<Ator3>;
const at = (id: string, skin: Ator3['skin'], x: number, o: Extra = {}): Ator3 => ({id, skin, x: [[0, x]], vida: false, ...o});
const liso = (x: number, o: Extra = {}) => at('l', ELENCO.liso, x, o);
const boneco = (x: number, o: Extra = {}) => at('b', ELENCO.liso, x, o);
const turma = (i: number, x: number, o: Extra = {}) => at(`t${i}`, TURMA[i], x, o);
const cam = (seg: number, d: number, gira: number, y = -240, sobe = 4): Cena3['cam'] =>
  [[0, {d: d + 90, gira: gira - 7, y: y - 8, sobe: sobe + 2}], [Math.min(0.3, seg), {d, gira, y, sobe}], [seg, {d: d - 45, gira: gira + 6, y: y + 5, sobe}]];
const VO = {pele: '#c98a5e', cabelo: '#e8e2d8', corte: 'curto' as const, blusa: '#6b7a4f', manga: '#6b7a4f', calca: '#5a4a6b', sapato: '#4a3a2a'};
const vo = (x: number, o: Extra = {}) => at('v', VO, x, o);
const amigo = (x: number, o: Extra = {}) => at('a', TURMA[5], x, o);
const rival = (x: number, o: Extra = {}) => at('r', TURMA[11], x, {arma: 'neon', ...o});
const placa = (texto: string, x = 0, z = 120, y = 300, s = 0.6) =>
  ({tipo: 'placa', x, z, y, s, texto, cor: '#4b5320'});
export const filme09h: Filme3F = {
  cenas: [
    // fala 1
    {seg: 1.05, lugar: 'vila', clima: 'tarde', cam: cam(1.05, 860, -8, -250, 5), titulo: {ate: 1.05, linhas: [['MINHA VÓ'], ['REZAVA POR ELE', '#ffd23a']]}, objetos: [placa('MINHA VÓ REZAVA', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [vo(-170, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(180, {acao: [[0, 'parado']], rosto: [[0, 'susto']], arma: 'controle'})]},
    // fala 1
    {seg: 1.05, lugar: 'vila', clima: 'tarde', cam: cam(1.05, 720, 8, -250, 5), titulo: {ate: 1.05, linhas: [['MINHA VÓ'], ['REZAVA POR ELE', '#ffd23a']]}, objetos: [placa('TERÇO NA MÃO', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [vo(-170, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(180, {acao: [[0, 'aponta']], rosto: [[0, 'normal']], arma: 'controle'})]},
    // fala 1
    {seg: 1.05, lugar: 'campo', clima: 'tarde', cam: cam(1.05, 600, -4, -250, 5), objetos: [placa('BONECO PROTEGIDO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})]},
    // fala 2
    {seg: 1.38, lugar: 'vila', clima: 'tarde', cam: cam(1.38, 860, -8, -250, 5), objetos: [placa('NÃO ENTENDIA O JOGO', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [vo(-170, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(180, {acao: [[0, 'segura']], rosto: [[0, 'bravo']], arma: 'controle'})]},
    // fala 2
    {seg: 1.38, lugar: 'vila', clima: 'tarde', cam: cam(1.38, 720, 8, -250, 5), objetos: [placa('ENTENDIA A DERROTA', 0, 130, 440, 0.62), {tipo: 'tv', x: 260, z: -120, y: 300, s: 0.9}], atores: [vo(-170, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(180, {acao: [[0, 'comemora']], rosto: [[0, 'triste']], arma: 'controle'})]},
    // fala 2
    {seg: 1.39, lugar: 'campo', clima: 'tarde', cam: cam(1.39, 600, -4, -250, 5), objetos: [placa('DOMINGO NO SOFÁ', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'agacha']], rosto: [[0, 'convencido']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 3
    {seg: 2.16, lugar: 'campo', clima: 'tarde', cam: cam(2.16, 860, -8, -250, 5), objetos: [placa('TERÇO NA MÃO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})]},
    // fala 3
    {seg: 2.16, lugar: 'vila', clima: 'tarde', cam: cam(2.16, 720, 8, -250, 5), objetos: [placa('OLHANDO A TELA', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [vo(-170, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(180, {acao: [[0, 'ri']], rosto: [[0, 'normal']], arma: 'controle'})]},
    // fala 3
    {seg: 2.16, lugar: 'vila', clima: 'tarde', cam: cam(2.16, 600, -4, -250, 5), objetos: [placa('COMO NOVELA', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [vo(-170, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(180, {acao: [[0, 'mira']], rosto: [[0, 'feliz']], arma: 'controle'})]},
    // fala 4
    {seg: 1.83, lugar: 'campo', clima: 'tarde', cam: cam(1.83, 860, -8, -250, 5), objetos: [placa('CAIU!', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'anda']], rosto: [[0, 'bravo']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 4
    {seg: 1.83, lugar: 'campo', clima: 'tarde', cam: cam(1.83, 720, 8, -250, 5), objetos: [placa('LEVANTA, MEU FILHO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})], tiros: [{s: 0.6, de: 'r', em: 'b', erra: true}]},
    // fala 4
    {seg: 1.82, lugar: 'vila', clima: 'tarde', cam: cam(1.82, 600, -4, -250, 5), objetos: [placa('SINAL DA CRUZ', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [vo(-170, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(180, {acao: [[0, 'aponta']], rosto: [[0, 'convencido']], arma: 'controle'})]},
    // fala 5
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 860, -8, -250, 5), objetos: [placa('PRECISA DE ALGUÉM', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})]},
    // fala 5
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 720, 8, -250, 5), objetos: [placa('CHAMA QUE EU REZO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})], tiros: [{s: 0.6, de: 'r', em: 'b', erra: true}]},
    // fala 5
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 600, -4, -250, 5), objetos: [placa('EU REZO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 6
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 860, -8, -250, 5), objetos: [placa('SOZINHO NA SAFE', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})]},
    // fala 6
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 720, 8, -250, 5), objetos: [placa('SEM GELO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'estende']], rosto: [[0, 'triste']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 6
    {seg: 1.94, lugar: 'vila', clima: 'tarde', cam: cam(1.94, 600, -4, -250, 5), objetos: [placa('SEM BALA', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [vo(-170, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(180, {acao: [[0, 'ri']], rosto: [[0, 'convencido']], arma: 'controle'})]},
    // fala 7
    {seg: 1.83, lugar: 'vila', clima: 'tarde', cam: cam(1.83, 860, -8, -250, 5), objetos: [placa('VÓ REZANDO', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [vo(-170, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(180, {acao: [[0, 'mira']], rosto: [[0, 'susto']], arma: 'controle'})]},
    // fala 7
    {seg: 1.83, lugar: 'vila', clima: 'tarde', cam: cam(1.83, 720, 8, -250, 5), objetos: [placa('OLHOS FECHADOS', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [vo(-170, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(180, {acao: [[0, 'anda']], rosto: [[0, 'normal']], arma: 'controle'})]},
    // fala 7
    {seg: 1.82, lugar: 'campo', clima: 'tarde', cam: cam(1.82, 600, -4, -250, 5), objetos: [placa('TERÇO APERTADO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'parado']], rosto: [[0, 'feliz']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 8
    {seg: 1.94, lugar: 'vila', clima: 'tarde', cam: cam(1.94, 860, -8, -250, 5), objetos: [placa('RIVAL PASSOU', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [liso(0, {acao: [[0, 'aponta']], rosto: [[0, 'bravo']]})]},
    // fala 8
    {seg: 1.94, lugar: 'vila', clima: 'tarde', cam: cam(1.94, 720, 8, -250, 5), objetos: [placa('NÃO ME VIU', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [liso(0, {acao: [[0, 'cabeca']], rosto: [[0, 'triste']]})]},
    // fala 8
    {seg: 1.94, lugar: 'vila', clima: 'tarde', cam: cam(1.94, 600, -4, -250, 5), objetos: [placa('COMO SE EU NÃO EXISTISSE', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [liso(0, {acao: [[0, 'segura']], rosto: [[0, 'convencido']]})]},
    // fala 9
    {seg: 2.05, lugar: 'campo', clima: 'tarde', cam: cam(2.05, 860, -8, -250, 5), objetos: [placa('VOLTA NA PEDRA', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'comemora']], rosto: [[0, 'susto']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 9
    {seg: 2.05, lugar: 'vila', clima: 'tarde', cam: cam(2.05, 720, 8, -250, 5), objetos: [placa('PROCUROU NO GELO', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [liso(0, {acao: [[0, 'agacha']], rosto: [[0, 'normal']]})]},
    // fala 9
    {seg: 2.05, lugar: 'vila', clima: 'tarde', cam: cam(2.05, 600, -4, -250, 5), objetos: [placa('FOI EMBORA', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [liso(0, {acao: [[0, 'estende']], rosto: [[0, 'feliz']]})]},
    // fala 10
    {seg: 1.94, lugar: 'vila', clima: 'tarde', cam: cam(1.94, 860, -8, -250, 5), objetos: [placa('ZONA FECHOU NELE', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [liso(0, {acao: [[0, 'ri']], rosto: [[0, 'bravo']]})]},
    // fala 10
    {seg: 1.94, lugar: 'vila', clima: 'tarde', cam: cam(1.94, 720, 8, -250, 5), objetos: [placa('GANHEI', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [liso(0, {acao: [[0, 'mira']], rosto: [[0, 'triste']]})]},
    // fala 10
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 600, -4, -250, 5), objetos: [placa('SEM UM TIRO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'anda']], rosto: [[0, 'convencido']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 11
    {seg: 1.83, lugar: 'vila', clima: 'tarde', cam: cam(1.83, 860, -8, -250, 5), objetos: [placa('PULEI DA CADEIRA', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [vo(-170, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(180, {acao: [[0, 'parado']], rosto: [[0, 'susto']], arma: 'controle'})]},
    // fala 11
    {seg: 1.83, lugar: 'vila', clima: 'tarde', cam: cam(1.83, 720, 8, -250, 5), objetos: [placa('QUEM REZA NÃO CAI', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [vo(-170, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(180, {acao: [[0, 'aponta']], rosto: [[0, 'normal']], arma: 'controle'})]},
    // fala 11
    {seg: 1.82, lugar: 'vila', clima: 'tarde', cam: cam(1.82, 600, -4, -250, 5), objetos: [placa('VÓ SORRIU', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [vo(-170, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(180, {acao: [[0, 'cabeca']], rosto: [[0, 'feliz']], arma: 'controle'})]},
    // fala 12
    {seg: 1.72, lugar: 'vila', clima: 'tarde', cam: cam(1.72, 860, -8, -250, 5), objetos: [placa('CHAMAVA ELA', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [vo(-170, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(180, {acao: [[0, 'segura']], rosto: [[0, 'bravo']], arma: 'controle'})]},
    // fala 12
    {seg: 1.72, lugar: 'vila', clima: 'tarde', cam: cam(1.72, 720, 8, -250, 5), objetos: [placa('SOFÁ DO LADO', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [vo(-170, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(180, {acao: [[0, 'comemora']], rosto: [[0, 'triste']], arma: 'controle'})]},
    // fala 12
    {seg: 1.71, lugar: 'vila', clima: 'tarde', cam: cam(1.71, 600, -4, -250, 5), objetos: [placa('PARTIDA IMPORTANTE', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [liso(0, {acao: [[0, 'agacha']], rosto: [[0, 'convencido']]})]},
    // fala 13
    {seg: 2.11, lugar: 'vila', clima: 'tarde', cam: cam(2.11, 860, -8, -250, 5), objetos: [placa('OLHO PRO LADO', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [liso(0, {acao: [[0, 'estende']], rosto: [[0, 'susto']]})]},
    // fala 13
    {seg: 2.11, lugar: 'vila', clima: 'tarde', cam: cam(2.11, 720, 8, -250, 5), objetos: [placa('CADEIRA VAZIA', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [liso(0, {acao: [[0, 'ri']], rosto: [[0, 'normal']]})]},
    // fala 13
    {seg: 2.11, lugar: 'vila', clima: 'tarde', cam: cam(2.11, 600, -4, -250, 5), objetos: [placa('ESPERO', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [liso(0, {acao: [[0, 'mira']], rosto: [[0, 'feliz']]})]},
  ],
  legendas: TEMPOS_FALAS.map((f) => [f.inicio, f.fim, f.texto] as [number, number, string]),
};
export const DUR_FF02JAN09HVO = duracao3(filme09h);
export const FF02Jan09hVo: React.FC = () => <Filme3D m={filme09h} />;
