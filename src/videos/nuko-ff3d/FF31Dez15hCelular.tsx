/**
 * FF31Dez15hCelular - Nuko Free Fire 3D, 31/12/2026 as 15h.
 * Roteiro: ff-celular-do-vizinho.json (13 falas). Vivencia, sem pessoa real:
 * quatro criancas dividindo um celular so na calcada, regra "morreu, passa".
 * Quadro 1 = quatro criancas em volta do celular gigante (placa 1 CELULAR),
 * titulo QUATRO CRIANCAS / UM CELULAR. Viradas: segundo morre para uma pedra
 * (fala 4, a partir de ~16 s) e sobrou eu e mais um com o celular esquentando
 * (fala 6, ~31-38 s). Lance do tiro final na fala 7 com trilha alta curta.
 * Fim = quatro adultos na calcada olhando uma tela so (volta ao quadro 1),
 * sem pedido falado. Verde militar #4b5320. Sem musica comercial.
 */
import React from 'react';
import {TURMA} from '../nuko-ff/cria';
import type {Ator3, Cena3, Filme3F} from './contrato';
import {duracao3, Filme3D} from './Filme3D';

/**
 * TEMPOS ESTIMADOS (a voz real vem depois e o pai reajusta): vozRealS =
 * palavras/2.35 (2 casas); inicio da 1a = 0; fim = inicio + vozRealS/1.18;
 * inicio da proxima = fim anterior + 0.15. O seg das cenas de cada fala soma
 * exatamente (fim-inicio+0.15); a ultima cena fecha no total, 83.47 s
 * estimados (acima da faixa 1:05-1:20 nesta estimativa: reajustar com a voz
 * real/atempo antes do render). Sem cena GAP. Legendas derivam de
 * TEMPOS_FALAS, texto identico ao roteiro, com *destaque* por fala.
 * TRILHAS: o motor 3D nao toca trilha nem voz; quem junta o audio usa
 * TRILHAS abaixo. So as 6 trilhas ff-*, -20 dB sob a voz, alta so no lance
 * do tiro (39.79-41.88). Nenhuma musica comercial no arquivo.
 */
