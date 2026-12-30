/**
 * FF30Dez12hTravou - Nuko Free Fire 3D, 30/12/2026 as 12h (produzir primeiro).
 * Roteiro: ff-black-thurzin-travou.json (historia/fato/final sem mudanca).
 * Momento real: Black x Thurzin, X1 dos Crias (dois gelos vermelhos; Thurzin cai).
 * O Liso e historia nossa e nao muda o resultado. Sem placar, sem fala inventada de
 * jogador, sem rosto/foto/escudo: so apelido + lance. Viradas: plano perfeito ~15 s,
 * travou ~37 s. Quadro 1 = capa. ATENCAO: falas 8 e 9 em retake (agudo >6k); se a
 * duracao mudar, recalcular (total ja esta perto de 1:20; subir atempo se passar).
 */
import React from 'react';
import {ELENCO, TURMA} from '../nuko-ff/cria';
import type {Ator3, Cena3, Filme3F} from './contrato';
import {duracao3, Filme3D} from './Filme3D';

/**
 * TEMPOS DA VOZ REAL: duracao de cada fala (qa.dur_s dos blocks.json) dividida por
 * atempo 1.18 (montagem final acelera a narracao nesse fator), com pausa de 0.15 s
 * entre falas (a pausa entra no seg da ultima cena da fala; a legenda termina no fim
 * da voz). Duracao total: 79.52 s (alvo 1:05-1:20).
 * COMO RECALCULAR se uma fala for refeita: troque vozRealS/inicio/fim em TEMPOS_FALAS
 * (inicio = fim anterior + 0.15; fim = inicio + vozRealS/1.18) e ajuste o seg das
 * cenas daquela fala para somar (fim-inicio+0.15); as legendas derivam de TEMPOS_FALAS
 * e o motor as divide palavra por palavra. Cenas GAP (musica sem fala) nao tem legenda.
 * TRILHAS: o motor 3D nao toca trilha nem voz; quem junta o audio usa TRILHAS abaixo.
 * So as 6 trilhas ff-*; nenhuma musica comercial no arquivo.
 * AUDIO REAL de bordao: NAO usado nesta versao (so legenda grande). Nao conferi a pasta
 * audios-reais; se o pai confirmar trecho sem musica atras, encaixar nos tempos marcados
 * BORDAO, 1-3 s por trecho, com credito na descricao (ver .md de postagem).
 */
