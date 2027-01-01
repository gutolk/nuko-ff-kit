/**
 * FF01Jan19hPao - Nuko Free Fire 3D, 01/01/2027 as 19h (aposta do dia e
 * video para mandar: mae no centro). Roteiro: ff-comprar-pao.json
 * (13 falas, so o Liso narrando; a mae e citada na narracao, sem voz
 * separada). Vivencia, sem pessoa real.
 * Quadro 1 = capa: tiroteio na praca (vila) e, no meio, o Liso de chinelo
 * abracado a um saco de pao, titulo FUI COMPRAR PAO. O kit nao tem peca
 * de saco de pao nem de chinelo: o saco e uma bola cor de pao no peito
 * dele + placa PAO; o chinelo fica no sapato do elenco (conferir no
 * render). Dois lugares principais: o jogo (campo) e a padaria/rua
 * (vila, placa PADARIA e fila); a mae aparece na vila.
 * Viradas: ele esconde o boneco e sai correndo (fala 4, ~12-18 s); na
 * volta so falta um rival procurando o boneco (fala 8, ~35 s). O rival
 * procura fora da zona e cai para o gas; o boneco fica dentro, atras da
 * pedra. Fim e imagem: a mae segurando o saco, placa E O LEITE?, o Liso
 * de susto ao lado - sem pedido falado alem da ultima fala do roteiro.
 */
import React from 'react';
import {ELENCO, TURMA} from '../nuko-ff/cria';
import type {Ator3, Cena3, Filme3F} from './contrato';
import {duracao3, Filme3D} from './Filme3D';

/**
 * TEMPOS ESTIMADOS (a voz real vem depois e o pai reajusta): vozRealS =
 * palavras/2.35 (2 casas); inicio da 1a = 0; fim = inicio + vozRealS/1.18;
 * inicio da proxima = fim anterior + 0.15. Total estimado: 75.02 s
 * (alvo 1:05-1:20). O seg das cenas de cada fala soma (fim-inicio+0.15);
 * a ultima fala fecha no total, sem cena GAP. Legendas derivam de
 * TEMPOS_FALAS e o motor as divide palavra por palavra.
 * TRILHAS: o motor 3D nao toca trilha nem voz; quem junta o audio usa
 * TRILHAS abaixo. So as 6 trilhas ff-*; nenhuma musica comercial no arquivo.
 */
export const ATEMPO_NARRACAO = 0.98;
export const TEMPOS_FALAS = [
  {n: 1, inicio: 0.00, fim: 2.78, vozRealS: 2.72, texto: "Saí para comprar *pão no meio da partida*."},
  {n: 2, inicio: 2.93, fim: 4.87, vozRealS: 1.91, texto: "*Faltavam dez vivos*, e minha mãe chamou."},
  {n: 3, inicio: 5.02, fim: 10.58, vozRealS: 5.44, texto: "Ela falou: *compra pão, que acabou*. Eu olhei para a tela. Dez vivos. Ela olhou para mim. *Pão*."},
  {n: 4, inicio: 10.73, fim: 16.84, vozRealS: 5.99, texto: "Escondi meu boneco *atrás de uma pedra*, bem no meio da zona, e saí de *chinelo correndo*."},
  {n: 5, inicio: 16.99, fim: 22.00, vozRealS: 4.91, texto: "Na padaria tinha *fila*. Fila de verdade, com gente escolhendo bolo como se fosse prova."},
  {n: 6, inicio: 22.15, fim: 25.09, vozRealS: 2.88, texto: "Na minha cabeça, a contagem descia sozinha: *nove vivos, oito vivos, sete vivos*..."},
  {n: 7, inicio: 25.24, fim: 30.52, vozRealS: 5.18, texto: "A moça da frente pediu *dez pães*. Dez. Eu quase contei junto, achando que era o *placar*."},
  {n: 8, inicio: 30.67, fim: 37.12, vozRealS: 6.32, texto: "Eu voltei correndo, *abraçado no saco*, e na tela só faltava *um rival* procurando meu boneco."},
  {n: 9, inicio: 37.27, fim: 45.62, vozRealS: 8.18, texto: "Ele passou do meu lado *duas vezes*. Duas. Meu boneco paradinho atrás da pedra, *sem respirar* nem uma vez."},
  {n: 10, inicio: 45.77, fim: 49.40, vozRealS: 3.56, texto: "Aí o *gás começou a fechar*, bem devagar. Ele estava *fora da zona*. Meu boneco, dentro, escondidinho."},
  {n: 11, inicio: 49.55, fim: 56.52, vozRealS: 6.83, texto: "Ele correu, pulou, *atirou para todo lado*, sem me achar. E *caiu para o gás*, do ladinho da minha pedra."},
  {n: 12, inicio: 56.67, fim: 64.29, vozRealS: 7.47, texto: "Eu *ganhei a partida sem dar um tiro*. Só com um saco de *pão quente* da padaria no colo."},
  {n: 13, inicio: 64.44, fim: 69.45, vozRealS: 4.91, texto: "Entreguei o pão para minha mãe, todo orgulhoso. Ela olhou o saco e falou: *e o leite?*"},
] as const;
export const TRILHAS = [
  {de: 0.00, ate: 11.29, trilha: 'ff-x1-batalha', volume: '-20 dB sob a voz', nota: "quadro 1 tiroteio na praca, dez vivos, mae chama e manda comprar pao"},
  {de: 11.44, ate: 22.25, trilha: 'ff-highlight', volume: '-20 dB sob a voz', nota: "esconde o boneco atras da pedra, sai de chinelo, fila da padaria"},
  {de: 22.40, ate: 32.55, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: "contagem de vivos na cabeca; moca pede dez paes"},
  {de: 32.68, ate: 44.52, trilha: 'ff-x1-final', volume: '-20 dB sob a voz', nota: "volta abracado no saco; um rival procurando, passa duas vezes"},
  {de: 44.66, ate: 50.34, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: "gas fechando; rival fora da zona, boneco dentro"},
  {de: 50.47, ate: 57.14, trilha: 'ff-x1-batalha', volume: '-20 dB sob a voz', nota: "rival atira para todo lado e cai para o gas"},
  {de: 57.28, ate: 69.45, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "vitoria sem dar um tiro; entrega o pao e a mae pede o leite"},
] as const;

