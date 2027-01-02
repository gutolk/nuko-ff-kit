/**
 * FF02Jan12hParaquedas - Nuko Free Fire 3D, 02/01/2027 as 12h. Roteiro: ff-paraquedas-errado.json
 * (13 falas, so o Liso narrando). vivência, sem pessoa real (não é caso documentado).
 * Quadro 1 = capa: CAÍ NO MEIO / DELES. Tempos estimados por palavras/3,0;
 * audio final ajusta cada fala ao tempo da cena (atempo por fala).
 * So as 6 trilhas ff-*; nenhuma musica comercial no arquivo.
 */
import React from 'react';
import {ELENCO, TURMA} from '../nuko-ff/cria';
import type {Ator3, Cena3, Filme3F} from './contrato';
import {duracao3, Filme3D} from './Filme3D';
export const ATEMPO_NARRACAO = 1.0;
export const TEMPOS_FALAS = [
  {n: 1, inicio: 0.00, fim: 3.00, vozRealS: 3.00, texto: "Eu caí de paraquedas no meio do squad inimigo."},
  {n: 2, inicio: 3.15, fim: 7.82, vozRealS: 4.67, texto: "Era pra pousar com meu squad, numa casa vazia, bem longe de qualquer tiro."},
  {n: 3, inicio: 7.97, fim: 13.63, vozRealS: 5.67, texto: "Mas eu apertei o botão errado, abri o mapa atrasado e fui descendo para o lugar proibido."},
  {n: 4, inicio: 13.78, fim: 19.45, vozRealS: 5.67, texto: "Lá de cima eu vi quatro bonecos armados me esperando, todos olhando para o céu, igual torcida."},
  {n: 5, inicio: 19.60, fim: 24.93, vozRealS: 5.33, texto: "Meu squad gritava no fone: volta, Liso, volta! Mas paraquedas não tem marcha ré, meu amigo."},
  {n: 6, inicio: 25.08, fim: 31.08, vozRealS: 6.00, texto: "Eu pousei bem no meio deles, sem arma, sem gelo, só com a coragem e um capacete velho."},
  {n: 7, inicio: 31.23, fim: 36.90, vozRealS: 5.67, texto: "Ninguém atirou no primeiro segundo. Acho que eles ficaram com pena, ou com medo da minha loucura."},
  {n: 8, inicio: 37.05, fim: 43.05, vozRealS: 6.00, texto: "Aí eu fiz a única coisa que dava: saí correndo em zigue-zague, pulando igual pipoca na panela quente."},
  {n: 9, inicio: 43.20, fim: 48.87, vozRealS: 5.67, texto: "Os tiros passavam do meu lado, acertavam a parede, o chão, tudo, menos o meu boneco desesperado."},
  {n: 10, inicio: 49.02, fim: 54.68, vozRealS: 5.67, texto: "Entrei numa casa, peguei a primeira arma do chão e virei de costas com o coração disparado."},
  {n: 11, inicio: 54.83, fim: 59.83, vozRealS: 5.00, texto: "Quando o primeiro entrou pela porta, eu já estava esperando atrás dela, tremendo, mas esperando."},
  {n: 12, inicio: 59.98, fim: 64.65, vozRealS: 4.67, texto: "Derrubei um, depois outro, e meu squad chegou correndo para terminar o serviço comigo."},
  {n: 13, inicio: 64.80, fim: 70.80, vozRealS: 6.00, texto: "Ganhei a fama de maluco do squad. Até hoje, quando eu pulo, todo mundo já sai correndo junto."},
] as const;
export const TRILHAS = [
  {de: 0.00, ate: 13.63, trilha: 'ff-x1-batalha', volume: '-20 dB sob a voz', nota: 'falas 1-3'},
  {de: 13.78, ate: 31.08, trilha: 'ff-highlight', volume: '-20 dB sob a voz', nota: 'falas 4-6'},
  {de: 31.23, ate: 48.87, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: 'falas 7-9'},
  {de: 49.02, ate: 59.83, trilha: 'ff-x1-final', volume: '-20 dB sob a voz', nota: 'falas 10-11'},
  {de: 59.98, ate: 70.80, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: 'falas 12-13'},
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
export const filme12h: Filme3F = {
  cenas: [
    // fala 1
    {seg: 1.05, lugar: 'campo', clima: 'tarde', cam: cam(1.05, 860, -8, -250, 5), titulo: {ate: 1.05, linhas: [['CAÍ NO MEIO'], ['DELES', '#ffd23a']]}, objetos: [placa('CAÍ NO MEIO DELES', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(4, -340, {z: -80, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]}), boneco(0, {acao: [[0, 'parado']], rosto: [[0, 'susto']]}), turma(7, 300, {z: -80, acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(11, 430, {z: -120, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 1
    {seg: 1.05, lugar: 'campo', clima: 'tarde', cam: cam(1.05, 720, 8, -250, 5), titulo: {ate: 1.05, linhas: [['CAÍ NO MEIO'], ['DELES', '#ffd23a']]}, objetos: [placa('SQUAD INIMIGO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(4, -340, {z: -80, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]}), boneco(0, {acao: [[0, 'aponta']], rosto: [[0, 'susto']]}), turma(7, 300, {z: -80, acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(11, 430, {z: -120, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})], tiros: [{s: 0.6, de: 't4', em: 'b', erra: true}]},
    // fala 1
    {seg: 1.05, lugar: 'vila', clima: 'tarde', cam: cam(1.05, 600, -4, -250, 5), objetos: [placa('PARAQUEDAS ERRADO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'cabeca']], rosto: [[0, 'feliz']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 2
    {seg: 1.61, lugar: 'campo', clima: 'tarde', cam: cam(1.61, 860, -8, -250, 5), objetos: [placa('ERA COM MEU SQUAD', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'segura']], rosto: [[0, 'bravo']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 2
    {seg: 1.61, lugar: 'campo', clima: 'tarde', cam: cam(1.61, 720, 8, -250, 5), objetos: [placa('CASA VAZIA', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'comemora']], rosto: [[0, 'triste']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 2
    {seg: 1.60, lugar: 'campo', clima: 'tarde', cam: cam(1.60, 600, -4, -250, 5), objetos: [placa('LONGE DO TIRO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(4, -340, {z: -80, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]}), boneco(0, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), turma(7, 300, {z: -80, acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(11, 430, {z: -120, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 3
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 860, -8, -250, 5), objetos: [placa('BOTÃO ERRADO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(4, -340, {z: -80, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]}), boneco(0, {acao: [[0, 'estende']], rosto: [[0, 'susto']]}), turma(7, 300, {z: -80, acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(11, 430, {z: -120, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 3
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 720, 8, -250, 5), objetos: [placa('MAPA ATRASADO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(4, -340, {z: -80, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]}), boneco(0, {acao: [[0, 'ri']], rosto: [[0, 'susto']]}), turma(7, 300, {z: -80, acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(11, 430, {z: -120, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})], tiros: [{s: 0.6, de: 't4', em: 'b', erra: true}]},
    // fala 3
    {seg: 1.94, lugar: 'vila', clima: 'tarde', cam: cam(1.94, 600, -4, -250, 5), objetos: [placa('LUGAR PROIBIDO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'mira']], rosto: [[0, 'feliz']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 4
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 860, -8, -250, 5), objetos: [placa('QUATRO ARMADOS', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'anda']], rosto: [[0, 'bravo']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 4
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 720, 8, -250, 5), objetos: [placa('OLHANDO PRO CÉU', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(4, -340, {z: -80, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]}), boneco(0, {acao: [[0, 'parado']], rosto: [[0, 'susto']]}), turma(7, 300, {z: -80, acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(11, 430, {z: -120, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})], tiros: [{s: 0.6, de: 't4', em: 'b', erra: true}]},
    // fala 4
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 600, -4, -250, 5), objetos: [placa('ESPERANDO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'aponta']], rosto: [[0, 'convencido']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 5
    {seg: 1.83, lugar: 'campo', clima: 'tarde', cam: cam(1.83, 860, -8, -250, 5), objetos: [placa('VOLTA, LISO!', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(4, -340, {z: -80, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]}), boneco(0, {acao: [[0, 'cabeca']], rosto: [[0, 'susto']]}), turma(7, 300, {z: -80, acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(11, 430, {z: -120, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 5
    {seg: 1.83, lugar: 'campo', clima: 'tarde', cam: cam(1.83, 720, 8, -250, 5), objetos: [placa('SEM MARCHA RÉ', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(4, -340, {z: -80, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]}), boneco(0, {acao: [[0, 'segura']], rosto: [[0, 'susto']]}), turma(7, 300, {z: -80, acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(11, 430, {z: -120, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})], tiros: [{s: 0.6, de: 't4', em: 'b', erra: true}]},
    // fala 5
    {seg: 1.82, lugar: 'campo', clima: 'tarde', cam: cam(1.82, 600, -4, -250, 5), objetos: [placa('DESCENDO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 6
    {seg: 2.05, lugar: 'campo', clima: 'tarde', cam: cam(2.05, 860, -8, -250, 5), objetos: [placa('SEM ARMA', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'agacha']], rosto: [[0, 'bravo']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 6
    {seg: 2.05, lugar: 'campo', clima: 'tarde', cam: cam(2.05, 720, 8, -250, 5), objetos: [placa('SEM GELO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})], tiros: [{s: 0.6, de: 'r', em: 'b', erra: true}]},
    // fala 6
    {seg: 2.05, lugar: 'campo', clima: 'tarde', cam: cam(2.05, 600, -4, -250, 5), objetos: [placa('CAPACETE VELHO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'ri']], rosto: [[0, 'convencido']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 7
    {seg: 1.94, lugar: 'vila', clima: 'tarde', cam: cam(1.94, 860, -8, -250, 5), objetos: [placa('NINGUÉM ATIROU', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'mira']], rosto: [[0, 'susto']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 7
    {seg: 1.94, lugar: 'vila', clima: 'tarde', cam: cam(1.94, 720, 8, -250, 5), objetos: [placa('PENA?', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'anda']], rosto: [[0, 'normal']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 7
    {seg: 1.94, lugar: 'vila', clima: 'tarde', cam: cam(1.94, 600, -4, -250, 5), objetos: [placa('MEDO DA LOUCURA?', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'parado']], rosto: [[0, 'feliz']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 8
    {seg: 2.05, lugar: 'vila', clima: 'tarde', cam: cam(2.05, 860, -8, -250, 5), objetos: [placa('ZIGUE-ZAGUE', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})]},
    // fala 8
    {seg: 2.05, lugar: 'vila', clima: 'tarde', cam: cam(2.05, 720, 8, -250, 5), objetos: [placa('PULANDO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})], tiros: [{s: 0.6, de: 'r', em: 'b', erra: true}]},
    // fala 8
    {seg: 2.05, lugar: 'campo', clima: 'tarde', cam: cam(2.05, 600, -4, -250, 5), objetos: [placa('PIPOCA QUENTE', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'segura']], rosto: [[0, 'convencido']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 9
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 860, -8, -250, 5), objetos: [placa('TIRO NA PAREDE', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'comemora']], rosto: [[0, 'susto']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 9
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 720, 8, -250, 5), objetos: [placa('TIRO NO CHÃO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'agacha']], rosto: [[0, 'normal']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 9
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 600, -4, -250, 5), objetos: [placa('MENOS EM MIM', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'estende']], rosto: [[0, 'feliz']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 10
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 860, -8, -250, 5), objetos: [placa('ENTREI NA CASA', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'ri']], rosto: [[0, 'bravo']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 10
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 720, 8, -250, 5), objetos: [placa('PRIMEIRA ARMA', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'mira']], rosto: [[0, 'triste']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 10
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 600, -4, -250, 5), objetos: [placa('CORAÇÃO DISPARADO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'anda']], rosto: [[0, 'convencido']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 11
    {seg: 1.72, lugar: 'campo', clima: 'tarde', cam: cam(1.72, 860, -8, -250, 5), objetos: [placa('ATRÁS DA PORTA', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'parado']], rosto: [[0, 'susto']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 11
    {seg: 1.72, lugar: 'campo', clima: 'tarde', cam: cam(1.72, 720, 8, -250, 5), objetos: [placa('ESPERANDO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'aponta']], rosto: [[0, 'normal']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 11
    {seg: 1.71, lugar: 'vila', clima: 'tarde', cam: cam(1.71, 600, -4, -250, 5), objetos: [placa('TREMENDO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'cabeca']], rosto: [[0, 'feliz']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 12
    {seg: 1.61, lugar: 'campo', clima: 'tarde', cam: cam(1.61, 860, -8, -250, 5), objetos: [placa('DERRUBEI UM', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'segura']], rosto: [[0, 'bravo']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 12
    {seg: 1.61, lugar: 'campo', clima: 'tarde', cam: cam(1.61, 720, 8, -250, 5), objetos: [placa('DEPOIS OUTRO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'comemora']], rosto: [[0, 'triste']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 12
    {seg: 1.60, lugar: 'campo', clima: 'tarde', cam: cam(1.60, 600, -4, -250, 5), objetos: [placa('SQUAD CHEGOU', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(4, -340, {z: -80, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]}), boneco(0, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), turma(7, 300, {z: -80, acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(11, 430, {z: -120, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 13
    {seg: 2.00, lugar: 'campo', clima: 'tarde', cam: cam(2.00, 860, -8, -250, 5), objetos: [placa('MALUCO DO SQUAD', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(4, -340, {z: -80, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]}), boneco(0, {acao: [[0, 'estende']], rosto: [[0, 'susto']]}), turma(7, 300, {z: -80, acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(11, 430, {z: -120, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 13
    {seg: 2.00, lugar: 'campo', clima: 'tarde', cam: cam(2.00, 720, 8, -250, 5), objetos: [placa('TODO MUNDO CORRE', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'ri']], rosto: [[0, 'normal']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 13
    {seg: 2.00, lugar: 'campo', clima: 'tarde', cam: cam(2.00, 600, -4, -250, 5), objetos: [placa('JUNTO COMIGO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'mira']], rosto: [[0, 'feliz']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
  ],
  legendas: TEMPOS_FALAS.map((f) => [f.inicio, f.fim, f.texto] as [number, number, string]),
};
export const DUR_FF02JAN12HPARAQUEDAS = duracao3(filme12h);
export const FF02Jan12hParaquedas: React.FC = () => <Filme3D m={filme12h} />;