export const ATEMPO_NARRACAO = 1.18;
export const TEMPOS_FALAS = [
  {n: 1, inicio: 0.00, fim: 3.27, vozRealS: 3.86, texto: "*Black* contra *Thurzin*. E a minha internet *travou*."},
  {n: 2, inicio: 3.42, fim: 9.01, vozRealS: 6.60, texto: "Era o X1 que a *rua inteira* esperava. E eu, em casa, olhando uma *bolinha girar*."},
  {n: 3, inicio: 9.16, fim: 15.47, vozRealS: 7.45, texto: "Eu me preparei a semana toda. Carreguei o celular. Fiz pipoca. Avisei: hoje *ninguém me chama*."},
  {n: 4, inicio: 15.62, fim: 23.98, vozRealS: 9.86, texto: "Os meus amigos foram ver juntos, na praça. Me chamaram. Eu falei: vou nada, em casa eu *não perco nenhum lance*."},
  {n: 5, inicio: 24.13, fim: 27.92, vozRealS: 4.47, texto: "Na tela, de um lado, o *Black*. Do outro, o *Thurzin*. *Vai começar*."},
  {n: 6, inicio: 28.07, fim: 37.33, vozRealS: 10.93, texto: "Subiu *gelo vermelho* de um lado. Subiu gelo vermelho do outro. Um foi para cima, o outro puxou a mira, e…"},
  {n: 7, inicio: 37.48, fim: 38.20, vozRealS: 0.85, texto: "Nada. *Travou*."},
  {n: 8, inicio: 38.35, fim: 43.54, vozRealS: 6.12, texto: "Balancei o celular. Subi na cama. Botei o braço para fora da janela, *caçando sinal*."},
  {n: 9, inicio: 43.69, fim: 47.36, vozRealS: 4.33, texto: "Aí veio o *grito*. Da rua inteira, de uma vez só."},
  {n: 10, inicio: 47.51, fim: 52.48, vozRealS: 5.86, texto: "Desliguei o roteador. Liguei o roteador. Pedi *desculpa* para o roteador. E veio outro grito, maior."},
  {n: 11, inicio: 52.63, fim: 59.89, vozRealS: 8.57, texto: "Desci correndo, com a pipoca na mão. O que aconteceu? Um só ria. O outro botava a mão na cabeça. *Ninguém conseguia explicar*."},
  {n: 12, inicio: 60.04, fim: 63.79, vozRealS: 4.42, texto: "Só repetiam duas palavras: *nem clicou*. *Nem clicou*."},
  {n: 13, inicio: 63.94, fim: 71.63, vozRealS: 9.07, texto: "Voltei para casa, e a live já tinha acabado. Fui ver a gravação: o *Thurzin cai*, e a galera vai à loucura."},
  {n: 14, inicio: 71.78, fim: 79.52, vozRealS: 9.13, texto: "Esse X1 tem *milhões de views*. Umas duzentas são minhas. Mas ao vivo, naquele dia, eu só vi uma *bolinha girando*."},
] as const;
export const TRILHAS = [
  {de: 0.00, ate: 3.27, trilha: 'ff-x1-batalha', volume: 'alta', nota: "abertura do confronto"},
  {de: 3.42, ate: 23.98, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "rua, preparacao, plano perfeito"},
  {de: 24.13, ate: 27.92, trilha: 'ff-modo-prime', volume: '-20 dB sob a voz', nota: "apresentacao dos dois"},
  {de: 28.07, ate: 37.33, trilha: 'ff-x1-batalha', volume: 'alta', nota: "o lance ate a metade"},
  {de: 37.48, ate: 37.98, trilha: 'silencio', volume: '-', nota: "meio segundo sem som no travou"},
  {de: 37.98, ate: 52.48, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: "panico, grito, roteador"},
  {de: 52.63, ate: 63.79, trilha: 'ff-highlight', volume: '-20 dB sob a voz', nota: "desce correndo, nem clicou"},
  {de: 63.94, ate: 71.63, trilha: 'ff-x1-final', volume: 'alta na queda', nota: "gravacao: lance inteiro"},
  {de: 71.78, ate: 79.52, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "fecha na bolinha"},
] as const;

type Extra = Partial<Ator3>;
const at = (id: string, skin: Ator3['skin'], x: number, o: Extra = {}): Ator3 => ({id, skin, x: [[0, x]], vida: false, ...o});
const liso = (x: number, o: Extra = {}) => at('l', ELENCO.liso, x, o);
const turma = (i: number, x: number, o: Extra = {}) => at(`t${i}`, TURMA[i], x, o);
const cam = (seg: number, d: number, gira: number, y = -240, sobe = 4): Cena3['cam'] =>
  [[0, {d: d + 90, gira: gira - 7, y: y - 8, sobe: sobe + 2}], [Math.min(0.3, seg), {d, gira, y, sobe}], [seg, {d: d - 45, gira: gira + 6, y: y + 5, sobe}]];
const gente = (i: number, x: number, z: number, acao: 'festa' | 'parado' = 'festa') =>
  at(`t${i}`, TURMA[i], x, {z, vira: [[0, 180 - x / 14]], acao: [[0, acao]]});