type Extra = Partial<Ator3>;
const at = (id: string, skin: Ator3['skin'], x: number, o: Extra = {}): Ator3 => ({id, skin, x: [[0, x]], vida: false, ...o});
const liso = (x: number, o: Extra = {}) => at('l', ELENCO.liso, x, o);
// Boneco do Liso dentro do jogo: mesma skin, outro id, para aparecer junto do Liso de verdade.
const boneco = (x: number, o: Extra = {}) => at('b', ELENCO.liso, x, o);
const turma = (i: number, x: number, o: Extra = {}) => at(`t${i}`, TURMA[i], x, o);
const cam = (seg: number, d: number, gira: number, y = -240, sobe = 4): Cena3['cam'] =>
  [[0, {d: d + 90, gira: gira - 7, y: y - 8, sobe: sobe + 2}], [Math.min(0.3, seg), {d, gira, y, sobe}], [seg, {d: d - 45, gira: gira + 6, y: y + 5, sobe}]];
const gente = (i: number, x: number, z: number, acao: 'festa' | 'parado' = 'parado') =>
  at(`t${i}`, TURMA[i], x, {z, vira: [[0, 180 - x / 14]], acao: [[0, acao]]});

// Mae do Liso: roupa de casa (mesma skin do carregador), sem vassoura aqui.
const MAE = {pele: '#b97a52', cabelo: '#2e2320', corte: 'curto' as const, blusa: '#c25e7a', manga: '#c25e7a', calca: '#4a4a6b', sapato: '#8a5a3a'};
const mae = (x: number, o: Extra = {}) => at('m', MAE, x, o);
// Rival que procura o boneco: skin da turma, arma neon, so lance (sem pessoa real).
const rival = (x: number, o: Extra = {}) => at('r', TURMA[11], x, {arma: 'neon', ...o});

const placa = (texto: string, x = 0, z = 120, y = 300, s = 0.6) =>
  ({tipo: 'placa', x, z, y, s, texto, cor: '#4b5320'});
// Pedra onde o boneco se esconde: cone cinza grande (kit nao tem pedra).
const pedra = (x: number) => ({tipo: 'cone', x, z: -40, s: 1.8, cor: '#8a8f98'});
// Saco de pao: bola cor de pao no peito de quem abraca (kit nao tem saco).
const saco = (x: number) => ({tipo: 'bola', x, z: 60, y: 300, s: 0.55, cor: '#d9a05b'});

