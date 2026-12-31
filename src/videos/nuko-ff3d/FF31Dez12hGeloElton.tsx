/**
 * FF31Dez12hGeloElton - Nuko Free Fire 3D, 31/12/2026 as 12h.
 * Roteiro: ff-gelo-do-elton.json (13 falas). Fato: meme "gelo do Elton";
 * a LOUD anunciou Elton como influenciador em 2022. Nao inventar data de
 * partida nem dizer que ele foi contratado por causa do meme. Bonecos
 * genericos, sem rosto parecido com jogador real, sem escudo de time
 * (nada de logo LOUD), sem musica comercial e sem bordao com audio real
 * (so legenda). Verde militar #4b5320 nas placas.
 * Quadro 1 = capa: jogador caido levando tiro e, longe, gelo protegendo
 * uma moita (cone verde), titulo QUEM JOGOU / ESSE GELO? ate 2.6 s.
 * Tres erros de gelo antes dos 20 s (falas 3-4, um erro por cena).
 * Viradas: "isso tem nome" (fala 5) e LOUD 2022 / o nome ficou (fala 8),
 * nos tempos estimados abaixo; reajustar com a voz real.
 * Fim e imagem: gelo certo salva + outro gelo sozinho protegendo a moita
 * levando tiro, sem pedido falado na tela.
 */
import React from 'react';
import {ELENCO, TURMA} from '../nuko-ff/cria';
import type {Ator3, Cena3, Filme3F} from './contrato';
import {duracao3, Filme3D} from './Filme3D';

/**
 * TEMPOS ESTIMADOS (a voz real vem depois e os tempos sao reajustados):
 * vozRealS = palavras/2.35 arredondado a 2 casas; inicio da 1a = 0;
 * fim = inicio + vozRealS/1.18; inicio da proxima = fim anterior + 0.15.
 * Duracao total estimada: 84.38 s (acima da faixa 1:05-1:20 nestes tempos
 * estimados; conferir/encurtar quando a voz real entrar).
 * COMO RECALCULAR: troque vozRealS/inicio/fim em TEMPOS_FALAS e ajuste o
 * seg das cenas daquela fala para somar (fim-inicio+0.15); a ultima fala
 * soma (fim-inicio) para a ultima cena fechar no total. Sem cena GAP.
 * As legendas derivam de TEMPOS_FALAS. TRILHAS: o motor 3D nao toca
 * trilha nem voz; quem junta o audio usa TRILHAS abaixo. So as 6 trilhas
 * ff-*; nenhuma musica comercial no arquivo.
 */
