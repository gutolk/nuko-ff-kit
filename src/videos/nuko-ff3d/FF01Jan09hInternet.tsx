/**
 * FF01Jan09hInternet - Nuko Free Fire 3D, 01/01/2027 as 09h.
 * Roteiro: ff-internet-caiu.json. Vivencia, sem pessoa real, sem rosto de
 * jogador real, sem escudo e sem xingar. Liso narrando; causa e o roteador
 * reiniciando sozinho (sem mae/pai no centro: o video para mandar do dia e
 * o do pao, as 19h).
 * Viradas: a tela congelou com dois vivos (fala 4, ~14,9 s no tempo
 * estimado); o outro cara para na frente do boneco estatua (fala 8, ~34,2 s).
 * Quadro 1 = cena mais forte: boneco parado de pe no meio da safe, rival
 * mirando e placa 2 VIVOS. Titulo na tela em 2 linhas:
 * A INTERNET CAIU / COM DOIS VIVOS, ate o fim da fala 1 (~2,9 s).
 * Fim e imagem (cabo ligado direto, ele jogando do lado do roteador) e a
 * pergunta final emenda no comeco, sem pedido falado.
 */
import React from 'react';
import {ELENCO, TURMA} from '../nuko-ff/cria';
import type {Ator3, Cena3, Filme3F} from './contrato';
import {duracao3, Filme3D} from './Filme3D';

/**
 * TEMPOS ESTIMADOS (a voz real vem depois e o pai reajusta): para cada fala,
 * vozRealS = palavras/2.35 arredondado a 2 casas; inicio da 1a = 0;
 * fim = inicio + vozRealS/1.18 (atempo da montagem); inicio da proxima =
 * fim anterior + 0.15. Valores arredondados a 2 casas na tabela.
 * Duracao total estimada: 72.84 s (alvo 1:05-1:20).
 * COMO RECALCULAR com a voz real: troque vozRealS/inicio/fim em TEMPOS_FALAS
 * (inicio = fim anterior + 0.15; fim = inicio + vozRealS/1.18) e ajuste o seg
 * das cenas daquela fala para somar (fim-inicio+0.15); na ultima fala o seg
 * soma (fim-inicio), para a ultima cena fechar exatamente no total.
 * As legendas derivam de TEMPOS_FALAS e o motor as divide palavra por palavra.
 * SEM cena GAP: toda cena pertence a uma fala (comentada com o numero dela).
 * TRILHAS: o motor 3D nao toca trilha nem voz; quem junta o audio usa TRILHAS
 * abaixo. So as 6 trilhas ff-*; nenhuma musica comercial no arquivo.
 * AUDIO REAL de bordao: NAO usado (vivencia, sem pessoa real).
 */
