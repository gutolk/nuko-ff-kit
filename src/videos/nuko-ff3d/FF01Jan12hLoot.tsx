/**
 * FF01Jan12hLoot - Nuko Free Fire 3D, 01/01/2027 as 12h.
 * Roteiro: ff-loot-fora-da-zona.json (13 falas, so Liso, 197 palavras).
 * Vivencia de quem jogava, sem pessoa real: nao anunciar como caso
 * documentado, sem rosto/foto/escudo de jogador, sem musica comercial
 * e sem bordao com audio real (so legenda). Verde militar #4b5320 nas
 * placas. Quadro 1 = capa: Liso agachado sobre o loot dourado, placa
 * da safe longe atras, titulo LOOT PERFEITO / ZONA ERRADA ate 2.6 s.
 * Viradas: o gas fecha na cara dele (fala 4, ~13 s) e o kit pego por
 * ganancia vira o que salva (fala 8, ~36 s), nos tempos estimados
 * abaixo; reajustar com a voz real. Final diferente dos outros do
 * dia: ele NAO perde o lance por bobeira - sobrevive/ganha por sorte
 * com o item. Fim e imagem: o mesmo loot do quadro 1, sem pedido
 * falado na tela (emenda no comeco).
 */
import React from 'react';
import {ELENCO, TURMA} from '../nuko-ff/cria';
import type {Ator3, Cena3, Filme3F} from './contrato';
import {duracao3, Filme3D} from './Filme3D';

/**
 * TEMPOS ESTIMADOS (a voz real vem depois e os tempos sao reajustados):
 * vozRealS = palavras/2.35 arredondado a 2 casas; inicio da 1a = 0;
 * fim = inicio + vozRealS/1.18 (atempo 1.18); inicio da proxima =
 * fim anterior + 0.15. Duracao total estimada: 72.83 s (1:12.8, dentro
 * da faixa 1:05-1:20). 197 palavras, 13 falas.
 * COMO RECALCULAR: troque vozRealS/inicio/fim em TEMPOS_FALAS e ajuste o
 * seg das cenas daquela fala para somar (fim-inicio+0.15); a ultima fala
 * soma (fim-inicio) para a ultima cena fechar no total. Sem cena GAP.
 * As legendas derivam de TEMPOS_FALAS. TRILHAS: o motor 3D nao toca
 * trilha nem voz; quem junta o audio usa TRILHAS abaixo. So as 6 trilhas
 * ff-*; nenhuma musica comercial no arquivo.
 */