export const filme12h: Filme3F = {
  cenas: [
    // fala 1 - quadro 1/capa: confronto ja acontecendo (base cenas 1-4 do Vivido3D)
    {seg: 2.21, lugar: 'morro', clima: 'tarde', cam: cam(2.21, 900, -8, -200, 5), titulo: {ate: 2.6, linhas: [['BLACK x THURZIN'], ['E TRAVOU', '#ffd23a']]}, narrador: {s: 0, ate: 2.4, rosto: [[0, 'fala'], [1.6, 'triste']]}, atores: [at('a', 'black', -300, {x: [[0, -300], [0.5, -175]], acao: [[1.3, 'agacha'], [1.8, 'mira']], arma: 'ouro'}), at('b', 'thurzin', 185, {acao: [[0.4, 'agacha'], [1.0, 'mira']], arma: 'neon'})], tiros: [{s: 0.6, de: 'a', em: 'b', erra: true}, {s: 1.4, de: 'b', em: 'a', erra: true}, {s: 2.2, de: 'a', em: 'b', erra: true}]},
    // fala 1b - close no confronto, titulo ainda na tela
    {seg: 1.21, lugar: 'morro', clima: 'tarde', cam: cam(1.21, 700, 14, -245, 4), titulo: {ate: 99, linhas: [['BLACK x THURZIN'], ['E TRAVOU', '#ffd23a']]}, atores: [at('a', 'black', -190, {acao: [[0, 'mira']], arma: 'ouro'}), at('b', 'thurzin', 190, {acao: [[0.3, 'agacha'], [0.9, 'mira']], arma: 'neon'})], tiros: [{s: 0.7, de: 'b', em: 'a', erra: true}]},
    // fala 2a - a rua para no telao
    {seg: 2.87, lugar: 'vila', clima: 'tarde', festa: true, cam: cam(2.87, 1040, 4, -300, 7), objetos: [{tipo: 'telao', x: 0, z: -330, y: 110, s: 1.15, texto: 'X1|AO VIVO', texto2: 'BLACK x THURZIN'}, {tipo: 'caixa_som', x: -330, z: -240}, {tipo: 'caixa_som', x: 330, z: -240}], atores: [gente(3, -210, 190), gente(8, 30, 240), gente(5, 235, 180)]},
    // fala 2b - em casa, bolinha girando (placa = tela do celular)
    {seg: 2.87, lugar: 'quarto', cam: cam(2.87, 560, 3, -275, 3), objetos: [{tipo: 'placa', x: 200, z: 60, s: 0.55, texto: '...', cor: '#2a2a4a'}], atores: [liso(-60, {arma: 'celular', acao: [[0, 'celular']], rosto: [[0, 'triste']]})]},
    // fala 3a - carregou o celular
    {seg: 2.15, lugar: 'quarto', cam: cam(2.15, 600, -6, -270, 3), objetos: [{tipo: 'roteador', x: 240, z: 40, s: 1.1, cor: '#49e06a'}], atores: [liso(-40, {arma: 'celular', acao: [[0, 'liga']], rosto: [[0, 'feliz']]})]},
    // fala 3b - pipoca
    {seg: 2.15, lugar: 'quarto', cam: cam(2.15, 540, 5, -275, 3), atores: [liso(0, {arma: 'pipoca', acao: [[0, 'come']], rosto: [[0, 'feliz']]})]},
    // fala 3c - hoje ninguem me chama (virada ~15 s: o plano perfeito)
    {seg: 2.15, lugar: 'quarto', cam: cam(2.15, 620, 0, -260, 4), atores: [liso(0, {arma: 'cartaz', texto: 'HOJE NINGUÉM|ME CHAMA', acao: [[0, 'segura']], rosto: [[0, 'convencido']]})]},
    // fala 4a - turma chama da rua
    {seg: 2.84, lugar: 'vila', clima: 'tarde', festa: true, cam: cam(2.84, 880, -10, -280, 6), objetos: [{tipo: 'telao', x: 0, z: -330, y: 110, s: 1.1, texto: 'X1|AO VIVO', texto2: 'BLACK x THURZIN'}], atores: [turma(3, -170, {z: 80, vira: [[0, 15]], acao: [[0, 'acena']], rosto: [[0, 'feliz']]}), turma(9, 60, {z: 40, vira: [[0, 0]], acao: [[0, 'acena']]}), turma(6, 230, {z: 90, vira: [[0, -18]], acao: [[0, 'festa']]})], fala: [{s: 0.2, ate: 2.4, de: 't3', texto: 'VEM PRA PRAÇA!'}]},
    // fala 4b - ele recusa, convencido
    {seg: 2.84, lugar: 'quarto', cam: cam(2.84, 580, 6, -270, 3), atores: [liso(0, {arma: 'pipoca', acao: [[0, 'come'], [1.8, 'cruza']], rosto: [[0, 'convencido']]})]},
    // fala 4c - a praca enche sem ele
    {seg: 2.84, lugar: 'vila', clima: 'tarde', festa: true, cam: cam(2.84, 1080, 8, -310, 8), objetos: [{tipo: 'telao', x: 0, z: -330, y: 120, s: 1.2, texto: 'X1|AO VIVO', texto2: 'BLACK x THURZIN'}], atores: [gente(3, -260, 200), gente(8, -80, 250), gente(5, 120, 210), gente(10, 300, 170), turma(14, 0, {z: 60, x: [[0, -620], [2.6, 420]], arma: 'pipoca', rosto: [[0, 'feliz']]})]},
    // fala 5a - apresenta o Black (so apelido + lance)
    {seg: 1.31, lugar: 'morro', clima: 'tarde', cam: cam(1.31, 520, -14, -235, 2), nome: {s: 0.1, ate: 99, texto: 'BLACK', cor: ['#d8f4ff', '#59c8ff'], borda: '#59c8ff'}, atores: [at('a', 'black', 0, {vira: [[0, 24]], acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'convencido']]})]},
    // fala 5b - apresenta o Thurzin
    {seg: 1.31, lugar: 'morro', clima: 'tarde', cam: cam(1.31, 520, 14, -235, 2), nome: {s: 0.1, ate: 99, texto: 'THURZIN', cor: ['#f3dcff', '#b06bff'], borda: '#b06bff'}, atores: [at('b', 'thurzin', 0, {vira: [[0, -22]], acao: [[0, 'mira']], arma: 'neon'})]},
    // fala 5c - BORDAO 'vai comecar': so legenda grande
    {seg: 1.31, lugar: 'vila', clima: 'tarde', festa: true, cam: cam(1.31, 920, 0, -290, 6), objetos: [{tipo: 'telao', x: 0, z: -330, y: 120, s: 1.2, texto: 'VAI|COMEÇAR', texto2: 'BLACK x THURZIN'}], atores: [gente(3, -210, 190), gente(8, 30, 240), gente(5, 235, 180)]},
    // fala 6a - gelo vermelho de um lado (X1: trilha alta)
    {seg: 2.35, lugar: 'morro', clima: 'tarde', cam: cam(2.35, 920, 16, -220, 7), atores: [at('a', 'black', -260, {x: [[0, -470], [0.6, -215]], arma: 'ouro'}), at('b', 'thurzin', 215, {acao: [[0.5, 'agacha']], arma: 'neon'})], gelo: [{s: 0.5, x: 95, skin: 'rubro', golpes: [1.2, 1.7]}], tiros: [{s: 1.2, de: 'a', em: 'b', erra: true}, {s: 1.8, de: 'b', em: 'a', erra: true}]},
    // fala 6b - gelo vermelho do outro
    {seg: 2.35, lugar: 'morro', clima: 'tarde', cam: cam(2.35, 880, -10, -225, 6), atores: [at('a', 'black', -215, {acao: [[0.4, 'agacha'], [1.3, 'mira']], arma: 'ouro'}), at('b', 'thurzin', 260, {x: [[0, 440], [0.6, 215]], arma: 'neon'})], gelo: [{s: 0.45, x: -95, skin: 'rubro', golpes: [1.4]}], tiros: [{s: 1.4, de: 'b', em: 'a', erra: true}]},
    // fala 6c - um foi para cima
    {seg: 2.35, lugar: 'morro', clima: 'tarde', cam: cam(2.35, 860, 8, -250, 5), atores: [at('a', 'black', -170, {x: [[0, -215], [1.6, -110]], pulo: [[0.8, 250]], arma: 'ouro'}), at('b', 'thurzin', 200, {acao: [[0.5, 'agacha'], [1.5, 'mira']], arma: 'neon'})], tiros: [{s: 1.6, de: 'b', em: 'a', erra: true}]},
    // fala 6d - o outro puxou a mira, e... (corta no auge)
    {seg: 2.35, lugar: 'morro', clima: 'tarde', cam: cam(2.35, 700, -18, -270, 3), atores: [at('b', 'thurzin', 60, {acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]}), at('a', 'black', -260, {z: -80, acao: [[0, 'mira']], arma: 'ouro'})]},
    // fala 7 - TRAVOU (virada ~37 s): congela; 0,5 s de silencio no audio
    {seg: 0.87, lugar: 'morro', clima: 'tarde', cam: cam(0.87, 700, -18, -270, 3), trava: {s: 0.12, ate: 99}, atores: [at('b', 'thurzin', 60, {acao: [[0, 'mira']], arma: 'neon'}), at('a', 'black', -260, {z: -80, acao: [[0, 'mira']], arma: 'ouro'})]},
    // fala 8a - balanca o celular [retake em andamento: duracao pode mudar]
    {seg: 1.78, lugar: 'quarto', cam: cam(1.78, 460, 3, -280, 2), atores: [liso(0, {arma: 'celular', acao: [[0, 'sacode']], rosto: [[0, 'susto']]})]},
    // fala 8b - sobe na cama (sofa = cama improvisada)
    {seg: 1.78, lugar: 'quarto', cam: cam(1.78, 640, -8, -250, 5), objetos: [{tipo: 'sofa', x: 0, z: -60, s: 1.0}], atores: [liso(0, {z: -40, arma: 'celular', pulo: [[0.3, 190], [1.0, 150]], rosto: [[0, 'susto']]})]},
    // fala 8c - braco para fora da janela, cacando sinal
    {seg: 1.78, lugar: 'quarto', cam: cam(1.78, 560, 12, -265, 4), atores: [liso(120, {arma: 'celular', acao: [[0, 'acena']], rosto: [[0, 'susto']], olha: [[0, [0.8, -0.6]]]})]},
    // fala 9a - a praca explode [retake em andamento]
    {seg: 1.91, lugar: 'vila', clima: 'tarde', festa: true, cam: cam(1.91, 940, -6, -300, 5), objetos: [{tipo: 'telao', x: 0, z: -330, y: 130, s: 1.15, texto: 'ACABOU!', cor: '#d8344f'}], atores: [turma(3, -200, {z: 70, vira: [[0, 18]], acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), turma(9, 40, {z: 20, vira: [[0, 0]], acao: [[0, 'festa']], rosto: [[0, 'susto']]}), turma(6, 250, {z: 90, vira: [[0, -20]], acao: [[0, 'comemora']], rosto: [[0, 'feliz']]})], fala: [{s: 0.15, ate: 1.9, de: 't9', texto: 'EITAAAAA!'}], som: [[0.05, 'ff-vitoria', 0.5]]},
    // fala 9b - close nele ouvindo, parado
    {seg: 1.91, lugar: 'quarto', cam: cam(1.91, 440, 0, -285, 2), atores: [liso(0, {arma: 'celular', acao: [[0, 'parado']], rosto: [[0, 'susto']], olha: [[0, [0.7, -0.2]]]})]},
    // fala 10a - desliga/liga o roteador (luz vermelha)
    {seg: 1.71, lugar: 'quarto', cam: cam(1.71, 560, 6, -230, 6), objetos: [{tipo: 'roteador', x: 60, z: 170, s: 1.5, cor: '#ff3b3b'}], atores: [liso(-140, {z: -40, acao: [[0, 'cabeca']], rosto: [[0, 'susto']], olha: [[0, [0.4, -0.8]]]})]},
    // fala 10b - pede desculpa para o roteador
    {seg: 1.71, lugar: 'quarto', cam: cam(1.71, 500, -4, -250, 5), objetos: [{tipo: 'roteador', x: 40, z: 180, s: 1.6, cor: '#ff3b3b'}], atores: [liso(-160, {z: -30, acao: [[0, 'segura']], rosto: [[0, 'triste']], olha: [[0, [0.4, -0.8]]]})]},
    // fala 10c - outro grito, maior
    {seg: 1.71, lugar: 'vila', clima: 'tarde', festa: true, cam: cam(1.71, 980, 10, -305, 7), objetos: [{tipo: 'telao', x: 0, z: -330, y: 130, s: 1.2, texto: 'ACABOU!', cor: '#d8344f'}], atores: [gente(3, -240, 180), gente(8, 0, 230), gente(5, 240, 180), gente(14, 120, 120)], som: [[0.05, 'ff-vitoria', 0.6]]},
    // fala 11a - desce correndo com a pipoca (cenas 10-13 do modelo)
    {seg: 1.85, lugar: 'vila', clima: 'tarde', segue: 'l', cam: cam(1.85, 760, -26, -210, 4), atores: [liso(-520, {x: [[0, -520], [1.9, 300]], arma: 'pipoca', rosto: [[0, 'susto']]})]},
    // fala 11b - um so ria
    {seg: 1.85, lugar: 'vila', clima: 'tarde', cam: cam(1.85, 520, 10, -260, 2), atores: [turma(9, 0, {vira: [[0, -12]], acao: [[0, 'ri']], rosto: [[0, 'feliz']]})], fala: [{s: 0.15, ate: 1.7, de: 't9', texto: 'CÊ NÃO VIU?!'}]},
    // fala 11c - outro com a mao na cabeca
    {seg: 1.85, lugar: 'vila', clima: 'tarde', cam: cam(1.85, 520, -10, -260, 2), atores: [turma(3, 0, {vira: [[0, 12]], acao: [[0, 'cabeca']], rosto: [[0, 'susto']]})], fala: [{s: 0.15, ate: 1.7, de: 't3', texto: 'PERDEU TUDO!'}]},
    // fala 11d - ninguem explica
    {seg: 1.85, lugar: 'vila', clima: 'tarde', cam: cam(1.85, 520, 6, -262, 2), atores: [turma(6, 0, {vira: [[0, 6]], acao: [[0, 'cruza']], rosto: [[0, 'convencido']]})], fala: [{s: 0.15, ate: 1.7, de: 't6', texto: 'CONTO NÃO!'}]},
    // fala 12a - BORDAO 'nem clicou': so legenda grande
    {seg: 1.95, lugar: 'vila', clima: 'tarde', festa: true, cam: cam(1.95, 860, -8, -295, 6), objetos: [{tipo: 'telao', x: 0, z: -330, y: 120, s: 1.15, texto: 'NEM|CLICOU'}], atores: [turma(3, -180, {z: 70, vira: [[0, 16]], acao: [[0, 'aponta']], rosto: [[0, 'feliz']]}), turma(9, 80, {z: 30, vira: [[0, -6]], acao: [[0, 'ri']], rosto: [[0, 'feliz']]})]},
    // fala 12b - repetem de novo, close
    {seg: 1.95, lugar: 'vila', clima: 'tarde', cam: cam(1.95, 500, 8, -262, 2), atores: [turma(14, 0, {vira: [[0, 0]], acao: [[0, 'aponta']], rosto: [[0, 'susto']]})], fala: [{s: 0.15, ate: 1.7, de: 't14', texto: 'NEM CLICOU!'}]},
    // fala 13a - volta para casa, live acabou
    {seg: 2.61, lugar: 'quarto', clima: 'noite', cam: cam(2.61, 600, -6, -265, 3), objetos: [{tipo: 'tv', x: 230, z: -40, s: 1.2, texto: 'FIM'}], atores: [liso(-120, {arma: 'celular', acao: [[0, 'celular']], rosto: [[0, 'triste']]})]},
    // fala 13b - gravacao: lance inteiro, uma vez, com a queda (fato: Thurzin cai)
    {seg: 2.61, lugar: 'morro', clima: 'tarde', cam: cam(2.61, 900, -14, -240, 5), atores: [at('a', 'black', -215, {x: [[0, -215], [1.6, -110]], pulo: [[1.1, 240]], arma: 'ouro'}), at('b', 'thurzin', 200, {acao: [[0.4, 'agacha'], [1.5, 'mira']], arma: 'neon', vida: true})], gelo: [{s: 0.4, x: 90, skin: 'rubro', golpes: [1.3, 1.9], quebra: 2.3}, {s: 0.7, x: -90, skin: 'rubro', golpes: [1.6]}], tiros: [{s: 1.3, de: 'a', em: 'b', erra: true}, {s: 1.9, de: 'b', em: 'a', erra: true}, {s: 2.5, de: 'a', em: 'b', derruba: true, lento: true, dano: 201}]},
    // fala 13c - a galera vai a loucura
    {seg: 2.61, lugar: 'vila', clima: 'tarde', festa: true, cam: cam(2.61, 1000, 6, -305, 7), objetos: [{tipo: 'telao', x: 0, z: -330, y: 120, s: 1.2, texto: 'NEM|CLICOU'}], atores: [gente(3, -260, 190), gente(8, -60, 240), gente(5, 150, 200), gente(14, 320, 160)], som: [[0.05, 'ff-vitoria', 0.6]]},
    // fala 14a - milhoes de views: praca cheia em lembranca
    {seg: 2.76, lugar: 'vila', clima: 'tarde', festa: true, cam: cam(2.76, 1100, -10, -315, 9), objetos: [{tipo: 'telao', x: 0, z: -330, y: 125, s: 1.25, texto: 'X1|AO VIVO', texto2: 'BLACK x THURZIN'}], atores: [gente(3, -280, 210), gente(8, -90, 260), gente(5, 110, 220), gente(10, 300, 180), gente(14, 0, 150)]},
    // fala 14a2 - close no Liso reassistindo no celular
    {seg: 2.21, lugar: 'quarto', clima: 'noite', cam: cam(2.21, 500, 5, -275, 3), atores: [liso(0, {arma: 'celular', acao: [[0, 'celular']], rosto: [[0, 'triste']]})]},
    // fala 14b - volta ao quadro 1: telao na praca vazia, bolinha. Corta.
    {seg: 2.80, lugar: 'vila', clima: 'tarde', cam: [[0, {d: 700, gira: 0, y: -260, sobe: 4}], [2.76, {d: 980, gira: -12, y: -285, sobe: 9}]], objetos: [{tipo: 'telao', x: 0, z: -330, y: 120, s: 1.2, texto: '...', texto2: 'BLACK x THURZIN', cor: '#23233d'}], atores: [liso(0, {z: 120, vira: [[0, 180]], arma: 'pipoca', acao: [[0, 'parado']], rosto: [[0, 'triste']]})]},
  ],
  legendas: TEMPOS_FALAS.map((f) => [f.inicio, f.fim, f.texto] as [number, number, string]),
};
export const DUR_FF30DEZ12H = duracao3(filme12h);
export const FF30Dez12hTravou: React.FC = () => <Filme3D m={filme12h} />;
