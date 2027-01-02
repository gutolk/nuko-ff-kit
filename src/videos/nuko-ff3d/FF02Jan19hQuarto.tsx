/**
 * FF02Jan19hQuarto - Nuko Free Fire 3D, 02/01/2027 as 19h. Roteiro: ff-quarto-em-pontos.json
 * (13 falas, so o Liso narrando). fato confirmado: Fluxo W7M campeão do FFWS Global Finals 2026 em Bangkok, 28/11/2026, com 145 pontos (quarto em pontos), 4 Booyahs e título na décima queda pelo formato Champion Rush (110 pontos + vencer uma queda). Fontes: https://www.60fps.online/materia/quarto-em-pontos-na-final-fluxo-w7m-e-bicampeao-mundial-de-free-fire/ e https://www.freefiremania.com.br/noticia/fluxo-bicampeao-mundial-free-fire-ffws-global-finals-2026.html (conferidas em 02/01/2027). Jogadores só pelo time, sem rosto nem vida pessoal.
 * Quadro 1 = capa: QUARTO EM PONTOS / CAMPEÃO DO MUNDO. Tempos estimados por palavras/3,0;
 * audio final ajusta cada fala ao tempo da cena (atempo por fala).
 * So as 6 trilhas ff-*; nenhuma musica comercial no arquivo.
 */
