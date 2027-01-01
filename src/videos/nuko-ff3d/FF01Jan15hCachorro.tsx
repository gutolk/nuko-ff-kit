/**
 * FF01Jan15hCachorro - Nuko Free Fire 3D, 01/01/2027 as 15h.
 * Roteiro: ff-cachorro-celular.json (13 falas). Vivencia, sem pessoa real:
 * o cachorro do Liso pisa no celular na ultima safe, o boneco anda sozinho
 * e a pisada sem querer salva a partida. Video para mandar (bicho no centro).
 * Quadro 1 = capa: Liso no sofa com o celular e o cachorro com a pata na
 * tela, titulo O CACHORRO / PISOU NO CELULAR. Viradas: ele sobe no colo e
 * pisa no meio da tela (fala 4, ~15 s) e o tiro que era para o Liso
 * pega na parede porque o boneco virou de costas (fala 7, ~34 s).
 * Lance na fala 8 (pata aperta o atirar) com trilha alta curta. Fim =
 * imagem carinhosa: a bolinha jogada e o cachorro correndo atras, sem
 * pedido falado. Verde militar #4b5320 nas placas e no sofa. Sem musica
 * comercial. O kit nao tem peca de cachorro: ele e um ator baixinho marrom
 * (s 0,5) de orelhas (chapeu coelho marrom), acao senta/dorme/aponta.
 */
import React from 'react';
import {ELENCO, TURMA} from '../nuko-ff/cria';
import type {Ator3, Cena3, Filme3F} from './contrato';
import {duracao3, Filme3D} from './Filme3D';

/**
 * TEMPOS ESTIMADOS (a voz real vem depois e o pai reajusta): vozRealS =
 * palavras/2.35 (2 casas); inicio da 1a = 0; fim = inicio + vozRealS/1.18;
 * inicio da proxima = fim anterior + 0.15. O seg das cenas de cada fala soma
 * exatamente (fim-inicio+0.15); a ultima cena fecha no total, 77.89 s
 * estimados (faixa 1:05-1:20). Sem cena GAP. Legendas derivam de
 * TEMPOS_FALAS, texto identico ao roteiro, com *destaque* por fala.
 * TRILHAS: o motor 3D nao toca trilha nem voz; quem junta o audio usa
 * TRILHAS abaixo. So as trilhas ff-*, -20 dB sob a voz, alta so no lance
 * do tiro da fala 8. Nenhuma musica comercial no arquivo.
 */
export const ATEMPO_NARRACAO = 0.95;
export const TEMPOS_FALAS = [
  {n: 1, inicio: 0.00, fim: 2.81, vozRealS: 2.67, texto: "Meu cachorro *pisou no celular* na última safe."},
  {n: 2, inicio: 2.96, fim: 8.59, vozRealS: 5.35, texto: "Eu tava deitado no sofá, de fone, com o squad todo vivo e a *safe fechando*."},
  {n: 3, inicio: 8.74, fim: 12.72, vozRealS: 3.78, texto: "Ele veio com a *bolinha na boca*, pedindo atenção, na hora que eu mirei no último cara."},
  {n: 4, inicio: 12.87, fim: 18.19, vozRealS: 5.05, texto: "Eu falei 'já vai', empurrei ele de leve... e ele subiu no meu colo e *pisou no meio da tela*."},
  {n: 5, inicio: 18.34, fim: 23.41, vozRealS: 4.82, texto: "Meu boneco começou a *andar sozinho*, girando igual bêbado, para fora da safe."},
  {n: 6, inicio: 23.56, fim: 28.61, vozRealS: 4.80, texto: "O squad inteiro gritando no fone: 'volta, Liso, volta!' E eu só falando: '*foi o cachorro, juro!*'"},
  {n: 7, inicio: 28.76, fim: 36.55, vozRealS: 7.40, texto: "Aí o tiro que era para mim pegou na parede, porque meu boneco tinha *virado de costas* sozinho."},
  {n: 8, inicio: 36.70, fim: 40.71, vozRealS: 3.81, texto: "E a *pata dele apertou* o botão de atirar. Acertou o cara sem eu nem mirar."},
  {n: 9, inicio: 40.86, fim: 46.35, vozRealS: 5.21, texto: "A tela escreveu vitória e o squad caiu na risada. Um deles falou: 'esse cachorro *joga melhor que você*.'"},
  {n: 10, inicio: 46.50, fim: 53.40, vozRealS: 6.56, texto: "Eu olhei para ele. Ele *abanando o rabo*, com a bolinha do lado, achando que tinha feito graça."},
  {n: 11, inicio: 53.55, fim: 58.92, vozRealS: 5.10, texto: "Desde esse dia, ele *deita do meu lado* toda partida. Não pede atenção. Só fica ali, torcendo."},
  {n: 12, inicio: 59.07, fim: 63.73, vozRealS: 4.43, texto: "E quando a safe fecha e meu coração acelera, ele encosta a *cabeça na minha perna*."},
  {n: 13, inicio: 63.88, fim: 69.48, vozRealS: 5.32, texto: "A *vitória foi dele*. Eu só segurei o celular. E a bolinha, no fim, eu joguei."},
] as const;
export const TRILHAS = [
  {de: 0.00, ate: 13.59, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "quadro 1, sofa de fone, bolinha na boca"},
  {de: 13.59, ate: 30.07, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: "pisou na tela, boneco sozinho, squad gritando"},
  {de: 30.07, ate: 38.56, trilha: 'ff-x1-batalha', volume: '-20 dB sob a voz', nota: "tiro na parede, pata no botao"},
  {de: 38.56, ate: 41.28, trilha: 'ff-x1-final', volume: 'alta', nota: "o lance: acertou sem mirar"},
  {de: 41.28, ate: 53.45, trilha: 'ff-highlight', volume: '-20 dB sob a voz', nota: "vitoria, squad rindo, abanando o rabo"},
  {de: 53.45, ate: 69.48, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "deita do lado, cabeca na perna, bolinha no fim"},
] as const;