export const ATEMPO_NARRACAO = 1.18;
export const TEMPOS_FALAS = [
  {n: 1, inicio: 0.00, fim: 3.69, vozRealS: 4.36, texto: "Quatro crianças. *Um celular*. Uma vida para cada um."},
  {n: 2, inicio: 3.84, fim: 9.29, vozRealS: 6.42, texto: "O celular era do vizinho, na calçada, com uma regra: morreu, passa para o próximo."},
  {n: 3, inicio: 9.44, fim: 14.41, vozRealS: 5.87, texto: "Então ninguém jogava para ganhar. Jogava para *não morrer*. A gente se escondia até do vento."},
  {n: 4, inicio: 14.56, fim: 19.21, vozRealS: 5.49, texto: "O primeiro caía e já passava o celular, tremendo. O segundo morria para uma pedra."},
  {n: 5, inicio: 19.36, fim: 25.07, vozRealS: 6.74, texto: "Eu era o terceiro. Contava as balas como moeda: uma, duas, não atira à toa."},
  {n: 6, inicio: 25.22, fim: 31.10, vozRealS: 6.93, texto: "Aí *sobrou eu e mais um* no mapa. O celular esquentando na minha mão. Os três atrás, sem respirar."},
  {n: 7, inicio: 31.25, fim: 37.04, vozRealS: 6.83, texto: "Eu subi um gelo, respirei, e acertei o *último tiro da minha vida*. A calçada inteira gritou."},
  {n: 8, inicio: 37.19, fim: 43.12, vozRealS: 7.00, texto: "O vizinho pegou o celular e falou: amanhã, mesma hora. E a gente voltou. Todo dia."},
  {n: 9, inicio: 43.27, fim: 47.69, vozRealS: 5.22, texto: "Anos depois, cada um tem o seu. Sua casa, sua conta, sua skin."},
  {n: 10, inicio: 47.84, fim: 53.83, vozRealS: 7.07, texto: "Mas ontem a gente se juntou de novo. Quatro adultos, na mesma calçada, olhando para *uma tela só*."},
  {n: 11, inicio: 53.98, fim: 57.31, vozRealS: 3.92, texto: "Um jogava. Três gritavam. Igualzinho. Só que agora *ninguém passa o celular* quando morre."},
  {n: 12, inicio: 57.46, fim: 62.68, vozRealS: 6.16, texto: "Passa por vergonha. A regra mudou, mas o medo de cair primeiro continua o mesmo."},
  {n: 13, inicio: 62.83, fim: 69.38, vozRealS: 7.74, texto: "Manda para quem dividia o celular com você. *Como era o nome da tua fila?*"},
] as const;
export const TRILHAS = [
  {de: 0.00, ate: 8.22, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "quadro 1, celular do vizinho, regra"},
  {de: 8.35, ate: 13.14, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: "jogava para nao morrer, escondidos"},
  {de: 13.27, ate: 19.86, trilha: 'ff-modo-prime', volume: '-20 dB sob a voz', nota: "paraquedas tremendo, pedra"},
  {de: 19.98, ate: 25.38, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: "contando as balas"},
  {de: 25.50, ate: 33.08, trilha: 'ff-x1-batalha', volume: '-20 dB sob a voz', nota: "sobrou eu e mais um, celular esquentando, gelo"},
  {de: 33.08, ate: 34.81, trilha: 'ff-x1-final', volume: 'alta', nota: "o lance: ultimo tiro"},
  {de: 34.81, ate: 48.97, trilha: 'ff-highlight', volume: '-20 dB sob a voz', nota: "calcada gritou, amanha mesma hora, cada um o seu"},
  {de: 49.09, ate: 69.38, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "adultos na mesma calcada, uma tela so, fecho"},
] as const;

type Extra = Partial<Ator3>;
const at = (id: string, skin: Ator3['skin'], x: number, o: Extra = {}): Ator3 => ({id, skin, x: [[0, x]], vida: false, ...o});
const cam = (seg: number, d: number, gira: number, y = -240, sobe = 4): Cena3['cam'] =>
  [[0, {d: d + 90, gira: gira - 7, y: y - 8, sobe: sobe + 2}], [Math.min(0.3, seg), {d, gira, y, sobe}], [seg, {d: d - 45, gira: gira + 6, y: y + 5, sobe}]];

// Quatro criancas: bonecos baixinhos (s 0,8), roupas simples coloridas e
// diferentes. Os adultos do fim usam as mesmas roupas, em tamanho normal:
// sao os mesmos quatro, anos depois.
const ROUPAS = [
  {pele: '#8a5a3b', cabelo: '#1c1c22', corte: 'curto' as const, blusa: '#2e7fd9', manga: '#2e7fd9', calca: '#33415c', sapato: '#f2f2f2'},
  {pele: '#c98a5e', cabelo: '#3a2a1a', corte: 'curto' as const, blusa: '#d93a2e', manga: '#d93a2e', calca: '#2b2b33', sapato: '#f2f2f2'},
  {pele: '#6e452a', cabelo: '#101014', corte: 'curto' as const, blusa: '#3aa655', manga: '#3aa655', calca: '#4a3b2a', sapato: '#f2f2f2'},
  {pele: '#e0aa7e', cabelo: '#5c3a1e', corte: 'curto' as const, blusa: '#f2b705', manga: '#f2b705', calca: '#5c4a7a', sapato: '#f2f2f2'},
];
const cri = (i: number, x: number, o: Extra = {}) => at(`c${i}`, ROUPAS[i], x, {s: 0.8, ...o});
const adu = (i: number, x: number, o: Extra = {}) => at(`c${i}`, ROUPAS[i], x, {...o});
const VIZINHO = {pele: '#c98a5e', cabelo: '#6b6b72', corte: 'curto' as const, blusa: '#4b5320', manga: '#4b5320', calca: '#3a3a42', sapato: '#2b2b33'};
const viz = (x: number, o: Extra = {}) => at('v', VIZINHO, x, {s: 1.05, ...o});
const rival = (x: number, o: Extra = {}) => at('x', TURMA[11], x, {vida: true, ...o});
const celular = (s = 1.1, cor = '#4b5320') => ({tipo: 'placa', x: 0, z: -40, y: 300, s, texto: '1 CELULAR', cor});