import React from 'react';
import {ELENCO, TURMA} from '../nuko-ff/cria';
import type {Ator3, Cena3, Filme3F} from './contrato';
import {duracao3, Filme3D} from './Filme3D';
export const ATEMPO_NARRACAO = 1.0;
export const TEMPOS_FALAS = [
  {n: 1, inicio: 0.00, fim: 2.67, vozRealS: 2.67, texto: "O quarto em pontos foi campeão do mundo."},
  {n: 2, inicio: 2.82, fim: 7.82, vozRealS: 5.00, texto: "Parece mentira, mas aconteceu na final do Mundial de Free Fire, em Bangkok, na Tailândia."},
  {n: 3, inicio: 7.97, fim: 13.63, vozRealS: 5.67, texto: "O Fluxo W7M terminou a final com cento e quarenta e cinco pontos, atrás de três times."},
  {n: 4, inicio: 13.78, fim: 21.12, vozRealS: 7.33, texto: "A P Esports fez cento e sessenta. A LOUD, cento e quarenta e oito. A Team Flash, cento e quarenta e sete."},
  {n: 5, inicio: 21.27, fim: 26.27, vozRealS: 5.00, texto: "Mesmo assim, quem levantou a taça de campeão do mundo foi o quarto em pontos."},
  {n: 6, inicio: 26.42, fim: 32.08, vozRealS: 5.67, texto: "O segredo estava na regra da final: depois dos cento e dez pontos, precisava vencer uma queda."},
  {n: 7, inicio: 32.23, fim: 37.90, vozRealS: 5.67, texto: "Não bastava somar ponto bonito na tabela. Tinha que ganhar a partida, na hora que mais doía."},
  {n: 8, inicio: 38.05, fim: 43.38, vozRealS: 5.33, texto: "E nisso o Fluxo foi gigante: venceu quatro quedas no dia, mais que qualquer outro time."},
  {n: 9, inicio: 43.53, fim: 48.87, vozRealS: 5.33, texto: "Na oitava queda, venceu de novo e passou da linha dos cento e dez pontos necessários."},
  {n: 10, inicio: 49.02, fim: 54.68, vozRealS: 5.67, texto: "Aí faltava só mais uma vitória. Uma queda. E todo mundo sabia o que estava em jogo."},
  {n: 11, inicio: 54.83, fim: 60.50, vozRealS: 5.67, texto: "Na décima queda, a última da final, o Fluxo venceu de novo e fechou o campeonato ali."},
  {n: 12, inicio: 60.65, fim: 65.65, vozRealS: 5.00, texto: "Quarto em pontos, primeiro na taça: bicampeão do mundo, com quatro Booyahs num dia só."},
  {n: 13, inicio: 65.80, fim: 71.13, vozRealS: 5.33, texto: "Então da próxima vez que te chamarem de quarto, lembra: quarto em pontos também levanta taça."},
] as const;
export const TRILHAS = [
  {de: 0.00, ate: 13.63, trilha: 'ff-x1-batalha', volume: '-20 dB sob a voz', nota: 'falas 1-3'},
  {de: 13.78, ate: 32.08, trilha: 'ff-highlight', volume: '-20 dB sob a voz', nota: 'falas 4-6'},
  {de: 32.23, ate: 48.87, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: 'falas 7-9'},
  {de: 49.02, ate: 60.50, trilha: 'ff-x1-final', volume: '-20 dB sob a voz', nota: 'falas 10-11'},
  {de: 60.65, ate: 71.13, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: 'falas 12-13'},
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
export const filme19h: Filme3F = {
  cenas: [
    // fala 1
    {seg: 0.94, lugar: 'campo', clima: 'tarde', cam: cam(0.94, 860, -8, -250, 5), titulo: {ate: 0.94, linhas: [['QUARTO EM PONTOS'], ['CAMPEÃO DO MUNDO', '#ffd23a']]}, objetos: [placa('QUARTO EM PONTOS', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(0, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'trofeu'}), turma(7, 300, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
    // fala 1
    {seg: 0.94, lugar: 'campo', clima: 'tarde', cam: cam(0.94, 720, 8, -250, 5), titulo: {ate: 0.94, linhas: [['QUARTO EM PONTOS'], ['CAMPEÃO DO MUNDO', '#ffd23a']]}, objetos: [placa('CAMPEÃO DO MUNDO', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(0, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'trofeu'}), turma(7, 300, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
    // fala 1
    {seg: 0.94, lugar: 'vila', clima: 'tarde', cam: cam(0.94, 600, -4, -250, 5), objetos: [placa('PARECE MENTIRA', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'cabeca']], rosto: [[0, 'feliz']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 2
    {seg: 1.72, lugar: 'campo', clima: 'tarde', cam: cam(1.72, 860, -8, -250, 5), objetos: [placa('FINAL DO MUNDIAL', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'segura']], rosto: [[0, 'bravo']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 2
    {seg: 1.72, lugar: 'campo', clima: 'tarde', cam: cam(1.72, 720, 8, -250, 5), objetos: [placa('BANGKOK', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'comemora']], rosto: [[0, 'triste']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 2
    {seg: 1.71, lugar: 'campo', clima: 'tarde', cam: cam(1.71, 600, -4, -250, 5), objetos: [placa('TAILÂNDIA', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'agacha']], rosto: [[0, 'convencido']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 3
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 860, -8, -250, 5), objetos: [placa('FLUXO W7M', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(4, -340, {z: -80, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]}), boneco(0, {acao: [[0, 'estende']], rosto: [[0, 'susto']]}), turma(7, 300, {z: -80, acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(11, 430, {z: -120, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 3
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 720, 8, -250, 5), objetos: [placa('145 PONTOS', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(4, -340, {z: -80, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]}), boneco(0, {acao: [[0, 'ri']], rosto: [[0, 'susto']]}), turma(7, 300, {z: -80, acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(11, 430, {z: -120, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})], tiros: [{s: 0.6, de: 't4', em: 'b', erra: true}]},
    // fala 3
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 600, -4, -250, 5), objetos: [placa('ATRÁS DE TRÊS', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(4, -340, {z: -80, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]}), boneco(0, {acao: [[0, 'mira']], rosto: [[0, 'susto']]}), turma(7, 300, {z: -80, acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(11, 430, {z: -120, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 4
    {seg: 2.49, lugar: 'campo', clima: 'tarde', cam: cam(2.49, 860, -8, -250, 5), objetos: [placa('160 PONTOS', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(0, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'trofeu'}), turma(7, 300, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
    // fala 4
    {seg: 2.49, lugar: 'campo', clima: 'tarde', cam: cam(2.49, 720, 8, -250, 5), objetos: [placa('148 PONTOS', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(0, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'trofeu'}), turma(7, 300, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
    // fala 4
    {seg: 2.50, lugar: 'campo', clima: 'tarde', cam: cam(2.50, 600, -4, -250, 5), objetos: [placa('147 PONTOS', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'aponta']], rosto: [[0, 'convencido']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 5
    {seg: 1.72, lugar: 'campo', clima: 'tarde', cam: cam(1.72, 860, -8, -250, 5), objetos: [placa('QUEM LEVANTOU A TAÇA?', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'cabeca']], rosto: [[0, 'susto']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 5
    {seg: 1.72, lugar: 'campo', clima: 'tarde', cam: cam(1.72, 720, 8, -250, 5), objetos: [placa('QUARTO EM PONTOS', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 5
    {seg: 1.71, lugar: 'campo', clima: 'tarde', cam: cam(1.71, 600, -4, -250, 5), objetos: [placa('CAMPEÃO', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 6
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 860, -8, -250, 5), objetos: [placa('110 PONTOS', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})]},
    // fala 6
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 720, 8, -250, 5), objetos: [placa('VENCER UMA QUEDA', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(0, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'trofeu'}), turma(7, 300, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
    // fala 6
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 600, -4, -250, 5), objetos: [placa('REGRA DA FINAL', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(0, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'trofeu'}), turma(7, 300, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
    // fala 7
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 860, -8, -250, 5), objetos: [placa('NÃO BASTA PONTO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'mira']], rosto: [[0, 'susto']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 7
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 720, 8, -250, 5), objetos: [placa('GANHAR A PARTIDA', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'anda']], rosto: [[0, 'normal']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 7
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 600, -4, -250, 5), objetos: [placa('HORA QUE MAIS DÓI', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'parado']], rosto: [[0, 'feliz']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 8
    {seg: 1.83, lugar: 'campo', clima: 'tarde', cam: cam(1.83, 860, -8, -250, 5), objetos: [placa('QUATRO QUEDAS', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [boneco(-200, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})]},
    // fala 8
    {seg: 1.83, lugar: 'campo', clima: 'tarde', cam: cam(1.83, 720, 8, -250, 5), objetos: [placa('MAIS QUE TODOS', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(4, -340, {z: -80, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]}), boneco(0, {acao: [[0, 'cabeca']], rosto: [[0, 'susto']]}), turma(7, 300, {z: -80, acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(11, 430, {z: -120, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})], tiros: [{s: 0.6, de: 't4', em: 'b', erra: true}]},
    // fala 8
    {seg: 1.82, lugar: 'campo', clima: 'tarde', cam: cam(1.82, 600, -4, -250, 5), objetos: [placa('GIGANTE', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'segura']], rosto: [[0, 'convencido']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 9
    {seg: 1.83, lugar: 'campo', clima: 'tarde', cam: cam(1.83, 860, -8, -250, 5), objetos: [placa('OITAVA QUEDA', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(0, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'trofeu'}), turma(7, 300, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
    // fala 9
    {seg: 1.83, lugar: 'campo', clima: 'tarde', cam: cam(1.83, 720, 8, -250, 5), objetos: [placa('PASSOU DOS 110', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(0, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'trofeu'}), turma(7, 300, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
    // fala 9
    {seg: 1.82, lugar: 'campo', clima: 'tarde', cam: cam(1.82, 600, -4, -250, 5), objetos: [placa('FALTAVA UMA', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(0, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'trofeu'}), turma(7, 300, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
    // fala 10
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 860, -8, -250, 5), objetos: [placa('SÓ MAIS UMA', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(0, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'trofeu'}), turma(7, 300, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
    // fala 10
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 720, 8, -250, 5), objetos: [placa('UMA QUEDA', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(0, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'trofeu'}), turma(7, 300, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
    // fala 10
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 600, -4, -250, 5), objetos: [placa('TODO MUNDO SABIA', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(0, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'trofeu'}), turma(7, 300, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
    // fala 11
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 860, -8, -250, 5), objetos: [placa('DÉCIMA QUEDA', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(0, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'trofeu'}), turma(7, 300, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
    // fala 11
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 720, 8, -250, 5), objetos: [placa('ÚLTIMA DA FINAL', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'aponta']], rosto: [[0, 'normal']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 11
    {seg: 1.94, lugar: 'campo', clima: 'tarde', cam: cam(1.94, 600, -4, -250, 5), objetos: [placa('VENCEU DE NOVO', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(0, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'trofeu'}), turma(7, 300, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
    // fala 12
    {seg: 1.72, lugar: 'vila', clima: 'tarde', cam: cam(1.72, 860, -8, -250, 5), objetos: [placa('QUARTO EM PONTOS', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'segura']], rosto: [[0, 'bravo']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 12
    {seg: 1.72, lugar: 'campo', clima: 'tarde', cam: cam(1.72, 720, 8, -250, 5), objetos: [placa('PRIMEIRO NA TAÇA', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'comemora']], rosto: [[0, 'triste']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 12
    {seg: 1.71, lugar: 'campo', clima: 'tarde', cam: cam(1.71, 600, -4, -250, 5), objetos: [placa('BICAMPEÃO', 0, 130, 440, 0.62), {tipo: 'cone', x: 260, z: -80, s: 1.2, cor: '#8a8f98'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-80, {acao: [[0, 'agacha']], rosto: [[0, 'convencido']]}), turma(7, 200, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(10, 380, {z: -90, rosto: [[0, 'normal']]})]},
    // fala 13
    {seg: 1.78, lugar: 'campo', clima: 'tarde', cam: cam(1.78, 860, -8, -250, 5), objetos: [placa('QUARTO', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(0, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'trofeu'}), turma(7, 300, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
    // fala 13
    {seg: 1.78, lugar: 'campo', clima: 'tarde', cam: cam(1.78, 720, 8, -250, 5), objetos: [placa('LEVANTA TAÇA', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(0, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'trofeu'}), turma(7, 300, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
    // fala 13
    {seg: 1.77, lugar: 'campo', clima: 'tarde', cam: cam(1.77, 600, -4, -250, 5), objetos: [placa('QUARTO EM PONTOS', 0, 130, 440, 0.62), {tipo: 'telao', x: 0, z: -260, y: 380, s: 1.2, texto: 'FFWS', cor: '#4b5320'}], atores: [turma(2, -320, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(0, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']], arma: 'trofeu'}), turma(7, 300, {z: -70, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
  ],
  legendas: TEMPOS_FALAS.map((f) => [f.inicio, f.fim, f.texto] as [number, number, string]),
};
export const DUR_FF02JAN19HQUARTO = duracao3(filme19h);
export const FF02Jan19hQuarto: React.FC = () => <Filme3D m={filme19h} />;