type Extra = Partial<Ator3>;
const at = (id: string, skin: Ator3['skin'], x: number, o: Extra = {}): Ator3 => ({id, skin, x: [[0, x]], vida: false, ...o});
const liso = (x: number, o: Extra = {}) => at('l', ELENCO.liso, x, o);
const amigo = (i: number, x: number, o: Extra = {}) => at(`t${i}`, TURMA[i], x, o);
const rival = (x: number, o: Extra = {}) => at('x', TURMA[11], x, {vida: true, ...o});
const cam = (seg: number, d: number, gira: number, y = -240, sobe = 4): Cena3['cam'] =>
  [[0, {d: d + 90, gira: gira - 7, y: y - 8, sobe: sobe + 2}], [Math.min(0.3, seg), {d, gira, y, sobe}], [seg, {d: d - 45, gira: gira + 6, y: y + 5, sobe}]];

// Cachorro: ator baixinho marrom inteiro, orelhas do chapeu coelho marrom.
const CACHORRO = {pele: '#a9713f', cabelo: '#7a4a26', corte: 'curto' as const, blusa: '#a9713f', manga: '#a9713f', calca: '#8a5a30', sapato: '#7a4a26', chapeu: 'coelho' as const, corChapeu: '#7a4a26'};
const cao = (x: number, o: Extra = {}) => at('c', CACHORRO, x, {s: 0.5, ...o});
const placa = (texto: string, x = 0, z = -80, y = 310, s = 0.9) => ({tipo: 'placa', x, z, y, s, texto, cor: '#4b5320'});