export const ATEMPO_NARRACAO = 1.02;
export const TEMPOS_FALAS = [
  {n: 1, inicio: 0.00, fim: 2.36, vozRealS: 2.41, texto: "O loot era *perfeito*. A zona, não."},
  {n: 2, inicio: 2.51, fim: 7.68, vozRealS: 5.27, texto: "Capa, colete, kit, arma dourada, tudo jogado no chão, bem longe da safe."},
  {n: 3, inicio: 7.83, fim: 12.32, vozRealS: 4.58, texto: "Meu squad gritou: volta agora, Liso. Eu respondi: calma, é só pegar e sair correndo."},
  {n: 4, inicio: 12.47, fim: 18.08, vozRealS: 5.72, texto: "Peguei o colete, peguei a capa, e o gás fechou bem na minha cara."},
  {n: 5, inicio: 18.23, fim: 23.81, vozRealS: 5.69, texto: "Eu podia largar tudo e correr. Mas tinha um kit ali, brilhando, me chamando pelo nome."},
  {n: 6, inicio: 23.96, fim: 29.93, vozRealS: 6.09, texto: "Peguei o kit, peguei munição, peguei até item que eu nem sabia pra que servia."},
  {n: 7, inicio: 30.08, fim: 35.64, vozRealS: 5.67, texto: "A vida começou a cair, o squad gritando, e eu correndo com a mochila mais pesada do mapa."},
  {n: 8, inicio: 35.79, fim: 42.91, vozRealS: 7.27, texto: "Aí o kit que eu peguei por *ganância* virou a única coisa entre mim e o lobby."},
  {n: 9, inicio: 43.06, fim: 49.84, vozRealS: 6.91, texto: "Usei o kit correndo, a capa segurou o dano, e eu entrei na safe com um fio de vida."},
  {n: 10, inicio: 49.99, fim: 55.75, vozRealS: 5.88, texto: "Meu squad já estava comemorando meu enterro. Eu cheguei atrás deles, vivo, carregado igual caminhão de mudança."},
  {n: 11, inicio: 55.90, fim: 60.01, vozRealS: 4.19, texto: "Na última troca, a arma dourada fez o trabalho que minha mira nunca faria sozinha."},
  {n: 12, inicio: 60.16, fim: 64.12, vozRealS: 4.04, texto: "A gente ganhou aquela partida por causa do loot que quase me matou no gás."},
  {n: 13, inicio: 64.27, fim: 69.85, vozRealS: 5.69, texto: "Moral nenhuma: o loot era perfeito, a zona não, e eu saí vivo por pura sorte."},
] as const;
export const TRILHAS = [
  {de: 0.00, ate: 7.06, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "quadro 1, loot perfeito longe da safe"},
  {de: 7.20, ate: 17.38, trilha: 'ff-modo-prime', volume: '-20 dB sob a voz', nota: "squad manda voltar; gas fecha na cara"},
  {de: 17.53, ate: 28.39, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: "ganancia: kit, municao, item a mais"},
  {de: 28.53, ate: 40.78, trilha: 'ff-x1-batalha', volume: '-20 dB sob a voz', nota: "corrida no gas; kit vira o que salva"},
  {de: 40.93, ate: 53.52, trilha: 'ff-highlight', volume: '-20 dB sob a voz', nota: "entra na safe vivo; squad surpreso"},
  {de: 53.66, ate: 64.17, trilha: 'ff-x1-final', volume: '-20 dB sob a voz', nota: "ultima troca com a arma dourada; vitoria"},
  {de: 64.32, ate: 69.85, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "fecho no mesmo loot do quadro 1"},
] as const;

type Extra = Partial<Ator3>;
const at = (id: string, skin: Ator3['skin'], x: number, o: Extra = {}): Ator3 => ({id, skin, x: [[0, x]], vida: false, ...o});
const liso = (x: number, o: Extra = {}) => at('l', ELENCO.liso, x, o);
const turma = (i: number, x: number, o: Extra = {}) => at(`t${i}`, TURMA[i], x, o);
const cam = (seg: number, d: number, gira: number, y = -240, sobe = 4): Cena3['cam'] =>
  [[0, {d: d + 90, gira: gira - 7, y: y - 8, sobe: sobe + 2}], [Math.min(0.3, seg), {d, gira, y, sobe}], [seg, {d: d - 45, gira: gira + 6, y: y + 5, sobe}]];

// Item de loot: cone dourado (o kit nao tem item no chao); kit em verde.
const item = (x: number, z = -40, s = 1.0, cor = '#ffd23a') => ({tipo: 'cone', x, z, s, cor});
const placa = (x: number, texto: string, s = 0.9) => ({tipo: 'placa', x, z: 70, y: 300, s, texto, cor: '#4b5320'});