export const ATEMPO_NARRACAO = 1.12;
export const TEMPOS_FALAS = [
  {n: 1, inicio: 0.00, fim: 2.32, vozRealS: 2.60, texto: "A internet caiu com *dois vivos* no mapa."},
  {n: 2, inicio: 2.47, fim: 7.15, vozRealS: 5.24, texto: "Era a *última safe*, eu escondido no gelo, e o outro cara sem saber onde eu tava."},
  {n: 3, inicio: 7.30, fim: 10.92, vozRealS: 4.06, texto: "Meu *coração batia* mais alto que o som do passo dele chegando perto da pedra."},
  {n: 4, inicio: 11.07, fim: 16.93, vozRealS: 6.56, texto: "Aí a *tela congelou*. Meu boneco parado, de pé, igual uma estátua no meio da zona."},
  {n: 5, inicio: 17.08, fim: 21.40, vozRealS: 4.84, texto: "Fui ver o roteador: *luz vermelha* piscando, reiniciando sozinho, sem pedir licença."},
  {n: 6, inicio: 21.55, fim: 28.22, vozRealS: 7.47, texto: "Eu apertava o celular, balançava e soprava, como se internet *voltasse na fé*."},
  {n: 7, inicio: 28.37, fim: 28.90, vozRealS: 0.59, texto: "Meu boneco lá, paradinho, virando *alvo fácil* no meio da safe."},
  {n: 8, inicio: 29.05, fim: 35.51, vozRealS: 7.23, texto: "O outro cara chegou, parou bem na frente e ficou olhando meu boneco, *sem entender nada*."},
  {n: 9, inicio: 35.66, fim: 42.76, vozRealS: 7.96, texto: "Ele deu uma volta em mim, fez *dancinha*, apontou pra câmera e meu boneco nem piscava."},
  {n: 10, inicio: 42.91, fim: 52.70, vozRealS: 10.96, texto: "Quando a internet finalmente voltou, eu já tava *caído no chão*, virando caixinha bem no meio da safe, sem ter dado um único tiro."},
  {n: 11, inicio: 52.85, fim: 58.44, vozRealS: 6.26, texto: "O cara ainda escreveu no chat da partida: *valeu, roteador*, você joga bem melhor que ele."},
  {n: 12, inicio: 58.59, fim: 65.62, vozRealS: 7.88, texto: "Hoje eu jogo com *cabo ligado direto* no roteador, colado do meu lado, vigiando cada luzinha dele."},
  {n: 13, inicio: 65.77, fim: 70.74, vozRealS: 5.56, texto: "Mas confessa: você também já perdeu a última safe para uma *luzinha vermelha* piscando, não perdeu?"},
] as const;
export const TRILHAS = [
  {de: 0.00, ate: 8.89, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: "quadro 1, dois vivos, ultima safe"},
  {de: 9.04, ate: 14.30, trilha: 'ff-modo-prime', volume: '-20 dB sob a voz', nota: "coracao batendo, passo chegando"},
  {de: 14.45, ate: 29.09, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: "tela congelou, luz vermelha, soprava na fe"},
  {de: 29.24, ate: 38.85, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "alvo facil, rival olhando sem entender"},
  {de: 38.99, ate: 44.25, trilha: 'ff-x1-batalha', volume: '-20 dB sob a voz', nota: "volta em mim, dancinha, nem piscava"},
  {de: 44.25, ate: 44.74, trilha: 'silencio', volume: '-', nota: "meio segundo antes de a internet voltar"},
  {de: 44.74, ate: 58.89, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "caixinha no meio da safe, valeu roteador"},
  {de: 59.04, ate: 70.74, trilha: 'ff-highlight', volume: '-20 dB sob a voz', nota: "cabo ligado direto, vigiando a luzinha; fecho"},
] as const;

type Extra = Partial<Ator3>;
const at = (id: string, skin: Ator3['skin'], x: number, o: Extra = {}): Ator3 => ({id, skin, x: [[0, x]], vida: false, ...o});
const liso = (x: number, o: Extra = {}) => at('l', ELENCO.liso, x, o);
// Boneco do Liso dentro do jogo: mesma skin, outro id, para aparecer junto do Liso de verdade.
const boneco = (x: number, o: Extra = {}) => at('b', ELENCO.liso, x, o);
const turma = (i: number, x: number, o: Extra = {}) => at(`t${i}`, TURMA[i], x, o);
const cam = (seg: number, d: number, gira: number, y = -240, sobe = 4): Cena3['cam'] =>
  [[0, {d: d + 90, gira: gira - 7, y: y - 8, sobe: sobe + 2}], [Math.min(0.3, seg), {d, gira, y, sobe}], [seg, {d: d - 45, gira: gira + 6, y: y + 5, sobe}]];