export const filme15h: Filme3F = {
  cenas: [
    // fala 1 - quadro 1/capa: quatro criancas em volta do celular gigante
    {seg: 2.94, lugar: 'vila', clima: 'tarde', cam: cam(2.94, 940, -8, -245, 6), titulo: {ate: 2.6, linhas: [['QUATRO CRIANÇAS'], ['UM CELULAR', '#ffd23a']]}, objetos: [celular(1.1)], atores: [cri(0, -340, {vira: [[0, 35]], acao: [[0, 'aponta']], rosto: [[0, 'susto']]}), cri(1, -170, {z: 60, vira: [[0, 18]], acao: [[0, 'parado']], rosto: [[0, 'normal']]}), cri(2, 170, {z: 60, vira: [[0, -18]], acao: [[0, 'parado']], rosto: [[0, 'feliz']]}), cri(3, 340, {vira: [[0, -35]], acao: [[0, 'aponta']], rosto: [[0, 'susto']]})], fala: [{s: 1.2, ate: 2.6, de: 'c1', texto: 'UMA VIDA PRA CADA UM'}]},
    // fala 1 - close no celular gigante, maozinhas apontando
    {seg: 0.90, lugar: 'vila', clima: 'tarde', cam: cam(0.90, 520, 6, -265, 3), objetos: [celular(1.3)], atores: [cri(1, -190, {vira: [[0, 22]], acao: [[0, 'aponta']], rosto: [[0, 'susto']]}), cri(2, 190, {vira: [[0, -22]], acao: [[0, 'aponta']], rosto: [[0, 'susto']]})]},
    // fala 2 - o vizinho empresta o celular na calcada, fila formada
    {seg: 1.87, lugar: 'vila', clima: 'tarde', cam: cam(1.87, 860, -10, -248, 5), objetos: [celular(0.8)], atores: [viz(-300, {acao: [[0, 'mostra']], rosto: [[0, 'normal']]}), cri(0, -60, {acao: [[0, 'parado']], rosto: [[0, 'feliz']]}), cri(1, 90, {z: 50, rosto: [[0, 'feliz']]}), cri(2, 230, {z: 90, rosto: [[0, 'normal']]}), cri(3, 360, {z: 130, rosto: [[0, 'normal']]})]},
    // fala 2 - a regra so, na placa verde militar
    {seg: 1.86, lugar: 'vila', clima: 'tarde', cam: cam(1.86, 760, 8, -252, 4), objetos: [{tipo: 'placa', x: 40, z: -60, y: 310, s: 0.95, texto: 'MORREU, PASSA', cor: '#4b5320'}], atores: [viz(-280, {acao: [[0, 'aponta']], rosto: [[0, 'bravo']]}), cri(0, -40, {rosto: [[0, 'susto']]}), cri(1, 110, {z: 50, rosto: [[0, 'susto']]}), cri(2, 250, {z: 90, rosto: [[0, 'normal']]}), cri(3, 380, {z: 130})]},
    // fala 2 - o primeiro segura o celular, os tres atras na fila
    {seg: 1.86, lugar: 'vila', clima: 'tarde', cam: cam(1.86, 640, 0, -260, 3), objetos: [celular(0.7)], atores: [cri(0, -120, {acao: [[0, 'segura']], rosto: [[0, 'susto']]}), cri(1, 60, {z: 60, vira: [[0, -15]], rosto: [[0, 'normal']]}), cri(2, 200, {z: 110, vira: [[0, -18]]}), cri(3, 330, {z: 160, vira: [[0, -20]]})]},
    // fala 3 - no jogo: escondido atras da pedra, jogando para nao morrer
    {seg: 1.71, lugar: 'campo', clima: 'tarde', cam: cam(1.71, 720, -12, -252, 4), objetos: [{tipo: 'cone', x: 60, z: -40, s: 1.8, cor: '#8a8f98'}], atores: [cri(0, -90, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(380, {z: -120, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 3 - o rival passa longe e ele continua escondido ate do vento
    {seg: 1.71, lugar: 'campo', clima: 'tarde', cam: cam(1.71, 800, 10, -250, 5), objetos: [{tipo: 'cone', x: -40, z: -30, s: 1.8, cor: '#8a8f98'}], atores: [cri(0, -180, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(520, {x: [[0, 520], [1.9, 180]], z: -160, acao: [[0, 'anda']], arma: 'neon'})]},
    // fala 3 - na calcada: os quatro colados na tela, sem respirar
    {seg: 1.70, lugar: 'vila', clima: 'tarde', cam: cam(1.70, 620, -6, -262, 3), objetos: [celular(0.75)], atores: [cri(0, -150, {acao: [[0, 'segura']], rosto: [[0, 'susto']]}), cri(1, 20, {z: 70, vira: [[0, -12]], rosto: [[0, 'susto']]}), cri(2, 170, {z: 110, vira: [[0, -16]]}), cri(3, 310, {z: 150, vira: [[0, -20]]})]},
    // fala 4 - o primeiro cai de paraquedas e ja passa o celular, tremendo
    {seg: 1.60, lugar: 'vila', clima: 'tarde', cam: cam(1.60, 700, -8, -255, 4), objetos: [celular(0.7)], atores: [cri(0, -220, {acao: [[0, 'assusta'], [1.2, 'estende']], rosto: [[0, 'susto']]}), cri(1, -20, {acao: [[1.2, 'segura']], rosto: [[0, 'susto']]}), cri(2, 180, {z: 80, acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), cri(3, 330, {z: 120, rosto: [[0, 'feliz']]})], fala: [{s: 0.3, ate: 1.6, de: 'c0', texto: 'CAÍ! PASSA!'}]},
    // fala 4 - VIRADA ~15 s: o segundo morre para uma pedra (achou que era um cara)
    {seg: 1.60, lugar: 'campo', clima: 'tarde', cam: cam(1.60, 760, 12, -252, 4), objetos: [{tipo: 'cone', x: 280, z: -60, s: 2.2, cor: '#8a8f98'}], atores: [cri(1, -240, {vira: [[0, 55]], acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), rival(430, {z: -180, acao: [[0, 'agacha']], arma: 'neon'})], tiros: [{s: 0.9, de: 'c1', em: 'x', erra: true}, {s: 1.5, de: 'c1', em: 'x', erra: true}]},
    // fala 4 - passa de novo: segundo de cabeca baixa, fila rindo
    {seg: 1.60, lugar: 'vila', clima: 'tarde', cam: cam(1.60, 780, -6, -250, 5), objetos: [{tipo: 'placa', x: 0, z: -80, y: 310, s: 0.9, texto: 'MORREU, PASSA', cor: '#4b5320'}], atores: [cri(1, -200, {acao: [[0, 'cabeca'], [1.0, 'estende']], rosto: [[0, 'susto']]}), cri(2, 20, {acao: [[1.0, 'segura']], rosto: [[0, 'normal']]}), cri(0, 210, {z: 80, acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), cri(3, 350, {z: 120, acao: [[0, 'ri']], rosto: [[0, 'feliz']]})], fala: [{s: 0.4, ate: 1.8, de: 'c0', texto: 'ERA UMA PEDRA!'}]},
    // fala 5 - eu era o terceiro: celular na minha mao, fila atras
    {seg: 1.96, lugar: 'vila', clima: 'tarde', cam: cam(1.96, 660, 8, -258, 3), objetos: [celular(0.75)], atores: [cri(2, -140, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), cri(3, 40, {z: 70, vira: [[0, -14]], rosto: [[0, 'normal']]}), cri(0, 200, {z: 120, vira: [[0, -18]]}), cri(1, 340, {z: 170, vira: [[0, -20]]})]},
    // fala 5 - contando as balas como quem conta moeda: uma, duas
    {seg: 1.95, lugar: 'campo', clima: 'tarde', cam: cam(1.95, 700, -10, -255, 4), objetos: [{tipo: 'placa', x: -60, z: 40, y: 290, s: 0.8, texto: 'UMA, DUAS', cor: '#4b5320'}], atores: [cri(2, -160, {acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'normal']]}), rival(360, {z: -140, acao: [[0, 'anda']], arma: 'neon'})]},
    // fala 5 - nao atira a toa: mira, segura o dedo, rival vai embora
    {seg: 1.95, lugar: 'campo', clima: 'tarde', cam: cam(1.95, 640, 10, -260, 3), objetos: [{tipo: 'placa', x: 0, z: 40, y: 290, s: 0.8, texto: 'NÃO ATIRA À TOA', cor: '#4b5320'}], atores: [cri(2, -180, {acao: [[0, 'agacha']], arma: 'ouro', rosto: [[0, 'normal']]}), rival(300, {x: [[0, 300], [2.1, 560]], z: -150, acao: [[0, 'anda']], arma: 'neon'})]},
    // fala 6 - VIRADA ~35 s: sobrou eu e mais um no mapa
    {seg: 2.01, lugar: 'morro', clima: 'tarde', cam: cam(2.01, 880, -14, -245, 6), objetos: [{tipo: 'placa', x: 0, z: -200, y: 300, s: 0.9, texto: 'SOBROU 1', cor: '#4b5320'}], atores: [cri(2, -300, {acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), rival(330, {z: -80, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 6 - o celular esquentando na minha mao (placa vermelha de quente)
    {seg: 2.01, lugar: 'vila', clima: 'tarde', cam: cam(2.01, 600, 6, -265, 3), objetos: [celular(0.85, '#c0392b')], atores: [cri(2, -150, {acao: [[0, 'segura']], rosto: [[0, 'susto']]}), cri(3, 60, {z: 70, vira: [[0, -14]], rosto: [[0, 'susto']]})]},
    // fala 6 - os tres atras, sem respirar
    {seg: 2.00, lugar: 'vila', clima: 'tarde', cam: cam(2.00, 760, -8, -252, 4), objetos: [celular(0.7, '#c0392b')], atores: [cri(2, -260, {acao: [[0, 'segura']], rosto: [[0, 'susto']]}), cri(0, -40, {z: 60, vira: [[0, -10]], acao: [[0, 'parado']], rosto: [[0, 'susto']]}), cri(1, 120, {z: 100, vira: [[0, -14]], acao: [[0, 'parado']], rosto: [[0, 'susto']]}), cri(3, 280, {z: 140, vira: [[0, -18]], acao: [[0, 'parado']]})]},
    // fala 7 - subi um gelo e respirei
    {seg: 1.99, lugar: 'morro', clima: 'tarde', cam: cam(1.99, 800, -12, -250, 5), atores: [cri(2, -240, {acao: [[0.4, 'estende'], [1.4, 'mira']], arma: 'ouro', rosto: [[0, 'normal']]}), rival(340, {z: -70, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})], gelo: [{s: 0.4, x: -60, golpes: [1.3, 1.8]}]},
    // fala 7 - O LANCE: o ultimo tiro da minha vida (trilha alta curta)
    {seg: 1.98, lugar: 'morro', clima: 'tarde', cam: cam(1.98, 780, 14, -252, 5), atores: [cri(2, -280, {acao: [[0, 'mira'], [1.5, 'comemora']], arma: 'ouro', rosto: [[0, 'bravo']]}), rival(330, {z: -60, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'susto']]})], tiros: [{s: 0.7, de: 'x', em: 'c2', erra: true}, {s: 1.2, de: 'c2', em: 'x', derruba: true, lento: true, dano: 201}]},
    // fala 7 - a calcada inteira gritou
    {seg: 1.97, lugar: 'vila', clima: 'tarde', cam: cam(1.97, 880, -6, -248, 6), objetos: [{tipo: 'placa', x: 0, z: -120, y: 300, s: 1.2, texto: 'VITÓRIA', cor: '#4b5320', de: 0.3}], atores: [cri(0, -320, {acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), cri(1, -120, {z: 50, acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), cri(2, 90, {acao: [[0, 'segura']], rosto: [[0, 'feliz']]}), cri(3, 300, {z: 50, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})], fala: [{s: 0.2, ate: 1.9, de: 'c0', texto: 'GANHOU!'}, {s: 0.8, ate: 2.2, de: 'c3', texto: 'BOOOA!'}], som: [[0.2, 'ff-vitoria', 0.55]]},
    // fala 8 - o vizinho pega o celular de volta e olha a tela
    {seg: 2.03, lugar: 'vila', clima: 'tarde', cam: cam(2.03, 760, 10, -252, 4), objetos: [celular(0.75)], atores: [viz(-280, {acao: [[0.6, 'segura']], rosto: [[0, 'normal']]}), cri(2, -40, {acao: [[0, 'estende'], [1.2, 'parado']], rosto: [[0, 'feliz']]}), cri(0, 170, {z: 80, rosto: [[0, 'feliz']]}), cri(1, 300, {z: 120}), cri(3, 420, {z: 160})]},
    // fala 8 - "amanha, mesma hora"
    {seg: 2.03, lugar: 'vila', clima: 'tarde', cam: cam(2.03, 820, -8, -250, 5), objetos: [{tipo: 'placa', x: 60, z: -80, y: 320, s: 0.95, texto: 'AMANHÃ, MESMA HORA', cor: '#4b5320'}], atores: [viz(-300, {acao: [[0, 'aponta']], rosto: [[0, 'feliz']]}), cri(0, -60, {acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), cri(1, 100, {z: 50, rosto: [[0, 'feliz']]}), cri(2, 250, {z: 90, rosto: [[0, 'feliz']]}), cri(3, 390, {z: 130, rosto: [[0, 'feliz']]})], fala: [{s: 0.3, ate: 2.2, de: 'v', texto: 'AMANHÃ, MESMA HORA'}]},
    // fala 8 - e a gente voltou, todo dia: a fila andando de novo
    {seg: 2.02, lugar: 'vila', clima: 'tarde', segue: 'c0', cam: cam(2.02, 820, -18, -235, 4), atores: [cri(0, -520, {x: [[0, -520], [2.5, 260]], acao: [[0, 'anda']], rosto: [[0, 'feliz']]}), cri(1, -660, {x: [[0, -660], [2.5, 120]], z: 50, acao: [[0, 'anda']]}), cri(2, -790, {x: [[0, -790], [2.5, -10]], z: 90, acao: [[0, 'anda']]}), cri(3, -910, {x: [[0, -910], [2.5, -130]], z: 130, acao: [[0, 'anda']]}), viz(430, {acao: [[0, 'parado']], rosto: [[0, 'feliz']]})]},
    // fala 9 - anos depois: cada um com o seu celular, longe um do outro
    {seg: 1.53, lugar: 'vila', clima: 'tarde', cam: cam(1.53, 960, -8, -245, 6), objetos: [{tipo: 'placa', x: 0, z: -160, y: 300, s: 0.9, texto: 'CADA UM O SEU', cor: '#4b5320'}], atores: [adu(0, -460, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), adu(1, -160, {z: 60, acao: [[0, 'segura']]}), adu(2, 150, {z: 60, acao: [[0, 'segura']]}), adu(3, 450, {acao: [[0, 'segura']]})]},
    // fala 9 - cada um na sua casa, com a sua conta e a sua skin
    {seg: 1.52, lugar: 'campo', clima: 'tarde', cam: cam(1.52, 840, 10, -250, 5), atores: [adu(0, -300, {arma: 'ouro', acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), adu(1, -100, {z: 50, arma: 'neon', rosto: [[0, 'feliz']]}), adu(2, 110, {z: 50, arma: 'ouro'}), adu(3, 310, {arma: 'neon', acao: [[0, 'comemora']], rosto: [[0, 'feliz']]})]},
    // fala 9 - mas separados: quatro de costas, cada um no seu canto
    {seg: 1.52, lugar: 'vila', clima: 'tarde', cam: cam(1.52, 920, 0, -248, 6), atores: [adu(0, -440, {vira: [[0, 180]], acao: [[0, 'segura']]}), adu(1, -150, {z: 70, vira: [[0, 180]], acao: [[0, 'segura']]}), adu(2, 150, {z: 70, vira: [[0, 180]], acao: [[0, 'segura']]}), adu(3, 440, {vira: [[0, 180]], acao: [[0, 'segura']]})]},
    // fala 10 - ontem se juntaram de novo: quatro adultos, mesma calcada
    {seg: 2.05, lugar: 'vila', clima: 'tarde', cam: cam(2.05, 940, -8, -245, 6), objetos: [celular(1.1)], atores: [adu(0, -340, {vira: [[0, 35]], acao: [[0, 'aponta']], rosto: [[0, 'feliz']]}), adu(1, -170, {z: 60, vira: [[0, 18]], rosto: [[0, 'feliz']]}), adu(2, 170, {z: 60, vira: [[0, -18]], rosto: [[0, 'feliz']]}), adu(3, 340, {vira: [[0, -35]], acao: [[0, 'aponta']], rosto: [[0, 'feliz']]})]},
    // fala 10 - olhando para uma tela so, igual ao quadro 1
    {seg: 2.04, lugar: 'vila', clima: 'tarde', cam: cam(2.04, 640, 8, -260, 3), objetos: [celular(0.85)], atores: [adu(0, -160, {acao: [[0, 'segura']], rosto: [[0, 'feliz']]}), adu(1, 40, {z: 70, vira: [[0, -14]], acao: [[0, 'aponta']], rosto: [[0, 'feliz']]}), adu(2, 220, {z: 110, vira: [[0, -18]]}), adu(3, 380, {z: 150, vira: [[0, -22]]})]},
    // fala 10 - placa: uma tela so
    {seg: 2.05, lugar: 'vila', clima: 'tarde', cam: cam(2.05, 820, -6, -250, 5), objetos: [{tipo: 'placa', x: 0, z: -80, y: 310, s: 1.0, texto: 'UMA TELA SÓ', cor: '#4b5320'}], atores: [adu(0, -300, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), adu(1, -110, {z: 50, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), adu(2, 100, {z: 50, rosto: [[0, 'feliz']]}), adu(3, 300, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]})]},
    // fala 11 - um jogava, tres gritavam, igualzinho
    {seg: 1.74, lugar: 'vila', clima: 'tarde', cam: cam(1.74, 800, 10, -252, 4), objetos: [celular(0.8)], atores: [adu(0, -260, {acao: [[0, 'segura']], rosto: [[0, 'susto']]}), adu(1, -40, {z: 60, vira: [[0, -12]], acao: [[0, 'aponta']], rosto: [[0, 'susto']]}), adu(2, 150, {z: 100, vira: [[0, -16]], acao: [[0, 'aponta']]}), adu(3, 330, {z: 140, vira: [[0, -20]], rosto: [[0, 'susto']]})], fala: [{s: 0.3, ate: 1.7, de: 'c1', texto: 'ATRÁS DE VOCÊ!'}, {s: 1.2, ate: 2.6, de: 'c3', texto: 'SOBE GELO!'}]},
    // fala 11 - morreu... e nao passa o celular
    {seg: 1.73, lugar: 'vila', clima: 'tarde', cam: cam(1.73, 760, -10, -255, 4), objetos: [{tipo: 'placa', x: 40, z: -80, y: 310, s: 0.95, texto: 'MORREU... NÃO PASSA', cor: '#4b5320'}], atores: [adu(0, -240, {acao: [[0, 'cabeca']], rosto: [[0, 'susto']]}), adu(1, -20, {z: 60, acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), adu(2, 180, {z: 100, acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), adu(3, 360, {z: 140, rosto: [[0, 'feliz']]})]},
    // fala 12 - passa por vergonha
    {seg: 1.79, lugar: 'vila', clima: 'tarde', cam: cam(1.79, 720, 8, -255, 4), objetos: [celular(0.75)], atores: [adu(0, -240, {acao: [[0, 'cabeca'], [1.0, 'estende']], rosto: [[0, 'susto']]}), adu(1, -10, {acao: [[1.0, 'segura']], rosto: [[0, 'feliz']]}), adu(2, 200, {z: 80, acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), adu(3, 370, {z: 120, rosto: [[0, 'feliz']]})]},
    // fala 12 - a regra mudou, mas o medo de cair primeiro continua
    {seg: 1.79, lugar: 'campo', clima: 'tarde', cam: cam(1.79, 760, -12, -252, 4), objetos: [{tipo: 'cone', x: 40, z: -40, s: 1.8, cor: '#8a8f98'}], atores: [adu(1, -140, {acao: [[0, 'agacha']], arma: 'neon', rosto: [[0, 'susto']]}), rival(380, {z: -120, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 12 - a fila de adultos, igual a fila de criancas
    {seg: 1.79, lugar: 'vila', clima: 'tarde', cam: cam(1.79, 840, -6, -250, 5), objetos: [{tipo: 'placa', x: 0, z: -80, y: 310, s: 0.9, texto: 'MORREU, PASSA', cor: '#4b5320'}], atores: [adu(1, -300, {acao: [[0, 'segura']], rosto: [[0, 'susto']]}), adu(2, -90, {z: 60, vira: [[0, -12]], rosto: [[0, 'normal']]}), adu(3, 110, {z: 110, vira: [[0, -16]]}), adu(0, 300, {z: 160, vira: [[0, -20]], rosto: [[0, 'normal']]})]},
    // fala 13 - fim: quatro adultos na calcada, uma tela so (volta ao quadro 1)
    {seg: 3.28, lugar: 'vila', clima: 'tarde', cam: cam(3.28, 940, -8, -245, 6), objetos: [celular(1.1)], atores: [adu(0, -340, {vira: [[0, 35]], acao: [[0, 'aponta']], rosto: [[0, 'feliz']]}), adu(1, -170, {z: 60, vira: [[0, 18]], acao: [[0, 'segura']], rosto: [[0, 'feliz']]}), adu(2, 170, {z: 60, vira: [[0, -18]], rosto: [[0, 'feliz']]}), adu(3, 340, {vira: [[0, -35]], acao: [[0, 'aponta']], rosto: [[0, 'feliz']]})]},
    // fala 13 - imagem final: rindo em volta da tela, corta no meio do movimento
    {seg: 3.28, lugar: 'vila', clima: 'tarde', cam: cam(3.28, 860, 6, -250, 6), objetos: [{tipo: 'placa', x: 0, z: -100, y: 310, s: 0.9, texto: 'COMO ERA A TUA FILA?', cor: '#4b5320'}], atores: [adu(0, -320, {acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), adu(1, -120, {z: 50, acao: [[0, 'segura']], rosto: [[0, 'feliz']]}), adu(2, 100, {z: 50, acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), adu(3, 310, {acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
  ],
  legendas: TEMPOS_FALAS.map((f) => [f.inicio, f.fim, f.texto] as [number, number, string]),
};
export const DUR_FF31DEZ15H = duracao3(filme15h);
export const FF31Dez15hCelular: React.FC = () => <Filme3D m={filme15h} />;