export const filme12h: Filme3F = {
  cenas: [
    // fala 1a - quadro 1/capa: Liso agachado sobre o loot dourado, safe longe atras (placa)
    {seg: 1.59, lugar: 'campo', clima: 'tarde', cam: cam(1.59, 900, -8, -245, 6), titulo: {ate: 2.6, linhas: [['LOOT PERFEITO'], ['ZONA ERRADA', '#ffd23a']]}, objetos: [item(60, -30, 1.2), item(180, -60, 1.0), item(-60, -70, 0.9, '#3f7a2e'), placa(430, 'SAFE LONGE', 0.8)], atores: [liso(-140, {acao: [[0, 'agacha']], rosto: [[0, 'feliz']]})]},
    // fala 1b - close no loot brilhando, Liso de olho nele
    {seg: 0.92, lugar: 'campo', clima: 'tarde', cam: cam(0.92, 560, 14, -260, 3), objetos: [item(120, -40, 1.3), item(240, -70, 1.0)], atores: [liso(-180, {acao: [[0, 'agacha']], rosto: [[0, 'convencido']]})]},
    // fala 2a - capa e colete no chao, um item por vez
    {seg: 1.78, lugar: 'campo', clima: 'tarde', cam: cam(1.78, 760, -12, -250, 4), objetos: [item(-40, -40, 1.1), placa(-40, 'CAPA', 0.7)], atores: [liso(-300, {acao: [[0, 'aponta']], rosto: [[0, 'feliz']]})]},
    // fala 2b - kit e arma dourada ao lado
    {seg: 1.77, lugar: 'campo', clima: 'tarde', cam: cam(1.77, 720, 10, -252, 4), objetos: [item(40, -40, 1.1, '#3f7a2e'), placa(40, 'KIT', 0.7), item(220, -60, 1.0)], atores: [liso(-260, {acao: [[0, 'agacha']], rosto: [[0, 'feliz']]})]},
    // fala 2c - tudo longe da safe: placa SAFE LONGE bem afastada do loot
    {seg: 1.77, lugar: 'campo', clima: 'tarde', cam: cam(1.77, 940, 0, -245, 6), objetos: [item(-320, -50, 1.1), placa(420, 'SAFE LONGE', 0.9)], atores: [liso(-180, {acao: [[0, 'agacha']], rosto: [[0, 'convencido']]})]},
    // fala 3a - squad longe, gritando para ele voltar (so legenda)
    {seg: 1.55, lugar: 'vila', clima: 'tarde', cam: cam(1.55, 820, -10, -248, 5), atores: [turma(4, -260, {acao: [[0, 'aponta']], rosto: [[0, 'bravo']]}), turma(12, -90, {acao: [[0, 'aponta']], rosto: [[0, 'susto']]}), liso(340, {z: -60, acao: [[0, 'agacha']], rosto: [[0, 'feliz']]})], fala: [{s: 0.2, ate: 1.8, de: 't4', texto: 'VOLTA AGORA, LISO!'}]},
    // fala 3b - Liso responde calma, sem largar o loot
    {seg: 1.54, lugar: 'vila', clima: 'tarde', cam: cam(1.54, 680, 8, -255, 4), objetos: [item(180, -40, 1.1)], atores: [liso(-60, {acao: [[0, 'parado']], rosto: [[0, 'convencido']]})], fala: [{s: 0.2, ate: 1.8, de: 'l', texto: 'CALMA, JÁ VOU.'}]},
    // fala 3c - ele continua pegando item, squad de maos na cabeca ao fundo
    {seg: 1.55, lugar: 'vila', clima: 'tarde', cam: cam(1.55, 860, 12, -246, 5), objetos: [item(120, -40, 1.1), item(260, -70, 0.9)], atores: [turma(4, -380, {z: -110, rosto: [[0, 'susto']]}), turma(12, -240, {z: -110, rosto: [[0, 'susto']]}), liso(0, {acao: [[0, 'agacha']], rosto: [[0, 'feliz']]})]},
    // fala 4a - virada ~13 s: pegou o colete
    {seg: 1.92, lugar: 'campo', clima: 'tarde', cam: cam(1.92, 700, -12, -252, 4), objetos: [placa(120, 'COLETE', 0.7)], atores: [liso(-120, {acao: [[0, 'agacha'], [1.2, 'parado']], rosto: [[0, 'feliz']]})]},
    // fala 4b - pegou a capa
    {seg: 1.91, lugar: 'campo', clima: 'tarde', cam: cam(1.91, 700, 10, -252, 4), objetos: [placa(120, 'CAPA', 0.7)], atores: [liso(-120, {acao: [[0, 'agacha'], [1.2, 'parado']], rosto: [[0, 'convencido']]})]},
    // fala 4c - e o gas fechou bem na cara dele (placa, susto)
    {seg: 1.93, lugar: 'campo', clima: 'tarde', cam: cam(1.93, 780, 0, -248, 5), objetos: [placa(300, 'GÁS FECHANDO', 0.9), item(-260, -50, 1.0)], atores: [liso(40, {rosto: [[0, 'susto']]})], fala: [{s: 0.3, ate: 1.7, de: 'l', texto: 'EITA.'}]},
    // fala 5a - ele podia largar tudo e correr: vira para a safe
    {seg: 1.91, lugar: 'campo', clima: 'tarde', cam: cam(1.91, 840, -8, -248, 5), objetos: [placa(420, 'SAFE LONGE', 0.8)], atores: [liso(-200, {vira: [[0.3, 60]], rosto: [[0, 'susto']]})]},
    // fala 5b - mas o kit brilha atras dele
    {seg: 1.90, lugar: 'campo', clima: 'tarde', cam: cam(1.90, 620, 14, -258, 3), objetos: [item(140, -40, 1.3, '#3f7a2e'), placa(140, 'KIT', 0.8)], atores: [liso(-240, {vira: [[0.4, -55]], rosto: [[0, 'convencido']]})]},
    // fala 5c - kit chamando pelo nome (placa), ele volta para o loot
    {seg: 1.92, lugar: 'campo', clima: 'tarde', cam: cam(1.92, 720, 0, -252, 4), objetos: [item(160, -40, 1.2, '#3f7a2e'), placa(160, 'LISO...', 0.8)], atores: [liso(-160, {x: [[0, -320], [1.9, -60]], rosto: [[0, 'feliz']]})]},
    // fala 6a - pegou o kit
    {seg: 2.05, lugar: 'vila', clima: 'tarde', cam: cam(2.05, 700, -10, -252, 4), objetos: [placa(140, 'KIT', 0.7)], atores: [liso(-100, {acao: [[0, 'agacha'], [1.3, 'parado']], rosto: [[0, 'feliz']]})]},
    // fala 6b - pegou municao
    {seg: 2.04, lugar: 'vila', clima: 'tarde', cam: cam(2.04, 700, 10, -252, 4), objetos: [placa(140, 'MUNIÇÃO', 0.7), item(140, -40, 0.9)], atores: [liso(-100, {acao: [[0, 'agacha'], [1.3, 'parado']], rosto: [[0, 'convencido']]})]},
    // fala 6c - pegou ate item que nem sabia para que servia (placa ?)
    {seg: 2.03, lugar: 'vila', clima: 'tarde', cam: cam(2.03, 720, 0, -250, 4), objetos: [item(160, -40, 1.0, '#9a5fd0'), placa(160, '?', 0.9)], atores: [liso(-140, {acao: [[0, 'agacha']], rosto: [[0, 'normal']]})]},
    // fala 7a - a vida comecou a cair no gas (placa), ele dispara
    {seg: 1.91, lugar: 'morro', clima: 'tarde', cam: cam(1.91, 880, -12, -246, 6), objetos: [placa(-340, 'GÁS', 0.9)], atores: [liso(-200, {x: [[0, -360], [2.2, 160]], rosto: [[0, 'susto']]})]},
    // fala 7b - squad gritando da safe (so legenda)
    {seg: 1.90, lugar: 'morro', clima: 'tarde', cam: cam(1.90, 820, 10, -248, 5), objetos: [placa(360, 'SAFE', 0.8)], atores: [turma(4, 120, {acao: [[0, 'aponta']], rosto: [[0, 'bravo']]}), turma(12, 260, {acao: [[0, 'aponta']], rosto: [[0, 'susto']]}), liso(-380, {z: -80, x: [[0, -460], [2.2, -180]], rosto: [[0, 'susto']]})], fala: [{s: 0.2, ate: 2.1, de: 't12', texto: 'CORRE, LISO!'}]},
    // fala 7c - mochila mais pesada do mapa: itens empilhados atras dele
    {seg: 1.90, lugar: 'morro', clima: 'tarde', cam: cam(1.90, 760, 0, -250, 5), objetos: [item(-300, -90, 1.2), item(-180, -110, 1.0, '#3f7a2e'), item(-60, -90, 0.9)], atores: [liso(60, {x: [[0, -140], [2.2, 220]], rosto: [[0, 'susto']]})]},
    // fala 8a - virada ~36 s: o kit da ganancia na mao, vida caindo
    {seg: 2.43, lugar: 'morro', clima: 'tarde', cam: cam(2.43, 680, -10, -255, 4), objetos: [item(180, -40, 1.2, '#3f7a2e'), placa(180, 'KIT', 0.8)], atores: [liso(-120, {acao: [[0, 'estende'], [1.4, 'parado']], rosto: [[0, 'susto']]})]},
    // fala 8b - entre ele e o lobby so o kit (placa LOBBY longe)
    {seg: 2.42, lugar: 'morro', clima: 'tarde', cam: cam(2.42, 860, 12, -246, 5), objetos: [placa(420, 'LOBBY', 0.8), item(-60, -50, 1.1, '#3f7a2e')], atores: [liso(-220, {rosto: [[0, 'susto']]})]},
    // fala 8c - ele usa o kit sem parar de andar
    {seg: 2.43, lugar: 'morro', clima: 'tarde', cam: cam(2.43, 780, 0, -250, 5), objetos: [placa(300, 'SAFE', 0.8)], atores: [liso(-160, {x: [[0, -340], [2.1, 80]], acao: [[0.3, 'estende'], [1.5, 'parado']], rosto: [[0, 'convencido']]})]},
    // fala 9a - kit usado correndo, gas atras
    {seg: 2.30, lugar: 'campo', clima: 'tarde', cam: cam(2.30, 860, -12, -246, 6), objetos: [placa(-380, 'GÁS', 0.9)], atores: [liso(-120, {x: [[0, -320], [2.3, 200]], rosto: [[0, 'susto']]})]},
    // fala 9b - a capa segurou o dano (placa CAPA, gelo de protecao na entrada)
    {seg: 2.30, lugar: 'campo', clima: 'tarde', cam: cam(2.30, 780, 10, -248, 5), objetos: [placa(40, 'CAPA', 0.8)], atores: [liso(-220, {x: [[0, -380], [2.3, -40]], rosto: [[0, 'susto']]}), turma(11, 440, {z: -100, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})], gelo: [{s: 0.6, x: 140, golpes: [1.4, 2.0]}], tiros: [{s: 1.2, de: 't11', em: 'l', erra: true}]},
    // fala 9c - entrou na safe com um fio de vida (placa SAFE)
    {seg: 2.32, lugar: 'campo', clima: 'tarde', cam: cam(2.32, 800, 0, -248, 5), objetos: [placa(260, 'SAFE', 0.9)], atores: [liso(60, {x: [[0, -260], [1.8, 60], [2.3, 60]], rosto: [[0, 'susto'], [1.9, 'feliz']]})]},
    // fala 10a - squad comemorando o enterro dele, de costas para a entrada
    {seg: 1.98, lugar: 'vila', clima: 'tarde', cam: cam(1.98, 800, -8, -250, 5), atores: [turma(4, -200, {acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(12, -40, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), turma(11, 120, {z: -60, acao: [[0, 'festa']]})]},
    // fala 10b - ele chega atras deles, vivo
    {seg: 1.97, lugar: 'vila', clima: 'tarde', cam: cam(1.97, 840, 10, -248, 5), atores: [turma(4, -320, {vira: [[0.8, 60]], rosto: [[0, 'feliz'], [1.0, 'susto']]}), turma(12, -170, {vira: [[0.8, 60]], rosto: [[0, 'susto']]}), liso(180, {rosto: [[0, 'feliz']]})], fala: [{s: 0.9, ate: 2.0, de: 'l', texto: 'VOLTEI.'}]},
    // fala 10c - carregado igual caminhao de mudanca: itens empilhados ao redor
    {seg: 1.96, lugar: 'vila', clima: 'tarde', cam: cam(1.96, 820, 0, -248, 5), objetos: [item(-260, -80, 1.1), item(-120, -100, 1.0, '#3f7a2e'), item(300, -80, 1.1), placa(20, 'LOOT', 0.8)], atores: [liso(20, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]})]},
    // fala 11a - ultima troca: inimigo mirando, squad atras do gelo
    {seg: 1.43, lugar: 'fabrica', clima: 'tarde', cam: cam(1.43, 840, -12, -248, 5), atores: [liso(-280, {acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(4, -130, {acao: [[0, 'mira']], arma: 'neon'}), turma(11, 420, {z: -100, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})], gelo: [{s: 0, x: 120, golpes: [1.2, 1.7]}]},
    // fala 11b - a arma dourada faz o trabalho (tiro, inimigo cai)
    {seg: 1.42, lugar: 'fabrica', clima: 'tarde', cam: cam(1.42, 800, 10, -250, 5), objetos: [placa(-280, 'ARMA DOURADA', 0.7)], atores: [liso(-280, {acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(11, 380, {z: -80, acao: [[0, 'mira'], [1.3, 'caido']], arma: 'neon', rosto: [[0, 'susto']]})], tiros: [{s: 0.9, de: 'l', em: 't11', erra: false}]},
    // fala 11c - a mira dele sozinha nao faria: Liso olha para a arma, surpreso
    {seg: 1.41, lugar: 'fabrica', clima: 'tarde', cam: cam(1.41, 660, 0, -256, 3), atores: [liso(-60, {acao: [[0, 'parado']], arma: 'ouro', rosto: [[0, 'susto']]}), turma(11, 340, {z: -80, acao: [[0, 'caido']]})]},
    // fala 12a - ganharam a partida: squad comemorando
    {seg: 1.38, lugar: 'fabrica', clima: 'tarde', cam: cam(1.38, 820, -8, -248, 5), atores: [liso(-300, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), turma(4, -150, {acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(12, 0, {acao: [[0, 'festa']]}), turma(11, 300, {z: -80, acao: [[0, 'caido']]})]},
    // fala 12b - por causa do loot: itens dourados no centro da comemoracao
    {seg: 1.37, lugar: 'fabrica', clima: 'tarde', cam: cam(1.37, 780, 10, -250, 5), objetos: [item(60, -50, 1.2), item(200, -80, 1.0, '#3f7a2e'), placa(120, 'LOOT', 0.8)], atores: [liso(-240, {acao: [[0, 'aponta']], rosto: [[0, 'feliz']]}), turma(4, -90, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]})]},
    // fala 12c - o loot que quase matou no gas: placa GAS ao fundo, squad vivo na frente
    {seg: 1.36, lugar: 'fabrica', clima: 'tarde', cam: cam(1.36, 860, 0, -246, 6), objetos: [placa(-400, 'GÁS', 0.9), placa(320, 'SAFE', 0.8)], atores: [liso(-60, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), turma(4, 90, {acao: [[0, 'festa']]}), turma(12, 230, {acao: [[0, 'festa']]})]},
    // fala 13a - moral nenhuma: Liso de pe, loot ao redor, sem pedido na tela
    {seg: 1.86, lugar: 'campo', clima: 'tarde', cam: cam(1.86, 760, -10, -250, 5), objetos: [item(180, -50, 1.1), item(300, -80, 0.9, '#3f7a2e')], atores: [liso(-120, {acao: [[0, 'parado']], rosto: [[0, 'convencido']]})]},
    // fala 13b - o loot era perfeito, a zona nao: mesma composicao do quadro 1
    {seg: 1.85, lugar: 'campo', clima: 'tarde', cam: cam(1.85, 900, -8, -245, 6), objetos: [item(60, -30, 1.2), item(180, -60, 1.0), item(-60, -70, 0.9, '#3f7a2e'), placa(430, 'SAFE LONGE', 0.8)], atores: [liso(-140, {acao: [[0, 'agacha']], rosto: [[0, 'feliz']]})]},
    // fala 13c - ultima imagem: ele vivo sobre o loot, emenda no comeco; sem pedido na tela
    {seg: 1.87, lugar: 'campo', clima: 'tarde', cam: cam(1.87, 700, 6, -252, 4), objetos: [item(120, -40, 1.3), placa(120, 'LOOT PERFEITO', 0.8)], atores: [liso(-160, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]})]},
  ],
  legendas: TEMPOS_FALAS.map((f) => [f.inicio, f.fim, f.texto] as [number, number, string]),
};
export const DUR_FF01JAN12H = duracao3(filme12h);
export const FF01Jan12hLoot: React.FC = () => <Filme3D m={filme12h} />;