export const ATEMPO_NARRACAO = 1.05;
export const TEMPOS_FALAS = [
  {n: 1, inicio: 0.00, fim: 3.41, vozRealS: 3.58, texto: "Todo squad tem um cara que joga o gelo *assim*."},
  {n: 2, inicio: 3.56, fim: 9.67, vozRealS: 6.42, texto: "Você caído, pedindo socorro. E o gelo sobe lá longe, *protegendo uma moita*. A moita, intacta. Você, não."},
  {n: 3, inicio: 9.82, fim: 15.29, vozRealS: 5.74, texto: "Erro um: gelo na frente de quem mirava. Erro dois: gelo atrás, para o inimigo se esconder."},
  {n: 4, inicio: 15.44, fim: 22.30, vozRealS: 7.20, texto: "Erro três, o clássico: o gelo sobe exatamente *onde ninguém está*. E o cara ainda fala: foi sem querer."},
  {n: 5, inicio: 22.45, fim: 27.06, vozRealS: 4.84, texto: "E isso tem nome, faz anos. Todo jogador antigo sabe qual é."},
  {n: 6, inicio: 27.21, fim: 32.09, vozRealS: 5.13, texto: "Veio de um jogador: Elton. Um lance dele virou piada, a piada virou apelido, e ficou."},
  {n: 7, inicio: 32.24, fim: 37.59, vozRealS: 5.61, texto: "Desde então, gelo errado é gelo do Elton. Só falar o nome e todo mundo ri."},
  {n: 8, inicio: 37.74, fim: 43.06, vozRealS: 5.59, texto: "Em 2022, a LOUD anunciou o Elton como *influenciador*. O meme já era velho. O nome, ninguém largou."},
  {n: 9, inicio: 43.21, fim: 47.70, vozRealS: 4.72, texto: "Porque não é falta de mira. É excesso de confiança no botão."},
  {n: 10, inicio: 47.85, fim: 52.87, vozRealS: 5.27, texto: "Você aperta achando que vai *salvar o squad*. O jogo entende outra coisa. E a moita agradece."},
  {n: 11, inicio: 53.02, fim: 58.37, vozRealS: 5.61, texto: "Semana passada subiu um gelo perfeito no meu squad. Lugar certo, hora certa. Salvou todo mundo."},
  {n: 12, inicio: 58.52, fim: 64.13, vozRealS: 5.89, texto: "A gente comemorou dois segundos. Aí olhou para o lado: tinha outro gelo, sozinho, *protegendo o nada*."},
  {n: 13, inicio: 64.28, fim: 68.79, vozRealS: 4.74, texto: "Marca o *Elton do teu squad*. Ele sabe quem ele é. A moita também sabe."},
] as const;
export const TRILHAS = [
  {de: 0.00, ate: 8.36, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "quadro 1, caido e moita protegida"},
  {de: 8.48, ate: 19.78, trilha: 'ff-highlight', volume: '-20 dB sob a voz', nota: "tres erros de gelo"},
  {de: 19.91, ate: 30.31, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: "isso tem nome; Elton"},
  {de: 30.44, ate: 42.61, trilha: 'ff-modo-prime', volume: '-20 dB sob a voz', nota: "gelo do Elton; LOUD 2022"},
  {de: 42.74, ate: 53.74, trilha: 'ff-x1-batalha', volume: '-20 dB sob a voz', nota: "confianca no botao; moita agradece"},
  {de: 53.86, ate: 64.26, trilha: 'ff-x1-final', volume: '-20 dB sob a voz', nota: "gelo perfeito; outro gelo sozinho"},
  {de: 64.39, ate: 68.79, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "fecho na moita"},
] as const;

type Extra = Partial<Ator3>;
const at = (id: string, skin: Ator3['skin'], x: number, o: Extra = {}): Ator3 => ({id, skin, x: [[0, x]], vida: false, ...o});
const liso = (x: number, o: Extra = {}) => at('l', ELENCO.liso, x, o);
const turma = (i: number, x: number, o: Extra = {}) => at(`t${i}`, TURMA[i], x, o);
const cam = (seg: number, d: number, gira: number, y = -240, sobe = 4): Cena3['cam'] =>
  [[0, {d: d + 90, gira: gira - 7, y: y - 8, sobe: sobe + 2}], [Math.min(0.3, seg), {d, gira, y, sobe}], [seg, {d: d - 45, gira: gira + 6, y: y + 5, sobe}]];

// O "Elton do squad": boneco generico de verde militar, sem rosto de jogador real.
const VERDE = {pele: '#c98a5e', cabelo: '#3a3a42', corte: 'curto' as const, blusa: '#4b5320', manga: '#4b5320', calca: '#3c4420', sapato: '#2e3319'};
const elton = (x: number, o: Extra = {}) => at('e', VERDE, x, o);
// Moita: cone verde (o kit nao tem moita), sempre com gelo na frente quando protegida.
const moita = (x: number, z = -60, s = 1.4) => ({tipo: 'cone', x, z, s, cor: '#3f7a2e'});

