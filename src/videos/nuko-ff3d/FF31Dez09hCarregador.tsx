/**
 * FF31Dez09hCarregador - Nuko Free Fire 3D, 31/12/2026 as 09h.
 * Roteiro: ff-carregador-curto.json. Vivencia, sem pessoa real, sem rosto de
 * jogador real, sem escudo e sem xingar. Liso narrando; mae com vassoura.
 * Viradas: mae varrendo em volta dele (fala 6, ~29 s no tempo estimado);
 * zona fechou e faltava um cara so (fala 7, ~35 s).
 * Quadro 1 = cena mais forte: Liso deitado no chao, esticado ate a tomada,
 * com o boneco parado longe, na zona. Titulo na tela em 2 linhas:
 * MEU CARREGADOR / NAO CHEGAVA, ate o fim da fala 1 (~2,3 s).
 * Fim e imagem (cabo de tres metros, ele jogando do quintal), sem pedido falado.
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
 * Duracao total estimada: 75.38 s (alvo 1:05-1:20).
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
export const ATEMPO_NARRACAO = 1.18;
export const TEMPOS_FALAS = [
  {n: 1, inicio: 0.00, fim: 1.93, vozRealS: 2.28, texto: "Meu carregador *não chegava na zona*."},
  {n: 2, inicio: 2.08, fim: 7.97, vozRealS: 6.95, texto: "*Oito por cento* de bateria. Última safe do outro lado do mapa. E a tomada, atrás de mim, rindo."},
  {n: 3, inicio: 8.12, fim: 12.98, vozRealS: 5.73, texto: "Eu jogava *deitado no chão*, com o braço esticado até doer. Se eu soltasse o cabo, o celular morria."},
  {n: 4, inicio: 13.13, fim: 19.65, vozRealS: 7.70, texto: "Meu squad gritando: vem, Liso! E eu: *não posso*. Tô preso na parede igual um quadro."},
  {n: 5, inicio: 19.80, fim: 24.94, vozRealS: 6.06, texto: "Aí minha mãe entrou varrendo. Olhou para mim no chão e falou: isso é *jogo ou é castigo*?"},
  {n: 6, inicio: 25.09, fim: 30.64, vozRealS: 6.55, texto: "Ela varreu *em volta de mim*. Em volta. Como se eu fosse um tapete com opinião."},
  {n: 7, inicio: 30.79, fim: 35.48, vozRealS: 5.54, texto: "No jogo, *a zona fechou*. Faltava um cara. Um. E o meu boneco, paradinho, esperando eu chegar."},
  {n: 8, inicio: 35.63, fim: 41.42, vozRealS: 6.83, texto: "Eu levantei devagar, com o cabo *esticado no limite*, igual quem desarma uma bomba."},
  {n: 9, inicio: 41.57, fim: 44.91, vozRealS: 3.94, texto: "Deu três passos. *O cabo soltou*. A tela apagou bem na minha cara."},
  {n: 10, inicio: 45.06, fim: 51.21, vozRealS: 7.26, texto: "Quando o celular voltou, eu já era uma *caixinha no chão*. Meu squad só falou: valeu, tomada."},
  {n: 11, inicio: 51.36, fim: 54.21, vozRealS: 3.36, texto: "Naquela noite eu *dormi no chão* mesmo, do lado da tomada, abraçado no carregador."},
  {n: 12, inicio: 54.36, fim: 61.11, vozRealS: 7.96, texto: "Hoje eu tenho um cabo de *três metros*. Três. Eu jogo da sala, do quintal, de onde eu quiser."},
  {n: 13, inicio: 61.26, fim: 66.88, vozRealS: 6.64, texto: "Mas confessa: você também já perdeu uma partida para um *fio de meio metro*, não perdeu?"},
] as const;
export const TRILHAS = [
  {de: 0.00, ate: 8.14, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: "quadro 1, 8%, tomada rindo"},
  {de: 8.27, ate: 14.35, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "deitado no chao, braco esticado"},
  {de: 14.48, ate: 19.60, trilha: 'ff-modo-prime', volume: '-20 dB sob a voz', nota: "squad gritando, preso na parede"},
  {de: 19.73, ate: 30.75, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "mae varrendo em volta, tapete com opiniao"},
  {de: 30.89, ate: 40.49, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: "zona fechou, um cara so, cabo no limite"},
  {de: 40.49, ate: 40.93, trilha: 'silencio', volume: '-', nota: "meio segundo antes de o cabo soltar"},
  {de: 41.06, ate: 45.23, trilha: 'ff-x1-batalha', volume: '-20 dB sob a voz', nota: "tres passos, cabo soltou, tela apagou"},
  {de: 45.36, ate: 55.41, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "caixinha no chao, dormiu do lado da tomada"},
  {de: 55.55, ate: 66.88, trilha: 'ff-highlight', volume: '-20 dB sob a voz', nota: "cabo de tres metros, jogando do quintal; fecho"},
] as const;

type Extra = Partial<Ator3>;
const at = (id: string, skin: Ator3['skin'], x: number, o: Extra = {}): Ator3 => ({id, skin, x: [[0, x]], vida: false, ...o});
const liso = (x: number, o: Extra = {}) => at('l', ELENCO.liso, x, o);
// Boneco do Liso dentro do jogo: mesma skin, outro id, para aparecer junto do Liso de verdade.
const boneco = (x: number, o: Extra = {}) => at('b', ELENCO.liso, x, o);
const turma = (i: number, x: number, o: Extra = {}) => at(`t${i}`, TURMA[i], x, o);
const cam = (seg: number, d: number, gira: number, y = -240, sobe = 4): Cena3['cam'] =>
  [[0, {d: d + 90, gira: gira - 7, y: y - 8, sobe: sobe + 2}], [Math.min(0.3, seg), {d, gira, y, sobe}], [seg, {d: d - 45, gira: gira + 6, y: y + 5, sobe}]];

// Mae do Liso: roupa de casa, vassoura na mao (acao varre do contrato).
const MAE = {pele: '#b97a52', cabelo: '#2e2320', corte: 'curto' as const, blusa: '#c25e7a', manga: '#c25e7a', calca: '#4a4a6b', sapato: '#8a5a3a'};
const mae = (x: number, o: Extra = {}) => at('m', MAE, x, {arma: 'vassoura', ...o});

export const filme09h: Filme3F = {
  cenas: [
    // fala 1a - QUADRO 1/CAPA: Liso deitado no chao, esticado ate a tomada; boneco parado longe, na zona
    {seg: 1.05, lugar: 'vila', clima: 'tarde', cam: cam(1.05, 940, -8, -245, 6), titulo: {ate: 1.16, linhas: [['MEU CARREGADOR'], ['NÃO CHEGAVA', '#ffd23a']]}, objetos: [{tipo: 'placa', x: -330, z: -60, y: 240, s: 0.7, texto: 'TOMADA', cor: '#4b5320'}, {tipo: 'placa', x: -80, z: 90, y: 300, s: 0.8, texto: '8%', cor: '#4b5320'}, {tipo: 'placa', x: 330, z: -140, y: 260, s: 0.7, texto: 'ZONA', cor: '#4b5320'}], atores: [liso(-180, {acao: [[0, 'caido']], arma: 'controle', texto: '8%', rosto: [[0, 'susto']]}), boneco(300, {z: -90, vira: [[0, 0]], acao: [[0, 'parado']], rosto: [[0, 'normal']]})]},
    // fala 1b - close no Liso esticado no chao, boneco paradinho ao fundo
    {seg: 1.03, lugar: 'vila', clima: 'tarde', cam: cam(1.03, 560, 6, -262, 3), titulo: {ate: 1.15, linhas: [['MEU CARREGADOR'], ['NÃO CHEGAVA', '#ffd23a']]}, objetos: [{tipo: 'placa', x: -260, z: -40, y: 230, s: 0.6, texto: 'TOMADA', cor: '#4b5320'}, {tipo: 'placa', x: 40, z: 80, y: 300, s: 0.7, texto: '8%', cor: '#4b5320'}], atores: [liso(-60, {acao: [[0, 'caido']], arma: 'controle', texto: '8%', rosto: [[0, 'susto']]}), boneco(320, {z: -110, vira: [[0, 0]], acao: [[0, 'parado']]})]},
    // fala 2a - oito por cento de bateria: placa 8% grande sobre o Liso no chao
    {seg: 2.02, lugar: 'vila', clima: 'tarde', cam: cam(2.02, 640, -10, -258, 3), objetos: [{tipo: 'placa', x: 0, z: 60, y: 320, s: 1.1, texto: '8%', cor: '#4b5320'}], atores: [liso(-40, {acao: [[0, 'caido']], arma: 'controle', texto: '8%', rosto: [[0, 'susto']]})]},
    // fala 2b - ultima safe do outro lado do mapa: boneco longe da placa ZONA, squad ja la
    {seg: 2.02, lugar: 'campo', clima: 'tarde', cam: cam(2.02, 900, 10, -248, 6), objetos: [{tipo: 'placa', x: 340, z: -160, y: 280, s: 0.9, texto: 'ZONA', cor: '#4b5320'}], atores: [boneco(-320, {vira: [[0, 90]], acao: [[0, 'parado']], rosto: [[0, 'susto']]}), turma(4, 180, {z: -80, arma: 'neon', acao: [[0, 'aponta']]}), turma(12, 330, {z: -60, acao: [[0, 'festa']]})]},
    // fala 2c - e a tomada, atras de mim, rindo
    {seg: 2.00, lugar: 'vila', clima: 'tarde', cam: cam(2.00, 620, 14, -260, 3), objetos: [{tipo: 'placa', x: -240, z: -30, y: 250, s: 0.85, texto: 'TOMADA', cor: '#4b5320'}], atores: [liso(60, {vira: [[0, -70]], acao: [[0, 'caido']], arma: 'controle', rosto: [[0, 'susto']]})]},
    // fala 3a - jogava deitado no chao, braco esticado
    {seg: 1.67, lugar: 'vila', clima: 'tarde', cam: cam(1.67, 760, -12, -252, 4), objetos: [{tipo: 'placa', x: -320, z: -60, y: 240, s: 0.65, texto: 'TOMADA', cor: '#4b5320'}], atores: [liso(-60, {acao: [[0, 'caido']], arma: 'controle', texto: '8%', rosto: [[0, 'susto']]})]},
    // fala 3b - close: esticado ate doer, sem soltar o cabo
    {seg: 1.67, lugar: 'vila', clima: 'tarde', cam: cam(1.67, 500, 8, -268, 3), objetos: [{tipo: 'placa', x: 150, z: 60, y: 280, s: 0.55, texto: 'CABO CURTO', cor: '#4b5320'}], atores: [liso(-60, {acao: [[0, 'caido']], arma: 'controle', rosto: [[0, 'susto']]})]},
    // fala 3c - se soltasse o cabo, o celular morria: boneco parado no jogo, squad longe
    {seg: 1.67, lugar: 'campo', clima: 'tarde', cam: cam(1.67, 840, -6, -250, 5), objetos: [{tipo: 'placa', x: -220, z: 40, y: 300, s: 0.7, texto: '8%', cor: '#4b5320'}, {tipo: 'placa', x: 340, z: -150, y: 260, s: 0.7, texto: 'ZONA', cor: '#4b5320'}], atores: [boneco(-220, {vira: [[0, 90]], acao: [[0, 'parado']]}), turma(4, 200, {z: -70, arma: 'neon', acao: [[0, 'aponta']]}), turma(12, 340, {z: -50, acao: [[0, 'parado']]})]},
    // fala 4a - squad gritando no jogo: vem, Liso!
    {seg: 2.23, lugar: 'campo', clima: 'tarde', cam: cam(2.23, 820, -10, -250, 5), objetos: [{tipo: 'placa', x: 300, z: -150, y: 270, s: 0.75, texto: 'ZONA', cor: '#4b5320'}], atores: [boneco(-300, {vira: [[0, 90]], acao: [[0, 'parado']], rosto: [[0, 'susto']]}), turma(4, 120, {z: -60, arma: 'neon', acao: [[0, 'aponta']]}), turma(12, 280, {z: -40, acao: [[0, 'aponta']]})], fala: [{s: 0.3, ate: 1.8, de: 't4', texto: 'VEM, LISO!'}]},
    // fala 4b - e eu: nao posso (de volta ao chao, junto da tomada)
    {seg: 2.22, lugar: 'vila', clima: 'tarde', cam: cam(2.22, 600, 6, -262, 3), objetos: [{tipo: 'placa', x: -250, z: -40, y: 240, s: 0.7, texto: 'TOMADA', cor: '#4b5320'}], atores: [liso(-20, {acao: [[0, 'caido']], arma: 'controle', rosto: [[0, 'susto']]})], fala: [{s: 0.4, ate: 1.9, de: 'l', texto: 'NÃO POSSO.'}]},
    // fala 4c - preso na parede igual um quadro: Liso em pe, colado na parede
    {seg: 2.23, lugar: 'vila', clima: 'tarde', cam: cam(2.23, 640, 0, -258, 3), objetos: [{tipo: 'placa', x: 0, z: -80, y: 330, s: 0.7, texto: 'QUADRO', cor: '#4b5320'}, {tipo: 'placa', x: -240, z: -60, y: 220, s: 0.55, texto: 'TOMADA', cor: '#4b5320'}], atores: [liso(0, {vira: [[0, 0]], acao: [[0, 'parado']], arma: 'controle', rosto: [[0, 'susto']]})]},
    // fala 5a - a mae entra varrendo e ve o Liso no chao
    {seg: 1.76, lugar: 'vila', clima: 'tarde', cam: cam(1.76, 800, -10, -250, 5), atores: [liso(-200, {acao: [[0, 'caido']], arma: 'controle', rosto: [[0, 'susto']]}), mae(560, {x: [[0, 560], [2.0, 240]], vira: [[0, -80]], acao: [[0, 'varre']], rosto: [[0, 'normal']]})]},
    // fala 5b - ela para de varrer e olha para ele no chao
    {seg: 1.76, lugar: 'vila', clima: 'tarde', cam: cam(1.76, 700, 8, -255, 4), atores: [mae(180, {vira: [[0, -60]], acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(-180, {acao: [[0, 'caido']], arma: 'controle', rosto: [[0, 'susto']]})]},
    // fala 5c - close na mae: isso e jogo ou e castigo?
    {seg: 1.77, lugar: 'vila', clima: 'tarde', cam: cam(1.77, 560, -6, -262, 3), atores: [mae(60, {vira: [[0, -40]], acao: [[0, 'segura']], rosto: [[0, 'normal']]}), liso(-280, {z: 70, acao: [[0, 'caido']], rosto: [[0, 'susto']]})], fala: [{s: 0.4, ate: 2.1, de: 'm', texto: 'JOGO OU CASTIGO?'}]},
    // fala 6a - VIRADA: ela varre em volta dele, de um lado
    {seg: 1.91, lugar: 'vila', clima: 'tarde', cam: cam(1.91, 780, -12, -250, 5), atores: [liso(-40, {acao: [[0, 'caido']], arma: 'controle', rosto: [[0, 'susto']]}), mae(-380, {x: [[0, -380], [1.9, -240]], z: -50, vira: [[0, 70]], acao: [[0, 'varre']]})]},
    // fala 6b - em volta: ela passa para o outro lado, varrendo
    {seg: 1.90, lugar: 'vila', clima: 'tarde', cam: cam(1.90, 780, 12, -250, 5), atores: [liso(-40, {acao: [[0, 'caido']], arma: 'controle', rosto: [[0, 'susto']]}), mae(240, {x: [[0, 240], [1.9, 380]], z: 60, vira: [[0, -110]], acao: [[0, 'varre']]})]},
    // fala 6c - como se ele fosse um tapete com opiniao
    {seg: 1.89, lugar: 'vila', clima: 'tarde', cam: cam(1.89, 580, 0, -264, 3), objetos: [{tipo: 'placa', x: 0, z: 80, y: 300, s: 0.65, texto: 'TAPETE', cor: '#4b5320'}], atores: [liso(-60, {acao: [[0, 'caido']], arma: 'controle', rosto: [[0, 'susto']]}), mae(300, {z: -70, vira: [[0, -80]], acao: [[0, 'varre']]})]},
    // fala 7a - VIRADA ~35 s: no jogo, a zona fechou; boneco parado, um rival longe
    {seg: 1.61, lugar: 'campo', clima: 'tarde', cam: cam(1.61, 880, -8, -248, 6), objetos: [{tipo: 'placa', x: 60, z: -180, y: 300, s: 1.0, texto: 'ZONA', cor: '#4b5320'}], atores: [boneco(-240, {vira: [[0, 90]], acao: [[0, 'parado']], rosto: [[0, 'susto']]}), turma(11, 340, {z: -120, arma: 'neon', acao: [[0, 'mira']], rosto: [[0, 'bravo']]})]},
    // fala 7b - faltava um cara. Um. (close no rival mirando)
    {seg: 1.61, lugar: 'campo', clima: 'tarde', cam: cam(1.61, 620, 14, -258, 4), objetos: [{tipo: 'placa', x: -180, z: 40, y: 290, s: 0.7, texto: 'FALTA 1', cor: '#4b5320'}], atores: [turma(11, 120, {arma: 'neon', acao: [[0, 'mira']], rosto: [[0, 'bravo']]}), boneco(-300, {z: 60, vira: [[0, 90]], acao: [[0, 'parado']]})]},
    // fala 7c - e o boneco, paradinho, esperando o Liso chegar
    {seg: 1.62, lugar: 'campo', clima: 'tarde', cam: cam(1.62, 700, -14, -255, 4), objetos: [{tipo: 'placa', x: 220, z: -140, y: 270, s: 0.75, texto: 'ZONA', cor: '#4b5320'}], atores: [boneco(-60, {vira: [[0, 90]], acao: [[0, 'parado']], rosto: [[0, 'susto']]}), turma(4, 300, {z: -80, arma: 'neon', acao: [[0, 'aponta']]})], fala: [{s: 0.5, ate: 2.0, de: 't4', texto: 'VEM, LISO!'}]},
    // fala 8a - ele levanta devagar do chao, sem soltar o cabo
    {seg: 1.99, lugar: 'vila', clima: 'tarde', cam: cam(1.99, 700, -8, -255, 4), objetos: [{tipo: 'placa', x: -280, z: -50, y: 240, s: 0.65, texto: 'TOMADA', cor: '#4b5320'}], atores: [liso(-80, {acao: [[0, 'caido'], [0.9, 'parado']], arma: 'controle', rosto: [[0, 'susto']]})]},
    // fala 8b - cabo esticado no limite, andando devagarinho
    {seg: 1.98, lugar: 'vila', clima: 'tarde', cam: cam(1.98, 680, 10, -258, 3), atores: [liso(-160, {x: [[0, -160], [1.7, -40]], vira: [[0, 80]], acao: [[0, 'anda']], arma: 'controle', rosto: [[0, 'susto']]})]},
    // fala 8c - igual quem desarma uma bomba: close, braco esticado para tras
    {seg: 1.97, lugar: 'vila', clima: 'tarde', cam: cam(1.97, 540, -6, -264, 3), objetos: [{tipo: 'placa', x: 170, z: 50, y: 290, s: 0.6, texto: 'NO LIMITE', cor: '#4b5320'}], atores: [liso(-40, {vira: [[0, 60]], acao: [[0, 'estende']], arma: 'controle', rosto: [[0, 'susto']]})]},
    // fala 9a - deu tres passos para longe da tomada
    {seg: 1.17, lugar: 'vila', clima: 'tarde', cam: cam(1.17, 760, -14, -250, 5), objetos: [{tipo: 'placa', x: -340, z: -60, y: 240, s: 0.65, texto: 'TOMADA', cor: '#4b5320'}], atores: [liso(-120, {x: [[0, -120], [1.6, 180]], vira: [[0, 85]], acao: [[0, 'anda']], arma: 'controle', rosto: [[0, 'susto']]})]},
    // fala 9b - o cabo soltou: ele congela, olhando para o celular
    {seg: 1.16, lugar: 'vila', clima: 'tarde', cam: cam(1.16, 580, 8, -262, 3), objetos: [{tipo: 'placa', x: 160, z: 50, y: 300, s: 0.7, texto: 'SOLTOU', cor: '#4b5320'}], atores: [liso(40, {vira: [[0, 30]], acao: [[0, 'parado']], arma: 'controle', texto: '0%', rosto: [[0, 'susto']]})]},
    // fala 9c - a tela apagou bem na cara dele (a cena escurece: noite)
    {seg: 1.16, lugar: 'vila', clima: 'noite', cam: cam(1.16, 520, 0, -266, 3), objetos: [{tipo: 'placa', x: 0, z: 60, y: 310, s: 0.9, texto: '0%', cor: '#4b5320'}], atores: [liso(0, {vira: [[0, 0]], acao: [[0, 'parado']], arma: 'controle', texto: '0%', rosto: [[0, 'susto']]})]},
    // fala 10a - quando o celular voltou, ele ja era uma caixinha no chao do jogo
    {seg: 2.11, lugar: 'campo', clima: 'tarde', cam: cam(2.11, 760, -10, -252, 5), objetos: [{tipo: 'caixa_som', x: -120, z: 60, s: 0.5}, {tipo: 'placa', x: -120, z: 40, y: 270, s: 0.65, texto: 'CAIXINHA', cor: '#4b5320'}], atores: [boneco(-260, {acao: [[0, 'caido']], rosto: [[0, 'susto']]}), turma(4, 140, {z: -60, arma: 'neon', acao: [[0, 'parado']]}), turma(12, 300, {z: -40, acao: [[0, 'parado']]})]},
    // fala 10b - o squad so falou: valeu, tomada
    {seg: 2.10, lugar: 'campo', clima: 'tarde', cam: cam(2.10, 800, 10, -250, 5), objetos: [{tipo: 'caixa_som', x: -200, z: 50, s: 0.45}], atores: [turma(4, -40, {arma: 'neon', acao: [[0, 'aponta']]}), turma(12, 160, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), boneco(-320, {z: 70, acao: [[0, 'caido']]})], fala: [{s: 0.5, ate: 2.0, de: 't4', texto: 'VALEU, TOMADA.'}]},
    // fala 10c - de volta em casa: Liso sentado, cabeca baixa, junto da tomada
    {seg: 2.09, lugar: 'vila', clima: 'tarde', cam: cam(2.09, 600, -8, -260, 3), objetos: [{tipo: 'placa', x: -250, z: -50, y: 240, s: 0.65, texto: 'TOMADA', cor: '#4b5320'}], atores: [liso(20, {acao: [[0, 'senta']], arma: 'controle', rosto: [[0, 'susto']]})]},
    // fala 11a - naquela noite ele dormiu no chao mesmo, do lado da tomada
    {seg: 1.00, lugar: 'vila', clima: 'noite', cam: cam(1.00, 780, -10, -250, 5), objetos: [{tipo: 'placa', x: -300, z: -60, y: 240, s: 0.65, texto: 'TOMADA', cor: '#4b5320'}], atores: [liso(-60, {acao: [[0, 'dorme']], arma: 'controle', rosto: [[0, 'normal']]})]},
    // fala 11b - close: abracado no carregador, dormindo
    {seg: 1.00, lugar: 'vila', clima: 'noite', cam: cam(1.00, 520, 8, -266, 3), atores: [liso(-40, {acao: [[0, 'dorme']], arma: 'controle', rosto: [[0, 'normal']]})]},
    // fala 11c - plano aberto da noite: ele no chao, a tomada do lado
    {seg: 1.00, lugar: 'vila', clima: 'noite', cam: cam(1.00, 900, 0, -245, 6), objetos: [{tipo: 'placa', x: -260, z: -80, y: 250, s: 0.7, texto: 'TOMADA', cor: '#4b5320'}], atores: [liso(40, {z: 40, acao: [[0, 'dorme']], arma: 'controle'})]},
    // fala 12a - hoje ele tem um cabo de tres metros: placa 3 METROS, Liso em pe mostrando
    {seg: 2.30, lugar: 'vila', clima: 'dia', cam: cam(2.30, 720, -10, -255, 4), objetos: [{tipo: 'placa', x: 120, z: 40, y: 320, s: 0.95, texto: '3 METROS', cor: '#4b5320'}], atores: [liso(-140, {vira: [[0, 20]], acao: [[0, 'mostra']], arma: 'controle', rosto: [[0, 'feliz']]})]},
    // fala 12b - joga da sala: sentado, longe da tomada, tranquilo
    {seg: 2.30, lugar: 'vila', clima: 'dia', cam: cam(2.30, 700, 10, -255, 4), objetos: [{tipo: 'placa', x: -340, z: -80, y: 230, s: 0.5, texto: 'TOMADA', cor: '#4b5320'}], atores: [liso(160, {acao: [[0, 'senta']], arma: 'controle', texto: '100%', rosto: [[0, 'feliz']]})]},
    // fala 12c - de onde ele quiser: no jogo, o boneco comemora na zona com o squad
    {seg: 2.30, lugar: 'campo', clima: 'dia', cam: cam(2.30, 860, 0, -248, 6), objetos: [{tipo: 'placa', x: 0, z: -170, y: 300, s: 0.9, texto: 'ZONA', cor: '#4b5320'}], atores: [boneco(-60, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), turma(4, -260, {arma: 'neon', acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(12, 160, {acao: [[0, 'festa']], rosto: [[0, 'feliz']]})], gelo: [{s: 0.5, x: -60, golpes: [1.2]}]},
    // fala 13a - mas confessa: Liso aponta para a camera, placa do fio de meio metro
    {seg: 1.88, lugar: 'vila', clima: 'dia', cam: cam(1.88, 600, -6, -260, 3), objetos: [{tipo: 'placa', x: 190, z: 40, y: 300, s: 0.65, texto: 'MEIO METRO', cor: '#4b5320'}], atores: [liso(-80, {vira: [[0, 0]], acao: [[0, 'aponta']], arma: 'controle', rosto: [[0, 'feliz']]})]},
    // fala 13b - volta ao quadro 1: boneco paradinho na zona, placa 8%
    {seg: 1.87, lugar: 'campo', clima: 'tarde', cam: cam(1.87, 820, 8, -250, 5), objetos: [{tipo: 'placa', x: -160, z: 40, y: 300, s: 0.75, texto: '8%', cor: '#4b5320'}, {tipo: 'placa', x: 300, z: -150, y: 270, s: 0.75, texto: 'ZONA', cor: '#4b5320'}], atores: [boneco(-160, {vira: [[0, 90]], acao: [[0, 'parado']], rosto: [[0, 'susto']]}), turma(4, 220, {z: -70, arma: 'neon', acao: [[0, 'aponta']]})]},
    // fala 13c - FIM E IMAGEM: ele jogando do quintal com o cabo de tres metros, mae ao fundo
    {seg: 1.88, lugar: 'campo', clima: 'dia', cam: cam(1.88, 880, 0, -246, 6), objetos: [{tipo: 'placa', x: 0, z: -190, y: 310, s: 1.0, texto: '3 METROS', cor: '#4b5320'}], atores: [liso(-80, {acao: [[0, 'senta']], arma: 'controle', texto: '100%', rosto: [[0, 'feliz']]}), mae(300, {z: -90, vira: [[0, -60]], acao: [[0, 'varre']], rosto: [[0, 'feliz']]}), turma(12, -330, {z: -60, acao: [[0, 'festa']], rosto: [[0, 'feliz']]})]},
  ],
  legendas: TEMPOS_FALAS.map((f) => [f.inicio, f.fim, f.texto] as [number, number, string]),
};
export const DUR_FF31DEZ09H = duracao3(filme09h);
export const FF31Dez09hCarregador: React.FC = () => <Filme3D m={filme09h} />;