export const filme01Jan09h: Filme3F = {
  cenas: [
    // fala 1a - QUADRO 1/CAPA: boneco parado de pe no meio da safe, rival mirando, Liso de verdade em susto
    {seg: 1.23, lugar: 'campo', clima: 'tarde', cam: cam(1.23, 940, -8, -245, 6), titulo: {ate: 1.62, linhas: [['A INTERNET CAIU'], ['COM DOIS VIVOS', '#ffd23a']]}, objetos: [{tipo: 'placa', x: -60, z: 80, y: 320, s: 0.9, texto: '2 VIVOS', cor: '#4b5320'}, {tipo: 'placa', x: 340, z: -140, y: 270, s: 0.7, texto: 'SAFE', cor: '#4b5320'}], atores: [liso(-320, {acao: [[0, 'senta']], arma: 'controle', rosto: [[0, 'susto']]}), boneco(-40, {vira: [[0, 0]], acao: [[0, 'parado']], rosto: [[0, 'normal']]}), turma(11, 320, {z: -90, arma: 'neon', acao: [[0, 'mira']], rosto: [[0, 'bravo']]})]},
    // fala 1b - close no boneco estatua, rival mirando ao fundo
    {seg: 1.24, lugar: 'campo', clima: 'tarde', cam: cam(1.24, 560, 6, -262, 3), titulo: {ate: 1.63, linhas: [['A INTERNET CAIU'], ['COM DOIS VIVOS', '#ffd23a']]}, objetos: [{tipo: 'placa', x: 60, z: 70, y: 300, s: 0.75, texto: '2 VIVOS', cor: '#4b5320'}], atores: [boneco(-60, {vira: [[0, 0]], acao: [[0, 'parado']], rosto: [[0, 'normal']]}), turma(11, 330, {z: -110, arma: 'neon', acao: [[0, 'mira']]})]},
    // fala 2a - ultima safe: boneco escondido atras do gelo, rival longe sem saber
    {seg: 1.61, lugar: 'campo', clima: 'tarde', cam: cam(1.61, 900, -10, -248, 6), objetos: [{tipo: 'placa', x: 0, z: -170, y: 300, s: 0.9, texto: 'SAFE', cor: '#4b5320'}], atores: [boneco(-180, {vira: [[0, 90]], acao: [[0, 'parado']], rosto: [[0, 'susto']]}), turma(11, 340, {z: -120, vira: [[0, -90]], arma: 'neon', acao: [[0, 'parado']]})], gelo: [{s: 0.2, x: -60, golpes: [1.4]}]},
    // fala 2b - close: escondido no gelo, so esperando
    {seg: 1.61, lugar: 'campo', clima: 'tarde', cam: cam(1.61, 600, 8, -260, 3), objetos: [{tipo: 'placa', x: 170, z: 50, y: 290, s: 0.6, texto: 'ESCONDIDO', cor: '#4b5320'}], atores: [boneco(-80, {vira: [[0, 90]], acao: [[0, 'parado']], rosto: [[0, 'susto']]})], gelo: [{s: 0.2, x: 40, golpes: [1.5]}]},
    // fala 2c - o outro cara procurando, apontando para o lado errado
    {seg: 1.61, lugar: 'campo', clima: 'tarde', cam: cam(1.61, 760, 12, -252, 5), objetos: [{tipo: 'placa', x: -280, z: -60, y: 270, s: 0.65, texto: 'SAFE', cor: '#4b5320'}], atores: [turma(11, 80, {vira: [[0, -80]], arma: 'neon', acao: [[0, 'aponta']]}), boneco(-340, {z: 60, vira: [[0, 90]], acao: [[0, 'parado']]})]},
    // fala 3a - coracao batendo: Liso de verdade em susto, placa do coracao
    {seg: 1.25, lugar: 'vila', clima: 'tarde', cam: cam(1.25, 600, -8, -260, 3), objetos: [{tipo: 'placa', x: 180, z: 50, y: 300, s: 0.75, texto: 'CORAÇÃO', cor: '#4b5320'}], atores: [liso(-80, {acao: [[0, 'senta']], arma: 'controle', rosto: [[0, 'susto']]})]},
    // fala 3b - o passo dele chegando perto da pedra
    {seg: 1.25, lugar: 'campo', clima: 'tarde', cam: cam(1.25, 820, -12, -250, 5), objetos: [{tipo: 'placa', x: 240, z: -120, y: 270, s: 0.7, texto: 'PASSOS', cor: '#4b5320'}], atores: [turma(11, -260, {x: [[0, -260], [1.7, 40]], vira: [[0, 85]], arma: 'neon', acao: [[0, 'anda']]}), boneco(330, {z: 40, vira: [[0, -90]], acao: [[0, 'parado']], rosto: [[0, 'susto']]})]},
    // fala 3c - close: rival bem perto, boneco segurando a respiracao atras do gelo
    {seg: 1.27, lugar: 'campo', clima: 'tarde', cam: cam(1.27, 620, 10, -258, 4), atores: [turma(11, 160, {vira: [[0, -70]], arma: 'neon', acao: [[0, 'mira']], rosto: [[0, 'bravo']]}), boneco(-220, {vira: [[0, 90]], acao: [[0, 'parado']], rosto: [[0, 'susto']]})], gelo: [{s: 0.2, x: -90, golpes: [1.4]}]},
    // fala 4a - VIRADA ~15 s: a tela congelou, placa CONGELOU sobre o boneco
    {seg: 2.00, lugar: 'campo', clima: 'tarde', cam: cam(2.00, 720, -8, -255, 4), objetos: [{tipo: 'placa', x: 0, z: 70, y: 320, s: 1.0, texto: 'CONGELOU', cor: '#4b5320'}], atores: [boneco(-40, {vira: [[0, 0]], acao: [[0, 'parado']], rosto: [[0, 'normal']]}), turma(11, 340, {z: -100, arma: 'neon', acao: [[0, 'parado']]})]},
    // fala 4b - de pe, igual uma estatua: close no boneco sem mexer
    {seg: 2.00, lugar: 'campo', clima: 'tarde', cam: cam(2.00, 520, 6, -266, 3), objetos: [{tipo: 'placa', x: 180, z: 50, y: 300, s: 0.7, texto: 'ESTÁTUA', cor: '#4b5320'}], atores: [boneco(-60, {vira: [[0, 0]], acao: [[0, 'parado']], rosto: [[0, 'normal']]})]},
    // fala 4c - no meio da zona: plano aberto, estatua no centro da safe
    {seg: 2.01, lugar: 'campo', clima: 'tarde', cam: cam(2.01, 920, 0, -246, 6), objetos: [{tipo: 'placa', x: 0, z: -180, y: 300, s: 0.9, texto: 'ZONA', cor: '#4b5320'}], atores: [boneco(0, {vira: [[0, 0]], acao: [[0, 'parado']]}), turma(11, 360, {z: -130, arma: 'neon', acao: [[0, 'parado']]})]},
    // fala 5a - ele corre ver o roteador, placa ROTEADOR
    {seg: 1.48, lugar: 'vila', clima: 'tarde', cam: cam(1.48, 760, -10, -252, 5), objetos: [{tipo: 'placa', x: 260, z: -60, y: 270, s: 0.8, texto: 'ROTEADOR', cor: '#4b5320'}], atores: [liso(-260, {x: [[0, -260], [1.4, 60]], vira: [[0, 85]], acao: [[0, 'anda']], arma: 'controle', rosto: [[0, 'susto']]})]},
    // fala 5b - luz vermelha piscando: close, placa LUZ VERMELHA
    {seg: 1.48, lugar: 'vila', clima: 'tarde', cam: cam(1.48, 560, 8, -262, 3), objetos: [{tipo: 'placa', x: 120, z: 60, y: 310, s: 0.85, texto: 'LUZ VERMELHA', cor: '#4b5320'}], atores: [liso(-120, {vira: [[0, 50]], acao: [[0, 'aponta']], arma: 'controle', rosto: [[0, 'susto']]})]},
    // fala 5c - reiniciando sozinho, sem pedir licenca
    {seg: 1.51, lugar: 'vila', clima: 'tarde', cam: cam(1.51, 640, -6, -258, 3), objetos: [{tipo: 'placa', x: 0, z: 70, y: 320, s: 0.8, texto: 'REINICIANDO', cor: '#4b5320'}], atores: [liso(-60, {vira: [[0, 0]], acao: [[0, 'parado']], arma: 'controle', texto: 'OFFLINE', rosto: [[0, 'susto']]})]},
    // fala 6a - apertava o celular: close no Liso com o controle
    {seg: 2.27, lugar: 'vila', clima: 'tarde', cam: cam(2.27, 540, -6, -264, 3), atores: [liso(-40, {acao: [[0, 'senta']], arma: 'controle', texto: 'OFFLINE', rosto: [[0, 'susto']]})]},
    // fala 6b - balancava o celular, placa VOLTA!
    {seg: 2.27, lugar: 'vila', clima: 'tarde', cam: cam(2.27, 620, 10, -258, 3), objetos: [{tipo: 'placa', x: 180, z: 50, y: 300, s: 0.75, texto: 'VOLTA!', cor: '#4b5320'}], atores: [liso(-100, {vira: [[0, 20]], acao: [[0, 'mostra']], arma: 'controle', rosto: [[0, 'susto']]})]},
    // fala 6c - soprava, na fe: Liso sentado, boneco estatua ao fundo
    {seg: 2.28, lugar: 'vila', clima: 'tarde', cam: cam(2.28, 780, 0, -250, 5), objetos: [{tipo: 'placa', x: -220, z: 60, y: 290, s: 0.65, texto: 'NA FÉ', cor: '#4b5320'}], atores: [liso(-160, {acao: [[0, 'senta']], arma: 'controle', rosto: [[0, 'susto']]}), boneco(300, {z: -100, vira: [[0, 0]], acao: [[0, 'parado']]})]},
    // fala 7a - o boneco la, paradinho, placa ALVO sobre ele
    {seg: 0.23, lugar: 'campo', clima: 'tarde', cam: cam(0.23, 680, -10, -255, 4), objetos: [{tipo: 'placa', x: -40, z: 70, y: 320, s: 0.9, texto: 'ALVO', cor: '#4b5320'}], atores: [boneco(-60, {vira: [[0, 0]], acao: [[0, 'parado']]}), turma(11, 340, {z: -100, arma: 'neon', acao: [[0, 'mira']]})]},
    // fala 7b - alvo facil: rival se aproxima mirando
    {seg: 0.23, lugar: 'campo', clima: 'tarde', cam: cam(0.23, 760, 12, -252, 5), atores: [turma(11, 300, {x: [[0, 300], [1.3, 140]], vira: [[0, -85]], arma: 'neon', acao: [[0, 'anda']]}), boneco(-220, {vira: [[0, 0]], acao: [[0, 'parado']]})]},
    // fala 7c - no meio da safe: plano aberto dos dois
    {seg: 0.22, lugar: 'campo', clima: 'tarde', cam: cam(0.22, 900, 0, -246, 6), objetos: [{tipo: 'placa', x: 60, z: -180, y: 300, s: 0.9, texto: 'SAFE', cor: '#4b5320'}], atores: [boneco(-180, {vira: [[0, 0]], acao: [[0, 'parado']]}), turma(11, 220, {z: -60, vira: [[0, -80]], arma: 'neon', acao: [[0, 'mira']]})]},
    // fala 8a - VIRADA ~35 s: o outro cara chegou e parou bem na frente
    {seg: 2.20, lugar: 'campo', clima: 'tarde', cam: cam(2.20, 780, -8, -250, 5), atores: [boneco(-200, {vira: [[0, 0]], acao: [[0, 'parado']]}), turma(11, 260, {x: [[0, 260], [1.2, 40]], vira: [[0, -85]], arma: 'neon', acao: [[0, 'anda'], [1.3, 'parado']]})]},
    // fala 8b - ficou olhando, sem entender nada: close no rival
    {seg: 2.20, lugar: 'campo', clima: 'tarde', cam: cam(2.20, 580, 10, -260, 3), objetos: [{tipo: 'placa', x: 60, z: 70, y: 310, s: 0.8, texto: '???', cor: '#4b5320'}], atores: [turma(11, 60, {vira: [[0, -60]], arma: 'neon', acao: [[0, 'parado']], rosto: [[0, 'normal']]}), boneco(-300, {z: 50, vira: [[0, 0]], acao: [[0, 'parado']]})]},
    // fala 8c - o boneco nem reage: rival aponta para ele
    {seg: 2.21, lugar: 'campo', clima: 'tarde', cam: cam(2.21, 700, -12, -255, 4), atores: [boneco(-180, {vira: [[0, 0]], acao: [[0, 'parado']]}), turma(11, 140, {vira: [[0, -80]], acao: [[0, 'aponta']], rosto: [[0, 'normal']]})]},
    // fala 9a - ele deu uma volta em volta do boneco
    {seg: 2.41, lugar: 'campo', clima: 'tarde', cam: cam(2.41, 820, -10, -248, 6), atores: [boneco(-40, {vira: [[0, 0]], acao: [[0, 'parado']]}), turma(11, -320, {x: [[0, -320], [1.8, 260]], z: 80, vira: [[0, 85]], arma: 'neon', acao: [[0, 'anda']]})]},
    // fala 9b - fez dancinha na frente da estatua, placa DANCOU
    {seg: 2.41, lugar: 'campo', clima: 'tarde', cam: cam(2.41, 680, 8, -255, 4), objetos: [{tipo: 'placa', x: 160, z: 50, y: 300, s: 0.7, texto: 'DANÇOU', cor: '#4b5320'}], atores: [turma(11, 80, {acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), boneco(-240, {vira: [[0, 0]], acao: [[0, 'parado']]})]},
    // fala 9c - apontou pra camera e o boneco nem piscava
    {seg: 2.44, lugar: 'campo', clima: 'tarde', cam: cam(2.44, 620, 0, -258, 3), atores: [turma(11, 120, {vira: [[0, 0]], acao: [[0, 'aponta']], rosto: [[0, 'feliz']]}), boneco(-220, {vira: [[0, 0]], acao: [[0, 'parado']]})]},
    // fala 10a - a internet finalmente voltou: Liso comemora cedo demais
    {seg: 2.48, lugar: 'vila', clima: 'tarde', cam: cam(2.48, 640, -8, -258, 3), objetos: [{tipo: 'placa', x: 160, z: 50, y: 310, s: 0.85, texto: 'VOLTOU!', cor: '#4b5320'}], atores: [liso(-100, {acao: [[0, 'comemora']], arma: 'controle', texto: 'ONLINE', rosto: [[0, 'feliz']]})]},
    // fala 10b - mas ele ja tava caido no chao do jogo
    {seg: 2.48, lugar: 'campo', clima: 'tarde', cam: cam(2.48, 740, 10, -252, 5), objetos: [{tipo: 'placa', x: -140, z: 60, y: 280, s: 0.75, texto: 'CAÍDO', cor: '#4b5320'}], atores: [boneco(-180, {acao: [[0, 'caido']], rosto: [[0, 'susto']]}), turma(11, 220, {z: -60, arma: 'neon', acao: [[0, 'parado']]})]},
    // fala 10c - virando caixinha bem no meio da safe, rival comemorando
    {seg: 2.48, lugar: 'campo', clima: 'tarde', cam: cam(2.48, 820, -10, -248, 6), objetos: [{tipo: 'caixa_som', x: -160, z: 60, s: 0.5}, {tipo: 'placa', x: -160, z: 40, y: 280, s: 0.7, texto: 'CAIXINHA', cor: '#4b5320'}, {tipo: 'placa', x: 260, z: -160, y: 280, s: 0.7, texto: 'SAFE', cor: '#4b5320'}], atores: [boneco(-300, {z: 70, acao: [[0, 'caido']]}), turma(11, 180, {z: -50, acao: [[0, 'comemora']], rosto: [[0, 'feliz']]})]},
    // fala 10d - sem ter dado um unico tiro: Liso de cabeca baixa, placa 0 TIROS
    {seg: 2.50, lugar: 'vila', clima: 'tarde', cam: cam(2.50, 600, 6, -260, 3), objetos: [{tipo: 'placa', x: 170, z: 50, y: 300, s: 0.75, texto: '0 TIROS', cor: '#4b5320'}], atores: [liso(-80, {acao: [[0, 'senta']], arma: 'controle', rosto: [[0, 'susto']]})]},
    // fala 11a - ele escreveu no chat: valeu, roteador
    {seg: 1.91, lugar: 'campo', clima: 'tarde', cam: cam(1.91, 720, -8, -255, 4), objetos: [{tipo: 'placa', x: 0, z: -150, y: 300, s: 0.8, texto: 'CHAT', cor: '#4b5320'}, {tipo: 'caixa_som', x: -240, z: 60, s: 0.45}], atores: [turma(11, 60, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), boneco(-320, {z: 70, acao: [[0, 'caido']]})], fala: [{s: 0.5, ate: 2.1, de: 't11', texto: 'VALEU, ROTEADOR.'}]},
    // fala 11b - voce joga bem melhor que ele: rival aponta para a placa do roteador
    {seg: 1.91, lugar: 'campo', clima: 'tarde', cam: cam(1.91, 760, 10, -252, 5), objetos: [{tipo: 'placa', x: 280, z: -80, y: 280, s: 0.8, texto: 'ROTEADOR', cor: '#4b5320'}], atores: [turma(11, -60, {vira: [[0, 70]], acao: [[0, 'aponta']], rosto: [[0, 'feliz']]}), boneco(-320, {z: 70, acao: [[0, 'caido']]})]},
    // fala 11c - Liso lendo o chat, placa MELHOR QUE ELE
    {seg: 1.92, lugar: 'vila', clima: 'tarde', cam: cam(1.92, 600, -6, -260, 3), objetos: [{tipo: 'placa', x: 160, z: 50, y: 300, s: 0.7, texto: 'MELHOR QUE ELE', cor: '#4b5320'}], atores: [liso(-100, {acao: [[0, 'senta']], arma: 'controle', rosto: [[0, 'susto']]})]},
    // fala 12a - hoje ele joga com cabo ligado direto, placa CABO DIRETO
    {seg: 2.39, lugar: 'vila', clima: 'dia', cam: cam(2.39, 720, -10, -255, 4), objetos: [{tipo: 'placa', x: 140, z: 40, y: 320, s: 0.95, texto: 'CABO DIRETO', cor: '#4b5320'}], atores: [liso(-160, {vira: [[0, 20]], acao: [[0, 'mostra']], arma: 'controle', texto: 'ONLINE', rosto: [[0, 'feliz']]})]},
    // fala 12b - roteador colado do lado dele, jogando tranquilo
    {seg: 2.39, lugar: 'vila', clima: 'dia', cam: cam(2.39, 700, 10, -255, 4), objetos: [{tipo: 'placa', x: 240, z: -60, y: 270, s: 0.7, texto: 'ROTEADOR', cor: '#4b5320'}], atores: [liso(-40, {acao: [[0, 'senta']], arma: 'controle', texto: 'ONLINE', rosto: [[0, 'feliz']]})]},
    // fala 12c - vigiando cada luzinha: close na placa LUZINHA, boneco comemorando ao fundo
    {seg: 2.41, lugar: 'campo', clima: 'dia', cam: cam(2.41, 840, 0, -248, 6), objetos: [{tipo: 'placa', x: -220, z: 60, y: 300, s: 0.7, texto: 'LUZINHA', cor: '#4b5320'}], atores: [liso(-240, {acao: [[0, 'senta']], arma: 'controle', rosto: [[0, 'feliz']]}), boneco(120, {z: -70, acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), turma(4, 330, {z: -60, arma: 'neon', acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
    // fala 13a - mas confessa: Liso aponta para a camera, placa LUZ VERMELHA
    {seg: 1.65, lugar: 'vila', clima: 'dia', cam: cam(1.65, 600, -6, -260, 3), objetos: [{tipo: 'placa', x: 190, z: 40, y: 300, s: 0.7, texto: 'LUZ VERMELHA', cor: '#4b5320'}], atores: [liso(-100, {vira: [[0, 0]], acao: [[0, 'aponta']], arma: 'controle', rosto: [[0, 'feliz']]})]},
    // fala 13b - volta ao quadro 1: boneco estatua, placa 2 VIVOS, rival mirando
    {seg: 1.65, lugar: 'campo', clima: 'tarde', cam: cam(1.65, 840, 8, -250, 5), objetos: [{tipo: 'placa', x: -120, z: 70, y: 310, s: 0.8, texto: '2 VIVOS', cor: '#4b5320'}, {tipo: 'placa', x: 320, z: -150, y: 270, s: 0.7, texto: 'SAFE', cor: '#4b5320'}], atores: [boneco(-120, {vira: [[0, 0]], acao: [[0, 'parado']]}), turma(11, 280, {z: -80, arma: 'neon', acao: [[0, 'mira']]})]},
    // fala 13c - FIM E IMAGEM: ele jogando do lado do roteador com cabo direto, boneco comemorando
    {seg: 1.66, lugar: 'campo', clima: 'dia', cam: cam(1.66, 880, 0, -246, 6), objetos: [{tipo: 'placa', x: 0, z: -190, y: 310, s: 1.0, texto: 'CABO DIRETO', cor: '#4b5320'}], atores: [liso(-160, {acao: [[0, 'senta']], arma: 'controle', texto: 'ONLINE', rosto: [[0, 'feliz']]}), boneco(140, {z: -60, acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), turma(4, -360, {z: -60, arma: 'neon', acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
  ],
  legendas: TEMPOS_FALAS.map((f) => [f.inicio, f.fim, f.texto] as [number, number, string]),
};
export const DUR_FF01JAN09H = duracao3(filme01Jan09h);
export const FF01Jan09hInternet: React.FC = () => <Filme3D m={filme01Jan09h} />;