export const filme12h: Filme3F = {
  cenas: [
    // fala 1a - quadro 1/capa: jogador caido levando tiro; longe, gelo gigante (dois gelos) protegendo a moita
    {seg: 2.46, lugar: 'campo', clima: 'tarde', cam: cam(2.46, 940, -8, -245, 6), titulo: {ate: 2.6, linhas: [['QUEM JOGOU'], ['ESSE GELO?', '#ffd23a']]}, objetos: [moita(340, -70, 1.5)], atores: [liso(-300, {acao: [[0, 'caido']], rosto: [[0, 'susto']]}), elton(-80, {z: 40, acao: [[0.3, 'estende'], [1.4, 'parado']], rosto: [[0, 'normal']]}), turma(11, -520, {z: -120, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})], gelo: [{s: 0.5, x: 220, golpes: [1.6, 2.2]}, {s: 0.5, x: 300, golpes: [1.9]}], tiros: [{s: 1.1, de: 't11', em: 'l', erra: true}], fala: [{s: 0.4, ate: 2.4, de: 'l', texto: 'SOCORRO!'}]},
    // fala 1b - close na moita protegida, gelo levando tiro no lugar dela
    {seg: 1.10, lugar: 'campo', clima: 'tarde', cam: cam(1.10, 560, 14, -260, 3), objetos: [moita(120, -40, 1.6)], atores: [turma(11, -340, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})], gelo: [{s: 0, x: 10, golpes: [0.5, 0.9]}]},
    // fala 2a - voce caido, pedindo socorro
    {seg: 2.10, lugar: 'campo', clima: 'tarde', cam: cam(2.10, 720, -12, -250, 4), atores: [liso(-160, {acao: [[0, 'caido']], rosto: [[0, 'susto']]}), elton(140, {acao: [[0, 'parado']], rosto: [[0, 'normal']]}), turma(11, -480, {z: -110, acao: [[0, 'mira']], arma: 'neon'})], tiros: [{s: 0.8, de: 't11', em: 'l', erra: true}], fala: [{s: 0.2, ate: 2.0, de: 'l', texto: 'ME LEVANTA!'}]},
    // fala 2b - o gelo sobe la longe, protegendo a moita
    {seg: 2.08, lugar: 'campo', clima: 'tarde', cam: cam(2.08, 900, 10, -245, 6), objetos: [moita(360, -80, 1.5)], atores: [liso(-340, {acao: [[0, 'caido']], rosto: [[0, 'susto']]}), elton(-60, {acao: [[0.3, 'estende'], [1.3, 'parado']]})], gelo: [{s: 0.4, x: 250, golpes: [1.4, 1.9]}]},
    // fala 2c - a moita intacta (placa); voce, nao
    {seg: 2.08, lugar: 'campo', clima: 'tarde', cam: cam(2.08, 760, 0, -250, 5), objetos: [moita(260, -60, 1.5), {tipo: 'placa', x: 260, z: 60, y: 300, s: 0.8, texto: 'MOITA INTACTA', cor: '#4b5320'}], atores: [liso(-300, {acao: [[0, 'caido']], rosto: [[0, 'susto']]}), elton(-40, {acao: [[0, 'parado']]})], gelo: [{s: 0, x: 150, golpes: [0.9, 1.6]}]},
    // fala 3a - erro um: gelo sobe na frente do amigo que estava mirando
    {seg: 1.87, lugar: 'vila', clima: 'tarde', cam: cam(1.87, 800, -10, -250, 5), atores: [turma(4, -180, {acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), elton(120, {acao: [[0.3, 'estende'], [1.3, 'parado']]}), turma(11, 420, {z: -100, acao: [[0, 'mira']], arma: 'neon'})], gelo: [{s: 0.4, x: -40, golpes: [1.5]}]},
    // fala 3b - o amigo mira direto no gelo, sem ver o inimigo
    {seg: 1.87, lugar: 'vila', clima: 'tarde', cam: cam(1.87, 620, 8, -258, 3), atores: [turma(4, -220, {acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'susto']]}), elton(220, {acao: [[0, 'parado']], rosto: [[0, 'normal']]})], gelo: [{s: 0, x: -60, golpes: [1.2]}]},
    // fala 3c - erro dois: gelo atras, para o inimigo se esconder atras dele
    {seg: 1.88, lugar: 'vila', clima: 'tarde', cam: cam(1.88, 820, 12, -248, 5), atores: [liso(-320, {acao: [[0, 'mira']], arma: 'ouro'}), elton(-60, {acao: [[0.3, 'estende'], [1.3, 'parado']]}), turma(11, 300, {z: -60, acao: [[0.9, 'agacha']], arma: 'neon', rosto: [[0, 'feliz']]})], gelo: [{s: 0.4, x: 190, golpes: [1.6]}]},
    // fala 4a - erro tres, o classico: gelo sobe onde ninguem esta (antes dos 20 s)
    {seg: 2.34, lugar: 'campo', clima: 'tarde', cam: cam(2.34, 860, -12, -245, 6), atores: [liso(-340, {acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'susto']]}), elton(-120, {acao: [[0.3, 'estende'], [1.3, 'parado']]})], gelo: [{s: 0.4, x: 280, golpes: [1.5, 2.0]}]},
    // fala 4b - ninguem atras do gelo: so campo vazio e a moita ao lado
    {seg: 2.34, lugar: 'campo', clima: 'tarde', cam: cam(2.34, 600, 16, -260, 3), objetos: [moita(300, -70, 1.3)], atores: [elton(-300, {acao: [[0, 'parado']], rosto: [[0, 'normal']]})], gelo: [{s: 0, x: 90, golpes: [1.0, 1.7]}]},
    // fala 4c - e o cara ainda fala: foi sem querer (so legenda, sem audio real)
    {seg: 2.33, lugar: 'campo', clima: 'tarde', cam: cam(2.33, 680, 0, -255, 4), atores: [elton(80, {acao: [[0, 'parado']], rosto: [[0, 'normal']]}), liso(-240, {acao: [[0, 'aponta']], rosto: [[0, 'susto']]})], fala: [{s: 0.3, ate: 2.2, de: 'e', texto: 'FOI SEM QUERER.'}]},
    // fala 5a - virada: isso tem nome (squad para e olha para o gelo errado)
    {seg: 2.39, lugar: 'campo', clima: 'tarde', cam: cam(2.39, 840, -8, -248, 5), objetos: [moita(330, -70, 1.4)], atores: [liso(-320, {vira: [[0, 55]], rosto: [[0, 'susto']]}), turma(4, -160, {vira: [[0, 55]]}), turma(12, -10, {vira: [[0, 55]]}), elton(150, {acao: [[0, 'parado']]})], gelo: [{s: 0, x: 230, golpes: [1.6]}]},
    // fala 5b - todo jogador antigo sabe qual e (closes de quem sabe)
    {seg: 2.37, lugar: 'campo', clima: 'tarde', cam: cam(2.37, 700, 8, -255, 4), atores: [liso(-240, {acao: [[0, 'aponta']], rosto: [[0, 'convencido']]}), turma(4, -40, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), turma(12, 150, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]})]},
    // fala 6a - o nome veio de um jogador: Elton (boneco generico, placa com o nome do meme)
    {seg: 1.68, lugar: 'vila', clima: 'tarde', cam: cam(1.68, 720, -10, -252, 4), objetos: [{tipo: 'placa', x: 60, z: 70, y: 300, s: 0.9, texto: 'GELO DO ELTON', cor: '#4b5320'}], atores: [elton(60, {acao: [[0.3, 'estende'], [1.4, 'parado']], rosto: [[0, 'normal']]}), liso(-260, {rosto: [[0, 'normal']]})], gelo: [{s: 0.4, x: 300, golpes: [1.7]}]},
    // fala 6b - um lance dele virou piada (gelo longe, squad rindo)
    {seg: 1.68, lugar: 'vila', clima: 'tarde', cam: cam(1.68, 800, 10, -250, 5), objetos: [moita(350, -70, 1.4)], atores: [elton(-80, {acao: [[0, 'parado']]}), liso(-300, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), turma(4, -190, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]})], gelo: [{s: 0, x: 240, golpes: [1.3]}]},
    // fala 6c - a piada virou apelido, e o apelido ficou (placa de novo, mais perto)
    {seg: 1.68, lugar: 'vila', clima: 'tarde', cam: cam(1.68, 600, 0, -260, 3), objetos: [{tipo: 'placa', x: 0, z: 60, y: 300, s: 1.0, texto: 'GELO DO ELTON', cor: '#4b5320'}], atores: [elton(0, {acao: [[0, 'parado']], rosto: [[0, 'normal']]})]},
    // fala 7a - gelo errado nao e gelo errado: gelo torto no lugar errado
    {seg: 1.84, lugar: 'morro', clima: 'tarde', cam: cam(1.84, 840, -12, -248, 5), objetos: [moita(340, -80, 1.4)], atores: [liso(-320, {acao: [[0, 'caido']], rosto: [[0, 'susto']]}), elton(-90, {acao: [[0.3, 'estende'], [1.4, 'parado']]})], gelo: [{s: 0.4, x: 230, golpes: [1.7, 2.3]}]},
    // fala 7b - e gelo do Elton (placa sobre a cena)
    {seg: 1.84, lugar: 'morro', clima: 'tarde', cam: cam(1.84, 780, 8, -250, 5), objetos: [moita(300, -70, 1.4), {tipo: 'placa', x: 60, z: 70, y: 300, s: 0.9, texto: 'GELO DO ELTON', cor: '#4b5320'}], atores: [elton(60, {acao: [[0, 'parado']]}), liso(-260, {acao: [[0, 'caido']], rosto: [[0, 'susto']]})], gelo: [{s: 0, x: 190, golpes: [1.5]}]},
    // fala 7c - so fala o nome e todo mundo ri
    {seg: 1.81, lugar: 'morro', clima: 'tarde', cam: cam(1.81, 760, 0, -252, 4), atores: [liso(-300, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), turma(4, -130, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), turma(12, 30, {acao: [[0, 'festa']]}), elton(220, {acao: [[0, 'parado']], rosto: [[0, 'normal']]})], fala: [{s: 0.2, ate: 1.8, de: 'l', texto: 'GELO DO ELTON!'}]},
    // fala 8a - virada: em 2022, anunciado como influenciador (placa 2022, sem escudo/logo)
    {seg: 1.82, lugar: 'vila', clima: 'tarde', cam: cam(1.82, 760, -10, -250, 5), objetos: [{tipo: 'placa', x: 40, z: 70, y: 310, s: 1.0, texto: '2022', cor: '#4b5320'}], atores: [elton(40, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), liso(-260, {acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(4, 280, {acao: [[0, 'festa']]})]},
    // fala 8b - o meme ja era velho (gelo errado de novo, como sempre)
    {seg: 1.82, lugar: 'vila', clima: 'tarde', cam: cam(1.82, 820, 10, -248, 5), objetos: [moita(350, -70, 1.4)], atores: [liso(-330, {acao: [[0, 'caido']], rosto: [[0, 'susto']]}), elton(-100, {acao: [[0.3, 'estende'], [1.3, 'parado']]})], gelo: [{s: 0.4, x: 240, golpes: [1.5]}]},
    // fala 8c - o nome, ninguem largou (placa GELO DO ELTON fica na tela)
    {seg: 1.83, lugar: 'vila', clima: 'tarde', cam: cam(1.83, 640, 0, -258, 3), objetos: [{tipo: 'placa', x: 0, z: 60, y: 300, s: 1.0, texto: 'GELO DO ELTON', cor: '#4b5320'}], atores: [elton(0, {acao: [[0, 'parado']], rosto: [[0, 'normal']]}), liso(-280, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]})]},
    // fala 9a - nao e falta de mira: ele mira certinho
    {seg: 1.56, lugar: 'campo', clima: 'tarde', cam: cam(1.56, 720, -12, -252, 4), atores: [elton(-160, {acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(11, 380, {z: -90, acao: [[0, 'mira']], arma: 'neon'})], tiros: [{s: 1.2, de: 'e', em: 't11', erra: true}]},
    // fala 9b - e excesso de confianca no botao: aperta sem olhar
    {seg: 1.54, lugar: 'campo', clima: 'tarde', cam: cam(1.54, 620, 8, -260, 3), atores: [elton(40, {acao: [[0.2, 'estende'], [1.1, 'parado'], [1.5, 'estende']], rosto: [[0, 'convencido']]}), liso(-260, {rosto: [[0, 'susto']]})], gelo: [{s: 0.3, x: 300, golpes: [1.6]}]},
    // fala 9c - dois gelos errados de uma vez, squad olhando
    {seg: 1.55, lugar: 'campo', clima: 'tarde', cam: cam(1.55, 880, 0, -245, 6), objetos: [moita(360, -80, 1.4)], atores: [liso(-340, {acao: [[0, 'caido']], rosto: [[0, 'susto']]}), turma(4, -190, {rosto: [[0, 'susto']]}), elton(-20, {acao: [[0, 'parado']], rosto: [[0, 'convencido']]})], gelo: [{s: 0.2, x: 160, golpes: [1.4]}, {s: 0.7, x: 270, golpes: [1.8]}]},
    // fala 10a - voce aperta achando que vai salvar o squad (amigo caido do lado)
    {seg: 1.72, lugar: 'morro', clima: 'tarde', cam: cam(1.72, 760, -10, -250, 5), atores: [liso(-240, {acao: [[0, 'caido']], rosto: [[0, 'susto']]}), elton(60, {acao: [[0.3, 'estende'], [1.3, 'parado']], rosto: [[0, 'convencido']]})], fala: [{s: 0.2, ate: 1.9, de: 'l', texto: 'AQUI, AQUI!'}]},
    // fala 10b - o jogo entende outra coisa: gelo sobe longe do caido
    {seg: 1.72, lugar: 'morro', clima: 'tarde', cam: cam(1.72, 900, 12, -245, 6), objetos: [moita(370, -80, 1.5)], atores: [liso(-360, {acao: [[0, 'caido']], rosto: [[0, 'susto']]}), elton(-120, {acao: [[0, 'parado']]})], gelo: [{s: 0.2, x: 260, golpes: [1.2, 1.7]}]},
    // fala 10c - e a moita agradece (placa MOITA INTACTA de novo)
    {seg: 1.73, lugar: 'morro', clima: 'tarde', cam: cam(1.73, 700, 0, -255, 4), objetos: [moita(220, -50, 1.6), {tipo: 'placa', x: 220, z: 70, y: 300, s: 0.8, texto: 'MOITA INTACTA', cor: '#4b5320'}], atores: [elton(-220, {acao: [[0, 'parado']], rosto: [[0, 'normal']]})], gelo: [{s: 0, x: 110, golpes: [0.9, 1.5]}]},
    // fala 11a - semana passada: squad encurralado, tiro vindo
    {seg: 1.84, lugar: 'fabrica', clima: 'tarde', cam: cam(1.84, 840, -12, -248, 5), atores: [liso(-300, {acao: [[0, 'caido']], rosto: [[0, 'susto']]}), turma(4, -140, {acao: [[0, 'mira']], arma: 'neon'}), elton(60, {acao: [[0, 'parado']]}), turma(11, 430, {z: -100, acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]})], tiros: [{s: 0.9, de: 't11', em: 'l', erra: true}]},
    // fala 11b - subiu um gelo perfeito, no lugar certo, na hora certa
    {seg: 1.83, lugar: 'fabrica', clima: 'tarde', cam: cam(1.83, 800, 8, -250, 5), atores: [liso(-280, {acao: [[0, 'caido'], [1.7, 'parado']], rosto: [[0, 'susto']]}), elton(-40, {acao: [[0.3, 'estende'], [1.3, 'parado']]}), turma(11, 420, {z: -100, acao: [[0, 'mira']], arma: 'ouro'})], gelo: [{s: 0.4, x: 130, golpes: [1.1, 1.6, 2.0]}]},
    // fala 11c - salvou todo mundo (squad de pe atras do gelo certo)
    {seg: 1.82, lugar: 'fabrica', clima: 'tarde', cam: cam(1.82, 820, 0, -248, 5), atores: [liso(-300, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), turma(4, -150, {acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), elton(20, {acao: [[0, 'parado']], rosto: [[0, 'feliz']]}), turma(12, 170, {acao: [[0, 'festa']]})], gelo: [{s: 0, x: 300, golpes: [1.4]}]},
    // fala 12a - a gente comemorou dois segundos
    {seg: 1.93, lugar: 'fabrica', clima: 'tarde', cam: cam(1.93, 760, -8, -252, 4), atores: [liso(-280, {acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(4, -120, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), turma(12, 40, {acao: [[0, 'festa']]}), elton(220, {acao: [[0, 'parado']]})]},
    // fala 12b - ai olhou para o lado: todo mundo vira a cabeca
    {seg: 1.92, lugar: 'fabrica', clima: 'tarde', cam: cam(1.92, 800, 10, -250, 5), atores: [liso(-300, {vira: [[0.4, 60]], rosto: [[0, 'susto']]}), turma(4, -150, {vira: [[0.4, 60]]}), turma(12, -10, {vira: [[0.4, 60]]}), elton(160, {acao: [[0, 'parado']], rosto: [[0, 'normal']]})]},
    // fala 12c - tinha outro gelo, sozinho, protegendo o nada (moita levando tiro no gelo)
    {seg: 1.91, lugar: 'fabrica', clima: 'tarde', cam: cam(1.91, 720, 16, -255, 4), objetos: [moita(260, -60, 1.5)], atores: [turma(11, -360, {z: -90, acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]})], gelo: [{s: 0, x: 150, golpes: [0.7, 1.3, 1.8]}]},
    // fala 13a - fim: o gelo certo salva (replay curto, squad de pe)
    {seg: 2.26, lugar: 'campo', clima: 'tarde', cam: cam(2.26, 820, -10, -248, 5), atores: [liso(-300, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), turma(4, -150, {acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), elton(10, {acao: [[0, 'parado']], rosto: [[0, 'feliz']]}), turma(11, 450, {z: -100, acao: [[0, 'mira']], arma: 'neon'})], gelo: [{s: 0, x: 180, golpes: [1.2, 1.9]}]},
    // fala 13b - ultima imagem: outro gelo sozinho protegendo a moita, levando tiro; sem pedido na tela
    {seg: 2.25, lugar: 'campo', clima: 'tarde', cam: cam(2.25, 700, 6, -252, 4), objetos: [moita(240, -50, 1.6), {tipo: 'placa', x: 240, z: 70, y: 300, s: 0.8, texto: 'MOITA INTACTA', cor: '#4b5320'}], atores: [elton(-260, {acao: [[0, 'parado']], rosto: [[0, 'normal']]}), turma(11, -480, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})], gelo: [{s: 0, x: 130, golpes: [0.8, 1.5, 2.2]}]},
  ],
  legendas: TEMPOS_FALAS.map((f) => [f.inicio, f.fim, f.texto] as [number, number, string]),
};
export const DUR_FF31DEZ12H = duracao3(filme12h);
export const FF31Dez12hGeloElton: React.FC = () => <Filme3D m={filme12h} />;