export const filme19h: Filme3F = {
  cenas: [
    // fala 1a - QUADRO 1/CAPA: tiroteio na praca e, no meio, o Liso de chinelo abracado no saco de pao
    {seg: 1.46, lugar: 'vila', clima: 'tarde', cam: cam(1.46, 900, -8, -245, 6), titulo: {ate: 1.65, linhas: [['FUI COMPRAR'], ['PÃO', '#ffd23a']]}, objetos: [saco(0), placa('PÃO', 0, 110, 430, 0.5)], atores: [turma(4, -340, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]}), liso(0, {acao: [[0, 'segura']], rosto: [[0, 'susto']]}), turma(7, 340, {z: -90, acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]})], tiros: [{s: 0.7, de: 't4', em: 't7', erra: true}]},
    // fala 1b - mesmo quadro, titulo continua; bala passa do outro lado do saco
    {seg: 1.47, lugar: 'vila', clima: 'tarde', cam: cam(1.47, 800, 6, -250, 5), titulo: {ate: 1.55, linhas: [['FUI COMPRAR'], ['PÃO', '#ffd23a']]}, objetos: [saco(-40), placa('PÃO', -40, 110, 430, 0.5)], atores: [turma(7, 320, {z: -80, acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), liso(-40, {acao: [[0, 'segura']], rosto: [[0, 'susto']]}), turma(4, -360, {z: -100, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})], tiros: [{s: 0.6, de: 't7', em: 't4', erra: true}]},
    // fala 2a - faltavam dez vivos: placa 10 VIVOS, bala passa ao lado do pao (3-6 s)
    {seg: 1.04, lugar: 'vila', clima: 'tarde', cam: cam(1.04, 700, -10, -255, 4), objetos: [saco(0), placa('10 VIVOS', 0, 130, 440, 0.65)], atores: [liso(0, {acao: [[0, 'segura']], rosto: [[0, 'susto']]}), turma(4, -330, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})], tiros: [{s: 0.5, de: 't4', em: 'l', erra: true}]},
    // fala 2b - e minha mae chamou: mae na porta apontando, Liso olha para tras
    {seg: 1.06, lugar: 'vila', clima: 'tarde', cam: cam(1.06, 780, 10, -250, 5), objetos: [placa('LISO!', 240, 120, 420, 0.6)], atores: [liso(-180, {vira: [[0, 60]], rosto: [[0, 'susto']]}), mae(240, {vira: [[0, -60]], acao: [[0, 'aponta']], rosto: [[0, 'bravo']]})], fala: [{s: 0.3, ate: 1.3, de: 'm', texto: 'LISO!'}]},
    // fala 3a - ela falou: compra pao, que acabou (mae citada, placa da ordem)
    {seg: 1.89, lugar: 'vila', clima: 'tarde', cam: cam(1.89, 720, -8, -252, 4), objetos: [placa('COMPRA PÃO', 120, 130, 430, 0.7)], atores: [mae(120, {vira: [[0, -50]], acao: [[0, 'aponta']], rosto: [[0, 'normal']]}), liso(-220, {arma: 'controle', rosto: [[0, 'susto']]})]},
    // fala 3b - eu olhei para a tela: dez vivos (jogo, boneco no meio da zona)
    {seg: 1.89, lugar: 'campo', clima: 'tarde', cam: cam(1.89, 820, 10, -248, 5), objetos: [placa('10 VIVOS', 0, 130, 430, 0.7), placa('ZONA', 300, -150, 270, 0.75)], atores: [boneco(-120, {arma: 'ouro', rosto: [[0, 'susto']]}), turma(4, 260, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 3c - ela olhou para mim. Pao. (close na mae, ordem sem discussao)
    {seg: 1.92, lugar: 'vila', clima: 'tarde', cam: cam(1.92, 560, -6, -262, 3), objetos: [placa('PÃO.', 60, 110, 430, 0.8)], atores: [mae(60, {vira: [[0, -40]], acao: [[0, 'aponta']], rosto: [[0, 'normal']]}), liso(-300, {z: 60, arma: 'controle', rosto: [[0, 'triste']]})]},
    // fala 4a - VIRADA: escondi meu boneco atras de uma pedra, bem no meio da zona
    {seg: 2.08, lugar: 'campo', clima: 'tarde', cam: cam(2.08, 780, -12, -250, 5), objetos: [pedra(60), placa('ZONA', 320, -150, 270, 0.75)], atores: [boneco(-60, {x: [[0, -160], [1.6, -20]], acao: [[0, 'anda'], [1.7, 'agacha']], rosto: [[0, 'susto']]})]},
    // fala 4b - boneco paradinho atras da pedra, so a cabeca aparecendo
    {seg: 2.08, lugar: 'campo', clima: 'tarde', cam: cam(2.08, 640, 8, -258, 3), objetos: [pedra(40), placa('ESCONDIDO', 40, 120, 430, 0.55)], atores: [boneco(-40, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]})]},
    // fala 4c - e sai de chinelo correndo (rua da padaria, camera segue)
    {seg: 2.10, lugar: 'vila', clima: 'tarde', segue: 'l', cam: cam(2.10, 800, -20, -235, 4), objetos: [placa('PADARIA', 380, -160, 300, 0.9)], atores: [liso(-420, {x: [[0, -420], [1.9, 300]], acao: [[0, 'anda']], rosto: [[0, 'susto']]})]},
    // fala 5a - na padaria tinha fila: fila na frente do balcao (placa PADARIA)
    {seg: 1.71, lugar: 'vila', clima: 'tarde', cam: cam(1.71, 880, -8, -245, 6), objetos: [placa('PADARIA', 0, -220, 320, 1.1)], atores: [gente(12, -330, -60), gente(7, -170, -40), gente(10, 0, -20), liso(190, {rosto: [[0, 'susto']]}), gente(4, 350, -70)]},
    // fala 5b - fila de verdade: gente escolhendo bolo como se fosse prova
    {seg: 1.71, lugar: 'vila', clima: 'tarde', cam: cam(1.71, 700, 10, -252, 4), objetos: [placa('BOLO?', -120, 120, 420, 0.6)], atores: [turma(12, -120, {acao: [[0, 'aponta']], rosto: [[0, 'normal']]}), turma(7, 140, {acao: [[0, 'aponta']], rosto: [[0, 'normal']]}), liso(330, {z: -60, rosto: [[0, 'triste']]})]},
    // fala 5c - Liso no fim da fila, olhando para a tela que nao esta la
    {seg: 1.74, lugar: 'vila', clima: 'tarde', cam: cam(1.74, 600, -6, -260, 3), objetos: [placa('FILA', 170, 100, 420, 0.6)], atores: [liso(-60, {acao: [[0, 'cabeca']], rosto: [[0, 'susto']]}), gente(10, 260, -80)]},
    // fala 6a - contagem na cabeca: nove vivos (corte para o jogo)
    {seg: 1.03, lugar: 'campo', clima: 'tarde', cam: cam(1.03, 760, -10, -250, 5), objetos: [pedra(40), placa('9 VIVOS', 0, 130, 440, 0.7)], atores: [boneco(-40, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), turma(4, 320, {z: -100, acao: [[0, 'mira']], arma: 'neon'})]},
    // fala 6b - oito vivos (corte para a fila, Liso contando junto)
    {seg: 1.03, lugar: 'vila', clima: 'tarde', cam: cam(1.03, 680, 8, -255, 4), objetos: [placa('8 VIVOS', 0, 130, 440, 0.7)], atores: [liso(-80, {acao: [[0, 'aponta']], rosto: [[0, 'susto']]}), gente(12, 220, -60), gente(7, 360, -90)]},
    // fala 6c - sete vivos (jogo de novo, boneco intacto atras da pedra)
    {seg: 1.03, lugar: 'campo', clima: 'tarde', cam: cam(1.03, 700, -6, -255, 4), objetos: [pedra(60), placa('7 VIVOS', 0, 130, 440, 0.7)], atores: [boneco(-20, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]})]},
    // fala 7a - a moca da frente pediu dez paes (placa 10 PAES no balcao)
    {seg: 1.81, lugar: 'vila', clima: 'tarde', cam: cam(1.81, 760, -10, -250, 5), objetos: [placa('PADARIA', 300, -220, 320, 0.9), placa('10 PÃES', -60, 130, 430, 0.7)], atores: [turma(12, -60, {acao: [[0, 'aponta']], rosto: [[0, 'feliz']]}), liso(230, {rosto: [[0, 'susto']]})]},
    // fala 7b - dez. (close no Liso contando nos dedos, achando que e o placar)
    {seg: 1.81, lugar: 'vila', clima: 'tarde', cam: cam(1.81, 540, 8, -264, 3), objetos: [placa('DEZ?', 150, 110, 420, 0.65)], atores: [liso(-60, {acao: [[0, 'aponta']], rosto: [[0, 'susto']]})]},
    // fala 7c - quase contei junto: placa PLACAR sobre a fila
    {seg: 1.82, lugar: 'vila', clima: 'tarde', cam: cam(1.82, 820, 0, -248, 5), objetos: [placa('PLACAR?', 0, 140, 440, 0.7)], atores: [gente(12, -300, -60), gente(7, -140, -40), liso(120, {acao: [[0, 'aponta']], rosto: [[0, 'susto']]}), gente(10, 330, -80)]},
    // fala 8a - VIRADA: voltei correndo, abracado no saco (camera segue)
    {seg: 2.19, lugar: 'vila', clima: 'tarde', segue: 'l', cam: cam(2.19, 800, -20, -235, 4), objetos: [saco(0)], atores: [liso(-420, {x: [[0, -420], [1.8, 280]], acao: [[0, 'anda']], rosto: [[0, 'susto']]})]},
    // fala 8b - na tela so faltava um rival procurando meu boneco (placa FALTA 1)
    {seg: 2.19, lugar: 'campo', clima: 'tarde', cam: cam(2.19, 840, 10, -248, 5), objetos: [pedra(-180), placa('FALTA 1', 120, 140, 440, 0.7)], atores: [boneco(-260, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(300, {vira: [[0, -70]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})]},
    // fala 8c - rival vasculhando a zona, boneco escondido no canto do quadro
    {seg: 2.22, lugar: 'campo', clima: 'tarde', cam: cam(2.22, 780, -12, -250, 5), objetos: [pedra(-320)], atores: [boneco(-390, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(120, {x: [[0, 320], [1.8, -60]], acao: [[0, 'anda']], rosto: [[0, 'bravo']]})]},
    // fala 9a - ele passou do meu lado (primeira vez, bem perto da pedra)
    {seg: 2.83, lugar: 'campo', clima: 'tarde', cam: cam(2.83, 800, -10, -250, 5), objetos: [pedra(0), placa('1ª VEZ', 200, 130, 430, 0.55)], atores: [boneco(-80, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(380, {x: [[0, 380], [2.1, -300]], z: -110, acao: [[0, 'anda']], rosto: [[0, 'bravo']]})]},
    // fala 9b - duas vezes: ele volta pelo mesmo caminho, sem ver nada
    {seg: 2.82, lugar: 'campo', clima: 'tarde', cam: cam(2.82, 800, 10, -250, 5), objetos: [pedra(0), placa('2ª VEZ', -200, 130, 430, 0.55)], atores: [boneco(-80, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(-380, {x: [[0, -380], [2.1, 320]], z: -120, acao: [[0, 'anda']], rosto: [[0, 'bravo']]})]},
    // fala 9c - meu boneco paradinho atras da pedra, sem respirar nem uma vez
    {seg: 2.85, lugar: 'campo', clima: 'tarde', cam: cam(2.85, 560, -6, -262, 3), objetos: [pedra(60)], atores: [boneco(-20, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]})]},
    // fala 10a - ai o gas comecou a fechar, bem devagar (placa GAS)
    {seg: 1.25, lugar: 'campo', clima: 'tarde', cam: cam(1.25, 860, -10, -246, 6), objetos: [pedra(-160), placa('GÁS', 260, 140, 430, 0.75)], atores: [boneco(-240, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(320, {z: -110, acao: [[0, 'mira']], rosto: [[0, 'bravo']]})]},
    // fala 10b - ele estava fora da zona (rival longe da placa ZONA)
    {seg: 1.25, lugar: 'campo', clima: 'tarde', cam: cam(1.25, 820, 10, -248, 5), objetos: [placa('ZONA', -300, -150, 280, 0.8), placa('FORA', 240, 130, 430, 0.6)], atores: [rival(240, {vira: [[0, -60]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})]},
    // fala 10c - meu boneco, dentro, escondidinho (placa DENTRO na pedra)
    {seg: 1.28, lugar: 'campo', clima: 'tarde', cam: cam(1.28, 640, -6, -258, 3), objetos: [pedra(40), placa('DENTRO', 40, 130, 440, 0.6)], atores: [boneco(-40, {acao: [[0, 'agacha']], rosto: [[0, 'feliz']]})]},
    // fala 11a - ele correu, pulou (rival desesperado procurando a zona)
    {seg: 2.37, lugar: 'campo', clima: 'tarde', segue: 'r', cam: cam(2.37, 800, -20, -238, 4), objetos: [placa('GÁS', 340, -160, 300, 0.8)], atores: [rival(-420, {x: [[0, -420], [2.2, 260]], acao: [[0, 'anda']], rosto: [[0, 'bravo']]})]},
    // fala 11b - atirou para todo lado, sem me achar (tiros errando a pedra)
    {seg: 2.37, lugar: 'campo', clima: 'tarde', cam: cam(2.37, 820, 10, -248, 5), objetos: [pedra(-220)], atores: [boneco(-300, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), rival(260, {vira: [[0, -70]], acao: [[0, 'mira']], rosto: [[0, 'bravo']]})], tiros: [{s: 0.6, de: 'r', em: 'b', erra: true}, {s: 1.4, de: 'r', em: 'b', erra: true}]},
    // fala 11c - e caiu para o gas, do ladinho da minha pedra
    {seg: 2.38, lugar: 'campo', clima: 'tarde', cam: cam(2.38, 760, -8, -252, 4), objetos: [pedra(-60), placa('GÁS', 240, 130, 430, 0.7)], atores: [boneco(-140, {acao: [[0, 'agacha'], [1.8, 'parado']], rosto: [[0, 'susto'], [1.8, 'feliz']]}), rival(220, {acao: [[0.8, 'caido']], rosto: [[0, 'bravo'], [0.8, 'triste']]})]},
    // fala 12a - ganhei a partida sem dar um tiro: placa VITORIA, boneco comemora
    {seg: 2.59, lugar: 'campo', clima: 'tarde', cam: cam(2.59, 860, -10, -245, 6), objetos: [pedra(220), placa('VITÓRIA', 0, -300, 260, 1.3)], atores: [boneco(-120, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), rival(300, {z: -90, acao: [[0, 'caido']], rosto: [[0, 'triste']]})]},
    // fala 12b - so com um saco de pao quente da padaria no colo (Liso sentado)
    {seg: 2.58, lugar: 'vila', clima: 'tarde', cam: cam(2.58, 680, 8, -255, 4), objetos: [saco(-40), placa('PÃO QUENTE', -40, 120, 440, 0.6)], atores: [liso(-40, {acao: [[0, 'senta']], rosto: [[0, 'feliz']]})]},
    // fala 12c - os dois lados da vitoria: boneco comemorando e Liso com o saco
    {seg: 2.60, lugar: 'vila', clima: 'tarde', cam: cam(2.60, 840, 0, -248, 5), objetos: [saco(190), placa('SEM TIRO', 0, 140, 440, 0.65)], atores: [boneco(-220, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), liso(190, {acao: [[0, 'segura']], rosto: [[0, 'feliz']]})]},
    // fala 13a - entreguei o pao para minha mae, todo orgulhoso
    {seg: 1.66, lugar: 'vila', clima: 'tarde', cam: cam(1.66, 780, -8, -250, 5), objetos: [saco(0)], atores: [liso(-190, {acao: [[0, 'estende']], rosto: [[0, 'feliz']]}), mae(190, {vira: [[0, -60]], acao: [[0, 'segura']], rosto: [[0, 'normal']]})]},
    // fala 13b - ela olhou o saco (close na mae com o saco na mao)
    {seg: 1.66, lugar: 'vila', clima: 'tarde', cam: cam(1.66, 580, 8, -262, 3), objetos: [saco(80)], atores: [mae(80, {vira: [[0, -40]], acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(-280, {z: 60, rosto: [[0, 'feliz']]})]},
    // fala 13c - FIM E IMAGEM: mae segurando o saco, placa E O LEITE?, Liso de susto
    {seg: 1.69, lugar: 'vila', clima: 'tarde', cam: cam(1.69, 760, -6, -252, 4), objetos: [saco(150), placa('E O LEITE?', 0, 140, 450, 0.8)], atores: [mae(150, {vira: [[0, -50]], acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(-210, {acao: [[0, 'cabeca']], rosto: [[0, 'susto']]})], fala: [{s: 0.6, ate: 2.05, de: 'm', texto: 'E O LEITE?'}]},
  ],
  legendas: TEMPOS_FALAS.map((f) => [f.inicio, f.fim, f.texto] as [number, number, string]),
};
export const DUR_FF01JAN19H = duracao3(filme19h);
export const FF01Jan19hPao: React.FC = () => <Filme3D m={filme19h} />;
