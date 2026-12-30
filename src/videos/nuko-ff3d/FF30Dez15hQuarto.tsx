/**
 * FF30Dez15hQuarto - Nuko Free Fire 3D, 30/12/2026 as 15h.
 * Roteiro: ff-quarto-do-squad.json. Vivencia, sem pessoa real, sem piada com
 * deficiencia e sem xingar. Aleatorio cinza, baixinho, sem skin.
 * Viradas: agacha duas vezes ~15 s; squad na janela ~35 s.
 * Quadro 1 = capa com texto ELE NUNCA FALOU NADA. Usa caido, nunca derruba,
 * para os tres do squad. Fim e imagem (quatro agachando), sem pedido falado.
 */
import React from 'react';
import {ELENCO, TURMA} from '../nuko-ff/cria';
import type {Ator3, Cena3, Filme3F} from './contrato';
import {duracao3, Filme3D} from './Filme3D';

/**
 * TEMPOS DA VOZ REAL: duracao de cada fala (qa.dur_s dos blocks.json) dividida por
 * atempo 1.18 (montagem final acelera a narracao nesse fator), com pausa de 0.15 s
 * entre falas (a pausa entra no seg da ultima cena da fala; a legenda termina no fim
 * da voz). Duracao total: 77.17 s (alvo 1:05-1:20).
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
  {n: 1, inicio: 0.00, fim: 5.23, vozRealS: 6.17, texto: "O quarto do squad *nunca falou nada*. Três no chão, gritando. E ele em pé, quietinho."},
  {n: 2, inicio: 5.38, fim: 12.99, vozRealS: 8.98, texto: "A gente era um trio. Faltava um, e o jogo mandou um *aleatório*. Roupa simples, sem skin nenhuma."},
  {n: 3, inicio: 13.14, fim: 17.05, vozRealS: 4.61, texto: "Falei: tem como ligar o microfone? Ele *agachou. Duas vezes*. O meu amigo falou: é bot."},
  {n: 4, inicio: 17.20, fim: 25.03, vozRealS: 9.24, texto: "Perguntei de onde ele era. Agachou duas vezes. Pedi bala. Ele largou a bala no chão e agachou. Beleza: é um *bot bonzinho*."},
  {n: 5, inicio: 25.18, fim: 32.38, vozRealS: 8.50, texto: "Aí ele parou, olhou para uma casa e agachou *sem parar*. A gente riu e passou correndo na frente."},
  {n: 6, inicio: 32.53, fim: 34.68, vozRealS: 2.54, texto: "Tinha um *squad inteiro* naquela janela."},
  {n: 7, inicio: 34.83, fim: 41.61, vozRealS: 8.00, texto: "Caí eu. Caiu o segundo. Caiu o terceiro. E os três mandando ao mesmo tempo: *me levanta! Sobe gelo! Aqui!*"},
  {n: 8, inicio: 41.76, fim: 48.84, vozRealS: 8.35, texto: "Ele não respondeu. Subiu um gelo. Levantou um. Subiu outro. Levantou o outro. Eu fui o *último*."},
  {n: 9, inicio: 48.99, fim: 55.68, vozRealS: 7.90, texto: "Faltava uma dupla. Ele olhou para a pedra e agachou. Dessa vez, a gente *parou*. E olhou para a pedra também."},
  {n: 10, inicio: 55.83, fim: 56.43, vozRealS: 0.71, texto: "Estavam os dois ali."},
  {n: 11, inicio: 59.98, fim: 64.60, vozRealS: 5.45, texto: "A gente gritou: quem é você, mano? Ele agachou duas vezes. E aí *caiu a ficha*."},
  {n: 12, inicio: 64.75, fim: 72.50, vozRealS: 9.14, texto: "Não era bot. Era *oi*. Era *cuidado*. Era *valeu*. Ele falou a partida inteira. Quem não ouviu foi a gente."},
  {n: 13, inicio: 72.65, fim: 77.17, vozRealS: 5.33, texto: "Eu nem lembro o nome dele. Só lembro que, no fim, os *quatro agacharam juntos*."},
] as const;
export const TRILHAS = [
  {de: 0.00, ate: 25.03, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "quadro 1, trio, agachadas"},
  {de: 25.18, ate: 34.18, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: "casa e janela"},
  {de: 34.18, ate: 34.68, trilha: 'silencio', volume: '-', nota: "meio segundo na janela"},
  {de: 34.83, ate: 41.61, trilha: 'ff-modo-prime', volume: '-20 dB sob a voz', nota: "tres caidos"},
  {de: 41.76, ate: 55.68, trilha: 'ff-highlight', volume: 'subindo, -20 dB sob a voz', nota: "resgate e pedra"},
  {de: 55.83, ate: 59.83, trilha: 'ff-x1-final', volume: 'alta', nota: "o lance (inclui GAP sem narracao)"},
  {de: 59.98, ate: 64.60, trilha: 'ff-highlight', volume: '-20 dB sob a voz', nota: "caiu a ficha"},
  {de: 64.75, ate: 77.17, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "oi, cuidado, valeu; fecho"},
] as const;

type Extra = Partial<Ator3>;
const at = (id: string, skin: Ator3['skin'], x: number, o: Extra = {}): Ator3 => ({id, skin, x: [[0, x]], vida: false, ...o});
const liso = (x: number, o: Extra = {}) => at('l', ELENCO.liso, x, o);
const turma = (i: number, x: number, o: Extra = {}) => at(`t${i}`, TURMA[i], x, o);
const cam = (seg: number, d: number, gira: number, y = -240, sobe = 4): Cena3['cam'] =>
  [[0, {d: d + 90, gira: gira - 7, y: y - 8, sobe: sobe + 2}], [Math.min(0.3, seg), {d, gira, y, sobe}], [seg, {d: d - 45, gira: gira + 6, y: y + 5, sobe}]];
const gente = (i: number, x: number, z: number, acao: 'festa' | 'parado' = 'festa') =>
  at(`t${i}`, TURMA[i], x, {z, vira: [[0, 180 - x / 14]], acao: [[0, acao]]});

// Aleatorio: roupa simples cinza, sem skin, baixinho (s 0,82). Sem piada com deficiencia.
const CINZA = {pele: '#c98a5e', cabelo: '#3a3a42', corte: 'curto' as const, blusa: '#8a8f98', manga: '#8a8f98', calca: '#6b7078', sapato: '#4a4f58'};
const cinza = (x: number, o: Extra = {}) => at('q', CINZA, x, {s: 0.82, ...o});
const agacha2 = (ini = 0.3): Ator3['acao'] => [[ini, 'agacha'], [ini + 0.55, 'parado'], [ini + 0.95, 'agacha'], [ini + 1.5, 'parado']];

export const filme15h: Filme3F = {
  cenas: [
    // fala 1 - quadro 1/capa: tres caidos gritando, ele em pe quietinho (texto ELE NUNCA FALOU NADA)
    {seg: 2.69, lugar: 'campo', clima: 'tarde', cam: cam(2.69, 940, -8, -245, 6), titulo: {ate: 2.6, linhas: [['ELE NUNCA'], ['FALOU NADA', '#ffd23a']]}, objetos: [{tipo: 'placa', x: 0, z: 150, y: 300, s: 0.5, texto: 'SEM MIC', cor: '#2a2a4a'}], atores: [liso(-280, {acao: [[0, 'caido']], rosto: [[0, 'susto']]}), turma(4, -110, {z: 60, acao: [[0, 'caido']], rosto: [[0, 'susto']]}), turma(12, 250, {acao: [[0, 'caido']]}), cinza(60, {z: -40, vira: [[0, 0]], acao: [[0, 'parado']], rosto: [[0, 'normal']]})], fala: [{s: 0.4, ate: 2.2, de: 'l', texto: 'ME LEVANTA!'}, {s: 1.2, ate: 3.0, de: 't12', texto: 'SOBE GELO!'}]},
    // fala 1b - close no baixinho, microfone riscado
    {seg: 2.69, lugar: 'campo', clima: 'tarde', cam: cam(2.69, 520, 6, -265, 3), objetos: [{tipo: 'placa', x: 150, z: 60, y: 260, s: 0.45, texto: 'SEM MIC', cor: '#2a2a4a'}], atores: [cinza(-40, {vira: [[0, 0]], acao: [[0, 'parado']], rosto: [[0, 'normal']]}), liso(-300, {z: 80, acao: [[0, 'caido']], rosto: [[0, 'susto']]})]},
    // fala 2a - vila: trio colorido esperando
    {seg: 2.59, lugar: 'vila', clima: 'tarde', cam: cam(2.59, 800, -10, -250, 5), atores: [liso(-220, {arma: 'ouro', rosto: [[0, 'feliz']]}), turma(4, -40, {arma: 'neon', rosto: [[0, 'feliz']]}), turma(12, 150, {rosto: [[0, 'feliz']]})]},
    // fala 2b - o aleatorio cinza chega andando
    {seg: 2.59, lugar: 'vila', clima: 'tarde', cam: cam(2.59, 820, 10, -250, 5), atores: [liso(-260, {arma: 'ouro', rosto: [[0, 'normal']]}), turma(4, -90, {arma: 'neon'}), turma(12, 60, {}), cinza(560, {x: [[0, 560], [2.3, 250]], acao: [[0, 'anda']], rosto: [[0, 'normal']]})]},
    // fala 2c - roupa simples, sem skin: contraste com o trio
    {seg: 2.59, lugar: 'vila', clima: 'tarde', cam: cam(2.59, 640, 0, -258, 3), atores: [cinza(120, {vira: [[0, 0]], acao: [[0, 'parado']]}), turma(4, -220, {arma: 'neon', rosto: [[0, 'convencido']]}), liso(-60, {arma: 'ouro', rosto: [[0, 'normal']]})]},
    // fala 3a - PISTA: tem como ligar o microfone? (virada ~15 s)
    {seg: 2.03, lugar: 'vila', clima: 'tarde', cam: cam(2.03, 680, -8, -255, 3), atores: [liso(-170, {acao: [[0, 'aponta']], rosto: [[0, 'normal']]}), cinza(150, {acao: [[0, 'parado']]})], fala: [{s: 0.2, ate: 1.9, de: 'l', texto: 'LIGA O MIC?'}]},
    // fala 3b - ele agacha duas vezes; amigo: e bot
    {seg: 2.03, lugar: 'vila', clima: 'tarde', cam: cam(2.03, 700, 8, -255, 3), atores: [cinza(60, {acao: agacha2(0.25), rosto: [[0, 'normal']]}), turma(4, -240, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), liso(280, {rosto: [[0, 'normal']]})], fala: [{s: 1.1, ate: 2.4, de: 't4', texto: 'É BOT.'}]},
    // fala 4a - de onde ele era? agacha duas vezes
    {seg: 2.66, lugar: 'campo', clima: 'tarde', cam: cam(2.66, 720, -10, -252, 4), atores: [liso(-200, {acao: [[0, 'aponta']]}), cinza(110, {acao: agacha2(0.5)})]},
    // fala 4b - pedi bala: ele larga a bala no chao e agacha
    {seg: 2.66, lugar: 'campo', clima: 'tarde', cam: cam(2.66, 700, 8, -255, 3), objetos: [{tipo: 'caixa_som', x: -20, z: 110, s: 0.35, de: 1.0}], atores: [cinza(90, {acao: [[0.3, 'cata'], [1.1, 'estende'], [1.7, 'agacha'], [2.2, 'parado']]}), liso(-230, {rosto: [[0, 'susto']]})]},
    // fala 4c - beleza: bot bonzinho (trio ri)
    {seg: 2.66, lugar: 'campo', clima: 'tarde', cam: cam(2.66, 780, 0, -250, 4), atores: [liso(-240, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), turma(4, -60, {acao: [[0, 'ri']], rosto: [[0, 'feliz']]}), turma(12, 110, {acao: [[0, 'festa']]}), cinza(300, {acao: [[0, 'parado']]})]},
    // fala 5a - ele para, olha para a casa e agacha sem parar
    {seg: 2.62, lugar: 'vila', clima: 'tarde', cam: cam(2.62, 760, -12, -248, 5), atores: [cinza(-160, {vira: [[0, 55]], acao: [[0.3, 'agacha'], [0.9, 'parado'], [1.3, 'agacha'], [1.9, 'parado'], [2.3, 'agacha']]}), liso(120, {rosto: [[0, 'normal']]}), turma(4, 280, {})]},
    // fala 5b - a gente riu e passou correndo na frente
    {seg: 2.62, lugar: 'vila', clima: 'tarde', segue: 'l', cam: cam(2.62, 800, -22, -230, 4), atores: [liso(-460, {x: [[0, -460], [2.6, 340]], arma: 'ouro', rosto: [[0, 'feliz']]}), turma(4, -620, {x: [[0, -620], [2.6, 180]], arma: 'neon', rosto: [[0, 'feliz']]}), turma(12, -760, {x: [[0, -760], [2.6, 40]], rosto: [[0, 'feliz']]}), cinza(60, {z: -90, vira: [[0, 55]], acao: [[0, 'agacha']]})]},
    // fala 5c - close nele agachando, trio ja longe
    {seg: 2.10, lugar: 'vila', clima: 'tarde', cam: cam(2.10, 540, 10, -265, 3), atores: [cinza(0, {vira: [[0, 55]], acao: [[0.2, 'agacha'], [0.8, 'parado'], [1.2, 'agacha']]})]},
    // fala 6 - close na janela: quatro miras (virada ~35 s); silencio depois
    {seg: 2.30, lugar: 'fabrica', clima: 'tarde', cam: cam(2.30, 860, 0, -255, 5), atores: [turma(11, -300, {z: -120, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]}), turma(7, -110, {z: -90, acao: [[0, 'mira']], arma: 'ouro'}), turma(2, 90, {z: -110, acao: [[0, 'mira']], arma: 'neon'}), turma(10, 290, {z: -80, acao: [[0, 'mira']], arma: 'ouro'})]},
    // fala 7a - cai eu (caido, nunca derruba)
    {seg: 2.31, lugar: 'campo', clima: 'tarde', cam: cam(2.31, 760, -14, -248, 5), atores: [liso(-160, {acao: [[0.5, 'caido']], rosto: [[0, 'susto']]}), turma(4, 60, {arma: 'neon'}), turma(12, 240, {}), cinza(400, {z: -70, acao: [[0, 'parado']]})], tiros: [{s: 0.4, de: 't4', em: 'l', erra: true}]},
    // fala 7b - caiu o segundo, caiu o terceiro
    {seg: 2.31, lugar: 'campo', clima: 'tarde', cam: cam(2.31, 820, 10, -250, 5), atores: [liso(-280, {acao: [[0, 'caido']], rosto: [[0, 'susto']]}), turma(4, -90, {acao: [[0.4, 'caido']], rosto: [[0, 'susto']]}), turma(12, 120, {acao: [[1.2, 'caido']]}), cinza(340, {z: -60, acao: [[0, 'parado']]})]},
    // fala 7c - os tres mandando ao mesmo tempo (volta ao quadro 1)
    {seg: 2.31, lugar: 'campo', clima: 'tarde', cam: cam(2.31, 920, -6, -250, 6), atores: [liso(-280, {acao: [[0, 'caido']], rosto: [[0, 'susto']]}), turma(4, -100, {z: 60, acao: [[0, 'caido']]}), turma(12, 250, {acao: [[0, 'caido']]}), cinza(60, {z: -40, vira: [[0, 0]], acao: [[0, 'parado']]})], fala: [{s: 0.2, ate: 1.8, de: 'l', texto: 'ME LEVANTA!'}, {s: 0.9, ate: 2.4, de: 't4', texto: 'SOBE GELO!'}, {s: 1.5, ate: 2.9, de: 't12', texto: 'AQUI!'}]},
    // fala 8a - ele nao respondeu: gelo + estende, levanta um
    {seg: 2.41, lugar: 'campo', clima: 'tarde', cam: cam(2.41, 800, -12, -248, 5), atores: [cinza(40, {acao: [[0.4, 'estende'], [1.3, 'parado']]}), turma(4, -170, {acao: [[0, 'caido'], [1.6, 'parado']], rosto: [[0, 'susto']]}), liso(-360, {z: 70, acao: [[0, 'caido']]}), turma(12, 280, {acao: [[0, 'caido']]})], gelo: [{s: 0.4, x: -60, golpes: [1.2, 1.8]}]},
    // fala 8b - subiu outro, levantou o outro
    {seg: 2.41, lugar: 'campo', clima: 'tarde', cam: cam(2.41, 800, 12, -248, 5), atores: [cinza(120, {acao: [[0.4, 'estende'], [1.3, 'parado']]}), turma(12, 300, {acao: [[0, 'caido'], [1.6, 'parado']], rosto: [[0, 'susto']]}), turma(4, -220, {acao: [[0, 'parado']], arma: 'neon'}), liso(-380, {z: 70, acao: [[0, 'caido']]})], gelo: [{s: 0.4, x: 210, golpes: [1.2]}]},
    // fala 8c - eu fui o ultimo
    {seg: 2.41, lugar: 'campo', clima: 'tarde', cam: cam(2.41, 720, -6, -255, 4), atores: [cinza(-40, {acao: [[0.4, 'estende'], [1.4, 'parado']]}), liso(-260, {acao: [[0, 'caido'], [1.7, 'parado']], rosto: [[0, 'susto']]}), turma(4, 190, {arma: 'neon'}), turma(12, 350, {})], gelo: [{s: 0.4, x: -150, golpes: [1.3]}]},
    // fala 9a - faltava uma dupla; ele olha para a pedra e agacha
    {seg: 2.44, lugar: 'morro', clima: 'tarde', cam: cam(2.44, 860, -10, -245, 6), objetos: [{tipo: 'cone', x: 330, z: -120, s: 2.2, cor: '#8a8f98'}], atores: [liso(-300, {arma: 'ouro'}), turma(4, -140, {arma: 'neon'}), turma(12, 10, {}), cinza(170, {vira: [[0, 60]], acao: agacha2(0.8)})]},
    // fala 9b - dessa vez a gente parou e olhou para a pedra tambem
    {seg: 2.44, lugar: 'morro', clima: 'tarde', cam: cam(2.44, 880, 8, -248, 6), objetos: [{tipo: 'cone', x: 330, z: -120, s: 2.2, cor: '#8a8f98'}], atores: [liso(-300, {vira: [[0, 55]], arma: 'ouro', rosto: [[0, 'susto']]}), turma(4, -140, {vira: [[0, 55]], arma: 'neon'}), turma(12, 10, {vira: [[0, 55]]}), cinza(170, {vira: [[0, 60]], acao: [[0, 'parado']]})]},
    // fala 9c - close na pedra, dupla se mexendo atras dela
    {seg: 1.95, lugar: 'morro', clima: 'tarde', cam: cam(1.95, 620, 18, -260, 4), objetos: [{tipo: 'cone', x: 120, z: -60, s: 2.0, cor: '#8a8f98'}], atores: [turma(11, 300, {z: -110, acao: [[0, 'agacha']], arma: 'neon', rosto: [[0, 'bravo']]}), cinza(-260, {vira: [[0, 60]], acao: [[0, 'parado']]})]},
    // fala 10 - estavam os dois ali (lance comeca; trilha alta)
    {seg: 0.75, lugar: 'morro', clima: 'tarde', cam: cam(0.75, 780, 16, -250, 5), objetos: [{tipo: 'cone', x: 250, z: -100, s: 2.0, cor: '#8a8f98'}], atores: [turma(11, 330, {z: -60, acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]}), turma(7, 150, {z: -130, acao: [[0, 'agacha']], arma: 'ouro'}), liso(-260, {acao: [[0, 'mira']], arma: 'ouro'}), cinza(-60, {acao: [[0, 'agacha']]})]},
    // GAP de musica apos a fala 10 - O LANCE: 3,4 s sem narracao, trilha alta, uma camera lenta, vitoria
    {seg: 1.70, lugar: 'morro', clima: 'tarde', cam: cam(1.70, 860, -18, -245, 6), objetos: [{tipo: 'cone', x: 300, z: -110, s: 2.0, cor: '#8a8f98'}, {tipo: 'placa', x: 0, z: -320, y: 260, s: 1.4, texto: 'VITÓRIA', cor: '#4b5320', de: 2.2}], atores: [liso(-300, {acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]}), turma(4, -130, {acao: [[0, 'mira']], arma: 'neon'}), turma(12, 20, {acao: [[0, 'mira']], arma: 'ouro'}), cinza(150, {acao: [[0.5, 'estende'], [1.6, 'agacha']]}), turma(11, 360, {z: -60, acao: [[0, 'mira']], arma: 'neon', vida: true, rosto: [[0, 'bravo']]}), turma(7, 210, {z: -140, acao: [[0, 'agacha']], arma: 'ouro', vida: true})], gelo: [{s: 0.5, x: 90, golpes: [1.1, 1.7]}], tiros: [{s: 1.1, de: 't11', em: 'l', erra: true}, {s: 1.45, de: 'l', em: 't7', derruba: true, dano: 150}]},
    // GAP 2 - queda em camera lenta e vitoria
    {seg: 1.70, lugar: 'morro', clima: 'tarde', cam: cam(1.70, 800, 14, -248, 5), objetos: [{tipo: 'placa', x: 0, z: -320, y: 260, s: 1.4, texto: 'VITÓRIA', cor: '#4b5320', de: 0.6}], atores: [liso(-280, {acao: [[0, 'mira'], [1.0, 'comemora']], arma: 'ouro', rosto: [[0, 'feliz']]}), turma(4, -100, {acao: [[0, 'mira']], arma: 'neon'}), cinza(90, {acao: [[0, 'agacha']]}), turma(11, 330, {z: -60, acao: [[0, 'parado']], vida: true, rosto: [[0, 'susto']]})], tiros: [{s: 0.5, de: 't4', em: 't11', derruba: true, lento: true, dano: 201}], som: [[0.9, 'ff-vitoria', 0.55]]},
    // fala 11a - quem e voce, mano? (closes dos tres)
    {seg: 2.38, lugar: 'morro', clima: 'tarde', cam: cam(2.38, 700, -10, -258, 3), atores: [liso(-220, {acao: [[0, 'aponta']], rosto: [[0, 'susto']]}), turma(4, -40, {rosto: [[0, 'susto']]}), turma(12, 130, {rosto: [[0, 'susto']]}), cinza(310, {acao: [[0, 'parado']]})], fala: [{s: 0.2, ate: 2.0, de: 'l', texto: 'QUEM É VOCÊ, MANO?'}]},
    // fala 11b - ele agacha duas vezes; caiu a ficha
    {seg: 2.38, lugar: 'morro', clima: 'tarde', cam: cam(2.38, 620, 8, -262, 3), atores: [cinza(60, {acao: agacha2(0.3)}), liso(-240, {rosto: [[0, 'susto']], olha: [[0, [0.6, 0]]]})]},
    // fala 12a - replay: era OI (palavra sobre a agachada)
    {seg: 2.63, lugar: 'vila', clima: 'tarde', cam: cam(2.63, 640, -8, -258, 3), objetos: [{tipo: 'placa', x: 60, z: 80, y: 300, s: 0.7, texto: 'OI', cor: '#4b5320'}], atores: [cinza(60, {acao: agacha2(0.3)}), liso(-220, {acao: [[0, 'aponta']]})]},
    // fala 12b - replay: era CUIDADO (janela)
    {seg: 2.63, lugar: 'vila', clima: 'tarde', cam: cam(2.63, 680, 8, -255, 4), objetos: [{tipo: 'placa', x: -40, z: 80, y: 300, s: 0.85, texto: 'CUIDADO', cor: '#4b5320'}], atores: [cinza(-40, {vira: [[0, 55]], acao: [[0.3, 'agacha'], [1.0, 'parado'], [1.4, 'agacha']]}), liso(220, {x: [[0, 220], [2.2, 420]], arma: 'ouro', rosto: [[0, 'feliz']]})]},
    // fala 12c - replay: era VALEU (resgate); quem nao ouviu foi a gente
    {seg: 2.63, lugar: 'campo', clima: 'tarde', cam: cam(2.63, 760, 0, -250, 5), objetos: [{tipo: 'placa', x: 40, z: 90, y: 300, s: 0.8, texto: 'VALEU', cor: '#4b5320'}], atores: [cinza(40, {acao: [[0.4, 'estende'], [1.4, 'parado']]}), liso(-220, {acao: [[0, 'caido'], [1.7, 'parado']], rosto: [[0, 'susto']]}), turma(4, 260, {arma: 'neon'})], gelo: [{s: 0.4, x: -130, golpes: [1.3]}]},
    // fala 13a - nao lembro o nome dele
    {seg: 2.26, lugar: 'morro', clima: 'tarde', cam: cam(2.26, 820, -8, -248, 6), atores: [liso(-280, {arma: 'ouro', rosto: [[0, 'normal']]}), turma(4, -110, {arma: 'neon'}), turma(12, 50, {}), cinza(210, {acao: [[0, 'parado']]})]},
    // fala 13b - os quatro agacham juntos; corta no meio do movimento
    {seg: 2.29, lugar: 'morro', clima: 'tarde', cam: cam(2.26, 860, 6, -250, 6), atores: [liso(-280, {acao: [[0.4, 'agacha'], [1.1, 'parado'], [1.6, 'agacha']], rosto: [[0, 'feliz']]}), turma(4, -110, {acao: [[0.4, 'agacha'], [1.1, 'parado'], [1.6, 'agacha']], rosto: [[0, 'feliz']]}), turma(12, 50, {acao: [[0.4, 'agacha'], [1.1, 'parado'], [1.6, 'agacha']]}), cinza(210, {acao: [[0.4, 'agacha'], [1.1, 'parado'], [1.6, 'agacha']]})]},
  ],
  legendas: TEMPOS_FALAS.map((f) => [f.inicio, f.fim, f.texto] as [number, number, string]),
};
export const DUR_FF30DEZ15H = duracao3(filme15h);
export const FF30Dez15hQuarto: React.FC = () => <Filme3D m={filme15h} />;