export const filme15h: Filme3F = {
  cenas: [
    // fala 1 - quadro 1/capa: Liso no sofa com o celular, cachorro com a pata na tela, titulo
    {seg: 1.78, lugar: 'vila', clima: 'tarde', cam: cam(1.78, 880, -8, -245, 6), titulo: {ate: 2.6, linhas: [['O CACHORRO'], ['PISOU NO CELULAR', '#ffd23a']]}, objetos: [{tipo: 'sofa', x: -60, z: -90, s: 1.15, cor: '#4b5320'}, placa('ÚLTIMA SAFE', 260, -140, 330, 0.8)], atores: [liso(-190, {acao: [[0, 'segura']], rosto: [[0, 'susto']]}), cao(90, {z: 90, acao: [[0, 'aponta']], rosto: [[0, 'feliz']]})], fala: [{s: 0.4, ate: 2.2, de: 'c', texto: 'AU!'}]},
    // fala 1 - close: a pata do cachorro bem no meio da tela
    {seg: 1.18, lugar: 'vila', clima: 'tarde', cam: cam(1.18, 540, 6, -262, 3), objetos: [placa('CELULAR', -40, -60, 300, 0.95)], atores: [liso(-230, {acao: [[0, 'segura']], rosto: [[0, 'susto']]}), cao(170, {z: 70, acao: [[0, 'aponta']], rosto: [[0, 'feliz']]})]},
    // fala 2 - deitado no sofa, de fone, jogando
    {seg: 2.89, lugar: 'vila', clima: 'tarde', cam: cam(2.89, 780, -10, -250, 5), objetos: [{tipo: 'sofa', x: -40, z: -90, s: 1.15, cor: '#4b5320'}, placa('DE FONE', 300, -120, 320, 0.75)], atores: [liso(-160, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), cao(330, {z: 120, acao: [[0, 'dorme']], rosto: [[0, 'normal']]})]},
    // fala 2 - no jogo: squad todo vivo, safe fechando
    {seg: 2.89, lugar: 'campo', clima: 'tarde', cam: cam(2.89, 860, 10, -248, 5), objetos: [placa('SAFE FECHANDO', 0, -180, 320, 0.9)], atores: [liso(-280, {acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), amigo(4, -60, {z: 50, acao: [[0, 'mira']], arma: 'neon'}), amigo(12, 170, {z: 90, acao: [[0, 'parado']], arma: 'neon'}), rival(430, {z: -140, acao: [[0, 'agacha']], arma: 'neon'})]},
    // fala 3 - o cachorro vem com a bolinha na boca, pedindo atencao
    {seg: 2.07, lugar: 'vila', clima: 'tarde', cam: cam(2.07, 800, -8, -250, 5), objetos: [{tipo: 'sofa', x: -220, z: -90, s: 1.1, cor: '#4b5320'}, {tipo: 'bola', x: 120, z: 110, s: 0.7, cor: '#e5343f'}], atores: [liso(-260, {acao: [[0, 'segura']], rosto: [[0, 'bravo']]}), cao(430, {x: [[0, 430], [2.2, 60]], z: 90, acao: [[0, 'anda']], rosto: [[0, 'feliz']]})]},
    // fala 3 - bem na hora que eu mirei no ultimo cara
    {seg: 2.06, lugar: 'campo', clima: 'tarde', cam: cam(2.06, 720, 12, -254, 4), atores: [liso(-300, {acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), rival(340, {z: -90, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 4 - VIRADA ~15 s: 'ja vai', empurrei de leve e ele subiu no colo
    {seg: 2.73, lugar: 'vila', clima: 'tarde', cam: cam(2.73, 760, -6, -252, 4), objetos: [{tipo: 'sofa', x: -60, z: -90, s: 1.15, cor: '#4b5320'}], atores: [liso(-200, {acao: [[0, 'estende'], [1.2, 'segura']], rosto: [[0, 'susto']]}), cao(260, {x: [[0, 260], [1.6, 40]], z: 90, acao: [[0, 'anda'], [1.6, 'aponta']], rosto: [[0, 'feliz']]})], fala: [{s: 0.2, ate: 1.6, de: 'l', texto: 'JÁ VAI...'}]},
    // fala 4 - a pata pisou no meio da tela
    {seg: 2.74, lugar: 'vila', clima: 'tarde', cam: cam(2.74, 520, 8, -264, 3), objetos: [placa('PISOU!', 40, -70, 310, 1.0)], atores: [liso(-240, {acao: [[0, 'segura']], rosto: [[0, 'susto']]}), cao(150, {z: 80, acao: [[0, 'aponta']], rosto: [[0, 'feliz']]})]},
    // fala 5 - meu boneco andando sozinho, girando igual bebado
    {seg: 2.62, lugar: 'campo', clima: 'tarde', cam: cam(2.62, 780, -12, -250, 5), atores: [liso(-320, {x: [[0, -320], [2.2, 60]], vira: [[0, 0], [1.1, 140], [2.2, 260]], acao: [[0, 'anda']], arma: 'ouro', rosto: [[0, 'susto']]}), amigo(4, 300, {z: 60, acao: [[0, 'aponta']], rosto: [[0, 'susto']]})]},
    // fala 5 - direto para fora da safe
    {seg: 2.60, lugar: 'morro', clima: 'tarde', cam: cam(2.60, 820, 10, -248, 5), objetos: [placa('FORA DA SAFE', 120, -160, 320, 0.9)], atores: [liso(-140, {x: [[0, -140], [2.0, 220]], vira: [[0, 90]], acao: [[0, 'anda']], arma: 'ouro', rosto: [[0, 'susto']]}), rival(460, {z: -120, acao: [[0, 'mira']], arma: 'neon'})]},
    // fala 6 - o squad inteiro gritando no fone
    {seg: 2.60, lugar: 'campo', clima: 'tarde', cam: cam(2.60, 840, -8, -250, 5), atores: [amigo(4, -300, {acao: [[0, 'aponta']], rosto: [[0, 'susto']]}), amigo(12, -80, {z: 60, acao: [[0, 'aponta']], rosto: [[0, 'susto']]}), liso(260, {x: [[0, 260], [2.2, 420]], vira: [[0, 90]], acao: [[0, 'anda']], arma: 'ouro'})], fala: [{s: 0.2, ate: 2.0, de: 't4', texto: 'VOLTA, LISO!'}, {s: 1.0, ate: 2.6, de: 't12', texto: 'VOLTA!'}]},
    // fala 6 - e eu so falando: foi o cachorro, juro
    {seg: 2.60, lugar: 'vila', clima: 'tarde', cam: cam(2.60, 700, 8, -256, 4), objetos: [{tipo: 'sofa', x: -80, z: -90, s: 1.15, cor: '#4b5320'}], atores: [liso(-220, {acao: [[0, 'segura']], rosto: [[0, 'susto']]}), cao(120, {z: 90, acao: [[0, 'senta']], rosto: [[0, 'feliz']]})], fala: [{s: 0.3, ate: 2.4, de: 'l', texto: 'FOI O CACHORRO, JURO!'}]},
    // fala 7 - VIRADA ~35 s: o tiro que era para mim pegou na parede
    {seg: 3.97, lugar: 'campo', clima: 'tarde', cam: cam(3.97, 800, -14, -250, 5), objetos: [placa('PEGUEI NA PAREDE', 0, -200, 320, 0.85)], atores: [liso(-260, {vira: [[0, 180]], acao: [[0, 'anda']], arma: 'ouro', rosto: [[0, 'susto']]}), rival(360, {z: -80, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})], tiros: [{s: 0.7, de: 'x', em: 'l', erra: true}, {s: 1.5, de: 'x', em: 'l', erra: true}]},
    // fala 7 - meu boneco tinha virado de costas sozinho
    {seg: 3.97, lugar: 'campo', clima: 'tarde', cam: cam(3.97, 640, 12, -258, 3), atores: [liso(-120, {vira: [[0, 180]], acao: [[0, 'parado']], arma: 'ouro', rosto: [[0, 'susto']]}), rival(380, {z: -110, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'susto']]})]},
    // fala 8 - a pata dele apertou o botao de atirar
    {seg: 2.08, lugar: 'vila', clima: 'tarde', cam: cam(2.08, 540, -6, -264, 3), objetos: [placa('ATIRAR', 60, -70, 310, 1.0)], atores: [liso(-240, {acao: [[0, 'segura']], rosto: [[0, 'susto']]}), cao(160, {z: 80, acao: [[0, 'aponta']], rosto: [[0, 'feliz']]})]},
    // fala 8 - O LANCE: acertou o cara sem eu nem mirar (trilha alta curta)
    {seg: 2.08, lugar: 'morro', clima: 'tarde', cam: cam(2.08, 780, 14, -252, 5), atores: [liso(-300, {vira: [[0, 180], [0.8, 60]], acao: [[0, 'mira'], [1.6, 'comemora']], arma: 'ouro', rosto: [[0, 'susto']]}), rival(330, {z: -60, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'susto']]})], tiros: [{s: 1.0, de: 'l', em: 'x', derruba: true, lento: true, dano: 188}]},
    // fala 9 - a tela escreveu vitoria e o squad caiu na risada
    {seg: 2.81, lugar: 'campo', clima: 'tarde', cam: cam(2.81, 880, -8, -248, 6), objetos: [placa('VITÓRIA', 0, -140, 320, 1.15)], atores: [liso(-300, {acao: [[0, 'comemora']], arma: 'ouro', rosto: [[0, 'feliz']]}), amigo(4, -80, {z: 50, acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), amigo(12, 150, {z: 90, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})], som: [[0.2, 'ff-vitoria', 0.55]]},
    // fala 9 - esse cachorro joga melhor que voce
    {seg: 2.82, lugar: 'campo', clima: 'tarde', cam: cam(2.82, 760, 10, -254, 4), atores: [amigo(4, -280, {acao: [[0, 'aponta']], rosto: [[0, 'feliz']]}), liso(40, {acao: [[0, 'parado']], arma: 'ouro', rosto: [[0, 'susto']]}), amigo(12, 300, {z: 60, acao: [[0, 'ri']], rosto: [[0, 'feliz']]})], fala: [{s: 0.3, ate: 2.6, de: 't4', texto: 'ESSE CACHORRO JOGA MELHOR!'}]},
    // fala 10 - eu olhei para ele, abanando o rabo, bolinha do lado
    {seg: 3.52, lugar: 'vila', clima: 'tarde', cam: cam(3.52, 720, -10, -254, 4), objetos: [{tipo: 'sofa', x: -120, z: -90, s: 1.15, cor: '#4b5320'}, {tipo: 'bola', x: 240, z: 120, s: 0.7, cor: '#e5343f'}], atores: [liso(-260, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), cao(90, {z: 90, acao: [[0, 'senta']], rosto: [[0, 'feliz']]})]},
    // fala 10 - achando que tinha feito graca
    {seg: 3.54, lugar: 'vila', clima: 'tarde', cam: cam(3.54, 580, 8, -260, 3), objetos: [placa('FEZ GRAÇA?', 80, -90, 320, 0.9)], atores: [cao(-80, {z: 60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), liso(260, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]})]},
    // fala 11 - desde esse dia ele deita do meu lado toda partida
    {seg: 2.77, lugar: 'vila', clima: 'tarde', cam: cam(2.77, 800, -8, -250, 5), objetos: [{tipo: 'sofa', x: -60, z: -90, s: 1.15, cor: '#4b5320'}], atores: [liso(-200, {acao: [[0, 'segura']], rosto: [[0, 'normal']]}), cao(140, {z: 100, acao: [[0, 'dorme']], rosto: [[0, 'normal']]})]},
    // fala 11 - nao pede atencao, so fica ali torcendo
    {seg: 2.75, lugar: 'campo', clima: 'tarde', cam: cam(2.75, 820, 10, -250, 5), objetos: [placa('TORCENDO', 220, -160, 320, 0.85)], atores: [liso(-280, {acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), amigo(4, -40, {z: 50, acao: [[0, 'mira']], arma: 'neon'}), amigo(12, 190, {z: 90, acao: [[0, 'parado']], arma: 'neon'})]},
    // fala 12 - quando a safe fecha e meu coracao acelera
    {seg: 2.41, lugar: 'morro', clima: 'tarde', cam: cam(2.41, 800, -12, -250, 5), objetos: [placa('ÚLTIMA SAFE', 0, -180, 320, 0.95)], atores: [liso(-280, {acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'susto']]}), rival(350, {z: -80, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})]},
    // fala 12 - ele encosta a cabeca na minha perna
    {seg: 2.40, lugar: 'vila', clima: 'tarde', cam: cam(2.40, 660, 8, -258, 3), objetos: [{tipo: 'sofa', x: -80, z: -90, s: 1.15, cor: '#4b5320'}], atores: [liso(-220, {acao: [[0, 'segura']], rosto: [[0, 'feliz']]}), cao(60, {z: 90, acao: [[0, 'senta']], rosto: [[0, 'normal']]})]},
    // fala 13 - a vitoria foi dele, eu so segurei o celular
    {seg: 2.79, lugar: 'vila', clima: 'tarde', cam: cam(2.79, 840, -8, -248, 5), objetos: [placa('A VITÓRIA FOI DELE', 0, -140, 320, 0.95)], atores: [liso(-260, {acao: [[0, 'segura']], rosto: [[0, 'feliz']]}), cao(80, {z: 80, acao: [[0, 'senta']], rosto: [[0, 'feliz']]})]},
    // fala 13 - imagem final: a bolinha, no fim, eu joguei - ele corre atras, corta no movimento
    {seg: 2.81, lugar: 'vila', clima: 'tarde', cam: cam(2.81, 860, 6, -250, 6), objetos: [{tipo: 'bola', x: 380, z: 110, s: 0.75, cor: '#e5343f'}], atores: [liso(-320, {acao: [[0, 'estende'], [1.0, 'ri']], rosto: [[0, 'feliz']]}), cao(-60, {x: [[0, -60], [2.6, 300]], z: 90, acao: [[0, 'anda']], rosto: [[0, 'feliz']]})]},
  ],
  legendas: TEMPOS_FALAS.map((f) => [f.inicio, f.fim, f.texto] as [number, number, string]),
};
export const DUR_FF01JAN15H = duracao3(filme15h);
export const FF01Jan15hCachorro: React.FC = () => <Filme3D m={filme15h} />;
