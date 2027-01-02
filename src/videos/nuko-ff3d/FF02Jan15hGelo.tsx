/**
 * FF02Jan15hGelo - Nuko Free Fire 3D, 02/01/2027 as 15h. Roteiro: ff-preso-no-gelo.json
 * (13 falas, so o Liso narrando). vivência, sem pessoa real (não é caso documentado).
 * Quadro 1 = capa: PRESO DENTRO / DO GELO. Tempos estimados por palavras/3,0;
 * audio final ajusta cada fala ao tempo da cena (atempo por fala).
 * So as 6 trilhas ff-*; nenhuma musica comercial no arquivo.
 */
import React from 'react';
import {ELENCO, TURMA} from '../nuko-ff/cria';
import type {Ator3, Cena3, Filme3F} from './contrato';
import {duracao3, Filme3D} from './Filme3D';
export const ATEMPO_NARRACAO = 1.0;
export const TEMPOS_FALAS = [
  {n: 1, inicio: 0.00, fim: 3.00, vozRealS: 3.00, texto: "Eu fiquei preso dentro do gelo do meu amigo."},
  {n: 2, inicio: 3.15, fim: 9.48, vozRealS: 6.33, texto: "Ele jogou o gelo para me salvar do tiro, e o gelo subiu bem em volta do meu boneco."},
  {n: 3, inicio: 9.63, fim: 14.63, vozRealS: 5.00, texto: "Por fora, parecia proteção perfeita. Por dentro, eu estava numa geladeira sem porta, sem saída."},
  {n: 4, inicio: 14.78, fim: 20.12, vozRealS: 5.33, texto: "Eu pulava, agachava, batia na parede de gelo, e meu boneco só escorregava igual sabonete molhado."},
  {n: 5, inicio: 20.27, fim: 25.93, vozRealS: 5.67, texto: "Meu amigo ria no fone, falando: fica aí, que aí dentro ninguém te acerta, confia no pai."},
  {n: 6, inicio: 26.08, fim: 32.08, vozRealS: 6.00, texto: "O problema é que a zona começou a fechar, e o gelo não andava comigo para lugar nenhum."},
  {n: 7, inicio: 32.23, fim: 38.90, vozRealS: 6.67, texto: "O rival chegou, deu uma volta no meu gelo, e ficou esperando do lado de fora, de arma na mão."},
  {n: 8, inicio: 39.05, fim: 44.72, vozRealS: 5.67, texto: "Ele até fez dancinha, apontou para mim e sentou, como quem espera o ônibus passar na esquina."},
  {n: 9, inicio: 44.87, fim: 50.20, vozRealS: 5.33, texto: "Meu squad inteiro veio correndo, mas o gelo era meu amigo que tinha jogado, ninguém quebrava."},
  {n: 10, inicio: 50.35, fim: 56.02, vozRealS: 5.67, texto: "Aí o gelo finalmente rachou, bem na hora em que a zona encostou nas minhas costas geladas."},
  {n: 11, inicio: 56.17, fim: 62.17, vozRealS: 6.00, texto: "Eu saí correndo, sem olhar para trás, e o rival ficou tão surpreso que errou todos os tiros."},
  {n: 12, inicio: 62.32, fim: 67.65, vozRealS: 5.33, texto: "Meu amigo derrubou ele pelas costas, e a gente ganhou a partida rindo igual duas crianças."},
  {n: 13, inicio: 67.80, fim: 73.80, vozRealS: 6.00, texto: "Até hoje ele fala que me salvou. Eu falo que ele me congelou. E os dois estamos certos."},
] as const;
export const TRILHAS = [
  {de: 0.00, ate: 14.63, trilha: 'ff-x1-batalha', volume: '-20 dB sob a voz', nota: 'falas 1-3'},
  {de: 14.78, ate: 32.08, trilha: 'ff-highlight', volume: '-20 dB sob a voz', nota: 'falas 4-6'},
  {de: 32.23, ate: 50.20, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: 'falas 7-9'},
  {de: 50.35, ate: 62.17, trilha: 'ff-x1-final', volume: '-20 dB sob a voz', nota: 'falas 10-11'},
  {de: 62.32, ate: 73.80, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: 'falas 12-13'},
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
export const filme15h: Filme3F = {
  cenas: [
    // fala 1
    {seg: 1.05, lugar: 'campo', clima: 'tarde', cam: cam(1.05, 860, -8, -250, 5), titulo: {ate: 1.05, linhas: [['PRESO DENTRO'], ['DO GELO', '#ffd23a']]}, objetos: [placa('PRESO NO GELO', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [amigo(-260, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), boneco(80, {acao: [[0, 'parado']], rosto: [[0, 'susto']]})]},
    // fala 1
    {seg: 1.05, lugar: 'campo', clima: 'tarde', cam: cam(1.05, 720, 8, -250, 5), titulo: {ate: 1.05, linhas: [['PRESO DENTRO'], ['DO GELO', '#ffd23a']]}, objetos: [placa('GELO DO AMIGO', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [amigo(-260, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), boneco(80, {acao: [[0, 'aponta']], rosto: [[0, 'normal']]})]},
    // fala 1
    {seg: 1.05, lugar: 'campo', clima: 'tarde', cam: cam(1.05, 600, -4, -250, 5), objetos: [placa('SEM SAÍDA', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})]},
    // fala 2
    {seg: 2.16, lugar: 'campo', clima: 'tarde', cam: cam(2.16, 860, -8, -250, 5), objetos: [placa('PRA ME SALVAR', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [boneco(-60, {acao: [[0, 'segura']], rosto: [[0, 'bravo']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 2
    {seg: 2.16, lugar: 'campo', clima: 'tarde', cam: cam(2.16, 720, 8, -250, 5), objetos: [placa('GELO SUBIU', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [boneco(-60, {acao: [[0, 'comemora']], rosto: [[0, 'triste']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 2
    {seg: 2.16, lugar: 'campo', clima: 'tarde', cam: cam(2.16, 600, -4, -250, 5), objetos: [placa('EM VOLTA DE MIM', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [boneco(-60, {acao: [[0, 'agacha']], rosto: [[0, 'convencido']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 3
    {seg: 1.72, lugar: 'campo', clima: 'tarde', cam: cam(1.72, 860, -8, -250, 5), objetos: [placa('PROTEÇÃO PERFEITA', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [boneco(-60, {acao: [[0, 'estende']], rosto: [[0, 'susto']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 3
    {seg: 1.72, lugar: 'campo', clima: 'tarde', cam: cam(1.72, 720, 8, -250, 5), objetos: [placa('GELADEIRA SEM PORTA', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [boneco(-60, {acao: [[0, 'ri']], rosto: [[0, 'normal']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 3
    {seg: 1.71, lugar: 'vila', clima: 'tarde', cam: cam(1.71, 600, -4, -250, 5), objetos: [placa('SEM SAÍDA', 0, 130, 440, 0.62), {tipo: 'sofa', x: 0, z: -60, s: 1.1, cor: '#7a4a6b'}], atores: [amigo(-260, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), boneco(80, {acao: [[0, 'mira']], rosto: [[0, 'feliz']]})]},
    // fala 4
    {seg: 1.83, lugar: 'campo', clima: 'tarde', cam: cam(1.83, 860, -8, -250, 5), objetos: [placa('PULAVA', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [amigo(-260, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), boneco(80, {acao: [[0, 'anda']], rosto: [[0, 'bravo']]})]},
    // fala 4
    {seg: 1.83, lugar: 'campo', clima: 'tarde', cam: cam(1.83, 720, 8, -250, 5), objetos: [placa('AGACHAVA', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})], tiros: [{s: 0.6, de: 'r', em: 'b', erra: true}]},
    // fala 4
    {seg: 1.82, lugar: 'campo', clima: 'tarde', cam: cam(1.82, 600, -4, -250, 5), objetos: [placa('SABONETE MOLHADO', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [boneco(-60, {acao: [[0, 'aponta']], rosto: [[0, 'convencido']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 5
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 860, -8, -250, 5), objetos: [placa('AMIGO RINDO', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})]},
    // fala 5
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 720, 8, -250, 5), objetos: [placa('NINGUÉM TE ACERTA', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})], tiros: [{s: 0.6, de: 'r', em: 'b', erra: true}]},
    // fala 5
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 600, -4, -250, 5), objetos: [placa('CONFIA NO PAI', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})]},
    // fala 6
    {seg: 2.05, lugar: 'campo', clima: 'tarde', cam: cam(2.05, 860, -8, -250, 5), objetos: [placa('ZONA FECHANDO', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})]},
    // fala 6
    {seg: 2.05, lugar: 'campo', clima: 'tarde', cam: cam(2.05, 720, 8, -250, 5), objetos: [placa('GELO NÃO ANDA', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})], tiros: [{s: 0.6, de: 'r', em: 'b', erra: true}]},
    // fala 6
    {seg: 2.05, lugar: 'campo', clima: 'tarde', cam: cam(2.05, 600, -4, -250, 5), objetos: [placa('PRESO', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'ri']], rosto: [[0, 'convencido']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 7
    {seg: 2.27, lugar: 'campo', clima: 'tarde', cam: cam(2.27, 860, -8, -250, 5), objetos: [placa('RIVAL CHEGOU', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'mira']], rosto: [[0, 'susto']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 7
    {seg: 2.27, lugar: 'campo', clima: 'tarde', cam: cam(2.27, 720, 8, -250, 5), objetos: [placa('VOLTA NO GELO', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [boneco(-60, {acao: [[0, 'anda']], rosto: [[0, 'normal']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 7
    {seg: 2.28, lugar: 'campo', clima: 'tarde', cam: cam(2.28, 600, -4, -250, 5), objetos: [placa('ESPERANDO FORA', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [boneco(-60, {acao: [[0, 'parado']], rosto: [[0, 'feliz']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 8
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 860, -8, -250, 5), objetos: [placa('DANCINHA', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'aponta']], rosto: [[0, 'bravo']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 8
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 720, 8, -250, 5), objetos: [placa('APONTANDO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})], tiros: [{s: 0.6, de: 'r', em: 'b', erra: true}]},
    // fala 8
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 600, -4, -250, 5), objetos: [placa('ESPERANDO O ÔNIBUS', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [amigo(-260, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), boneco(80, {acao: [[0, 'segura']], rosto: [[0, 'convencido']]})]},
    // fala 9
    {seg: 1.83, lugar: 'campo', clima: 'tarde', cam: cam(1.83, 860, -8, -250, 5), objetos: [placa('SQUAD CORRENDO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'comemora']], rosto: [[0, 'susto']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 9
    {seg: 1.83, lugar: 'campo', clima: 'tarde', cam: cam(1.83, 720, 8, -250, 5), objetos: [placa('GELO DO AMIGO', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [amigo(-260, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), boneco(80, {acao: [[0, 'agacha']], rosto: [[0, 'normal']]})]},
    // fala 9
    {seg: 1.82, lugar: 'campo', clima: 'tarde', cam: cam(1.82, 600, -4, -250, 5), objetos: [placa('NINGUÉM QUEBRAVA', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [amigo(-260, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), boneco(80, {acao: [[0, 'estende']], rosto: [[0, 'feliz']]})]},
    // fala 10
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 860, -8, -250, 5), objetos: [placa('GELO RACHOU', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [amigo(-260, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), boneco(80, {acao: [[0, 'ri']], rosto: [[0, 'bravo']]})]},
    // fala 10
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 720, 8, -250, 5), objetos: [placa('ZONA NAS COSTAS', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [amigo(-260, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), boneco(80, {acao: [[0, 'mira']], rosto: [[0, 'triste']]})]},
    // fala 10
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 600, -4, -250, 5), objetos: [placa('AGORA!', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [amigo(-260, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), boneco(80, {acao: [[0, 'anda']], rosto: [[0, 'convencido']]})]},
    // fala 11
    {seg: 2.05, lugar: 'campo', clima: 'tarde', cam: cam(2.05, 860, -8, -250, 5), objetos: [placa('SAÍ CORRENDO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'parado']], rosto: [[0, 'susto']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 11
    {seg: 2.05, lugar: 'campo', clima: 'tarde', cam: cam(2.05, 720, 8, -250, 5), objetos: [placa('ERROU TODOS', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'aponta']], rosto: [[0, 'normal']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 11
    {seg: 2.05, lugar: 'campo', clima: 'tarde', cam: cam(2.05, 600, -4, -250, 5), objetos: [placa('SURPRESO', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [boneco(-60, {acao: [[0, 'cabeca']], rosto: [[0, 'feliz']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 12
    {seg: 1.83, lugar: 'campo', clima: 'tarde', cam: cam(1.83, 860, -8, -250, 5), objetos: [placa('PELAS COSTAS', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [boneco(-60, {acao: [[0, 'segura']], rosto: [[0, 'bravo']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 12
    {seg: 1.83, lugar: 'campo', clima: 'tarde', cam: cam(1.83, 720, 8, -250, 5), objetos: [placa('GANHAMOS', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-60, {acao: [[0, 'comemora']], rosto: [[0, 'triste']], arma: 'ouro'}), turma(4, 300, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 12
    {seg: 1.82, lugar: 'campo', clima: 'tarde', cam: cam(1.82, 600, -4, -250, 5), objetos: [placa('RINDO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [amigo(-260, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), boneco(80, {acao: [[0, 'agacha']], rosto: [[0, 'convencido']]})]},
    // fala 13
    {seg: 2.00, lugar: 'campo', clima: 'tarde', cam: cam(2.00, 860, -8, -250, 5), objetos: [placa('ME SALVOU?', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'estende']], rosto: [[0, 'susto']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 13
    {seg: 2.00, lugar: 'campo', clima: 'tarde', cam: cam(2.00, 720, 8, -250, 5), objetos: [placa('ME CONGELOU', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [amigo(-260, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), boneco(80, {acao: [[0, 'ri']], rosto: [[0, 'normal']]})]},
    // fala 13
    {seg: 2.00, lugar: 'campo', clima: 'tarde', cam: cam(2.00, 600, -4, -250, 5), objetos: [placa('OS DOIS CERTOS', 0, 130, 440, 0.62), {tipo: 'cone', x: 80, z: -30, s: 1.9, cor: '#bfe8ff'}, {tipo: 'cone', x: -120, z: -60, s: 1.4, cor: '#dff4ff'}], atores: [amigo(-260, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), boneco(80, {acao: [[0, 'mira']], rosto: [[0, 'feliz']]})]},
  ],
  legendas: TEMPOS_FALAS.map((f) => [f.inicio, f.fim, f.texto] as [number, number, string]),
};
export const DUR_FF02JAN15HGELO = duracao3(filme15h);
export const FF02Jan15hGelo: React.FC = () => <Filme3D m={filme15h} />;
