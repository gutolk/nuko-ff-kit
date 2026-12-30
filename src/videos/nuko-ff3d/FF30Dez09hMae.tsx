/**
 * FF30Dez09hMae - Nuko Free Fire 3D, 30/12/2026 as 9h. Video para mandar do dia
 * (familia no centro, dentro do Free Fire). Roteiro: ff-mae-na-partida.json.
 * Vivencia, sem pessoa real. Mae: coque, roupa de casa, chinelo, vassoura.
 * Viradas: ela aprende o gelo ~15 s; 'e bot, ela ouviu' ~35 s.
 * Quadro 1 = capa. Fim e imagem (papeis trocados), sem pedido falado.
 */
import React from 'react';
import {ELENCO, TURMA} from '../nuko-ff/cria';
import type {Ator3, Cena3, Filme3F} from './contrato';
import {duracao3, Filme3D} from './Filme3D';

/**
 * TEMPOS DA VOZ REAL: duracao de cada fala (qa.dur_s dos blocks.json) dividida por
 * atempo 1.18 (montagem final acelera a narracao nesse fator), com pausa de 0.15 s
 * entre falas (a pausa entra no seg da ultima cena da fala; a legenda termina no fim
 * da voz). Duracao total: 72.58 s (alvo 1:05-1:20).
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
  {n: 1, inicio: 0.00, fim: 4.09, vozRealS: 4.83, texto: "*Minha mãe* entrou na minha partida. De *vassoura*, no meio do tiroteio."},
  {n: 2, inicio: 4.24, fim: 7.86, vozRealS: 4.27, texto: "Eu gritei: mãe, sai daí! E ela: só saio quando você *vier comer*."},
  {n: 3, inicio: 8.01, fim: 13.75, vozRealS: 6.77, texto: "Todo dia era assim. Ela chamava, e eu: *já vou, é a última!* Nunca era a última. E o prato esfriava."},
  {n: 4, inicio: 13.90, fim: 23.59, vozRealS: 11.43, texto: "Aí ela pediu para o vizinho instalar o jogo. Ele ensinou um botão só: o do *gelo*. Ela perguntou: esse protege? Protege. Então só preciso desse."},
  {n: 5, inicio: 23.74, fim: 30.88, vozRealS: 8.43, texto: "E lá estava ela, *atrás de mim*. Eu corria, ela corria. Eu subia o morro, ela ficava presa na pedra."},
  {n: 6, inicio: 31.03, fim: 34.56, vozRealS: 4.17, texto: "Meu squad perguntou: quem é essa? Eu falei: *é bot*. Ela ouviu."},
  {n: 7, inicio: 34.71, fim: 40.51, vozRealS: 6.84, texto: "*Última safe*. O squad caiu. Eu, com um de vida e sem bala. O cara veio para cima."},
  {n: 8, inicio: 40.66, fim: 47.34, vozRealS: 7.88, texto: "Fechei o olho. E subiu um *gelo* na minha frente. Ele deu a volta. Subiu outro. Ele pulou. Subiu mais um."},
  {n: 9, inicio: 47.49, fim: 49.97, vozRealS: 2.93, texto: "Era ela, apertando o *único botão* que sabia."},
  {n: 10, inicio: 50.12, fim: 53.28, vozRealS: 3.73, texto: "Ele gastou o pente inteiro. Eu peguei uma arma no chão, levantei e *acertei*."},
  {n: 11, inicio: 53.43, fim: 60.62, vozRealS: 8.48, texto: "O squad gritando: quem é essa *lenda*? E eu, baixinho: é minha mãe. Ela só disse: *agora vem comer*."},
  {n: 12, inicio: 60.77, fim: 65.19, vozRealS: 5.21, texto: "Na mesa tinha *dois pratos frios*. Ela também não tinha comido. Me esperava. Todo dia."},
  {n: 13, inicio: 65.34, fim: 72.58, vozRealS: 8.54, texto: "Hoje, quando ela chama, eu vou na primeira. E de noite é ela quem grita do quarto: *já vou, é a última!*"},
] as const;
export const TRILHAS = [
  {de: 0.00, ate: 7.86, trilha: 'ff-x1-batalha', volume: 'alta na abertura, -20 dB depois', nota: "tiroteio e susto"},
  {de: 8.01, ate: 13.75, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "todo dia era assim"},
  {de: 13.90, ate: 30.88, trilha: 'ff-modo-prime', volume: '-20 dB sob a voz', nota: "ela aprende o gelo e entra no jogo"},
  {de: 31.03, ate: 34.06, trilha: 'ff-encapuzado', volume: '-20 dB sob a voz', nota: "e bot. ela ouviu"},
  {de: 34.06, ate: 34.56, trilha: 'silencio', volume: '-', nota: "meio segundo no close dela"},
  {de: 34.71, ate: 53.28, trilha: 'ff-x1-final', volume: 'alta no lance', nota: "ultima safe, tres gelos, vitoria"},
  {de: 53.43, ate: 60.62, trilha: 'ff-highlight', volume: '-20 dB sob a voz', nota: "quem e essa lenda"},
  {de: 60.77, ate: 72.58, trilha: 'ff-lembranca', volume: '-20 dB sob a voz', nota: "dois pratos frios e fecho"},
] as const;

type Extra = Partial<Ator3>;
const at = (id: string, skin: Ator3['skin'], x: number, o: Extra = {}): Ator3 => ({id, skin, x: [[0, x]], vida: false, ...o});
const liso = (x: number, o: Extra = {}) => at('l', ELENCO.liso, x, o);
const turma = (i: number, x: number, o: Extra = {}) => at(`t${i}`, TURMA[i], x, o);
const cam = (seg: number, d: number, gira: number, y = -240, sobe = 4): Cena3['cam'] =>
  [[0, {d: d + 90, gira: gira - 7, y: y - 8, sobe: sobe + 2}], [Math.min(0.3, seg), {d, gira, y, sobe}], [seg, {d: d - 45, gira: gira + 6, y: y + 5, sobe}]];
const gente = (i: number, x: number, z: number, acao: 'festa' | 'parado' = 'festa') =>
  at(`t${i}`, TURMA[i], x, {z, vira: [[0, 180 - x / 14]], acao: [[0, acao]]});

// Mae: visual da turma com coque, roupa de casa, chinelo; arma = vassoura.
const MAE = {...TURMA[9], corte: 'coque' as const, blusa: '#c65b7c', manga: '#c65b7c', detalhe: '#ffd23a', calca: '#5b4a6e', pe: 'chinelo' as const, sapato: '#e8b4c8'};
const mae = (x: number, o: Extra = {}) => at('mae', MAE, x, {arma: 'vassoura', ...o});

export const filme09h: Filme3F = {
  cenas: [
    // fala 1 - quadro 1/capa: mae de vassoura no tiroteio, Liso atras do gelo
    {seg: 2.49, lugar: 'morro', clima: 'tarde', cam: cam(2.49, 920, -10, -215, 6), titulo: {ate: 2.6, linhas: [['MINHA MÃE'], ['ENTROU NO JOGO', '#ffd23a']]}, atores: [liso(-170, {acao: [[0, 'agacha'], [1.6, 'mira']], arma: 'ouro', rosto: [[0, 'susto']]}), mae(430, {x: [[0, 430], [1.9, 150]], acao: [[0, 'anda']], rosto: [[0, 'normal']]}), turma(11, -420, {z: -160, acao: [[0, 'mira']], arma: 'neon'})], gelo: [{s: 0.25, x: -60, golpes: [0.9, 1.5, 2.1]}], tiros: [{s: 0.9, de: 't11', em: 'l', erra: true}, {s: 1.5, de: 't11', em: 'l', erra: true}, {s: 2.2, de: 't11', em: 'l', erra: true}]},
    // fala 1b - ela para no meio do tiroteio, vassoura no ombro
    {seg: 1.75, lugar: 'morro', clima: 'tarde', cam: cam(1.75, 640, 12, -255, 4), titulo: {ate: 99, linhas: [['MINHA MÃE'], ['ENTROU NO JOGO', '#ffd23a']]}, atores: [mae(90, {acao: [[0, 'parado']], rosto: [[0, 'normal']]}), liso(-240, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]})]},
    // fala 2a - close no susto do Liso
    {seg: 1.89, lugar: 'morro', clima: 'tarde', cam: cam(1.89, 470, -8, -275, 2), atores: [liso(0, {acao: [[0, 'aponta']], rosto: [[0, 'susto']]})], fala: [{s: 0.15, ate: 1.7, de: 'l', texto: 'MÃE, SAI DAÍ!'}]},
    // fala 2b - close nela, bracos cruzados, bala passando atras
    {seg: 1.89, lugar: 'morro', clima: 'tarde', cam: cam(1.89, 500, 8, -270, 2), atores: [mae(0, {acao: [[0, 'cruza']], rosto: [[0, 'normal']]}), turma(11, -380, {z: -220, acao: [[0, 'mira']], arma: 'neon'})], tiros: [{s: 0.7, de: 't11', em: 'mae', erra: true}, {s: 1.3, de: 't11', em: 'mae', erra: true}]},
    // fala 3a - quarto, dia: ela chama, ele no celular
    {seg: 1.96, lugar: 'quarto', clima: 'dia', cam: cam(1.96, 620, -8, -265, 3), atores: [liso(-120, {arma: 'celular', acao: [[0, 'celular']], rosto: [[0, 'feliz']]}), mae(260, {z: -60, acao: [[0, 'cintura']], rosto: [[0, 'normal']]})], fala: [{s: 0.2, ate: 1.8, de: 'mae', texto: 'VEM COMER!'}]},
    // fala 3b - mesmo plano, tarde: ja vou, e a ultima
    {seg: 1.96, lugar: 'quarto', clima: 'tarde', cam: cam(1.96, 620, 0, -265, 3), atores: [liso(-120, {arma: 'celular', acao: [[0, 'celular']], rosto: [[0, 'convencido']]}), mae(260, {z: -60, acao: [[0, 'cruza']], rosto: [[0, 'normal']]})], fala: [{s: 0.2, ate: 1.8, de: 'l', texto: 'JÁ VOU, É A ÚLTIMA!'}]},
    // fala 3c - mesmo plano, noite: o prato esfriava (mesa + prato)
    {seg: 1.96, lugar: 'quarto', clima: 'noite', cam: cam(1.96, 660, 8, -255, 4), objetos: [{tipo: 'mesa', x: 120, z: 90, s: 0.9}, {tipo: 'bola', x: 70, z: 110, y: 118, s: 0.32, cor: '#f4f1ea'}], atores: [liso(-220, {arma: 'celular', acao: [[0, 'celular']], rosto: [[0, 'feliz']]})]},
    // fala 4a - PISTA: vila, vizinho instala o jogo
    {seg: 2.46, lugar: 'vila', clima: 'tarde', cam: cam(2.46, 720, -10, -250, 4), atores: [mae(-150, {acao: [[0, 'parado']], rosto: [[0, 'normal']]}), turma(14, 150, {acao: [[0, 'mostra']], arma: 'celular', rosto: [[0, 'feliz']]})]},
    // fala 4b - ele ensina um botao so: o do gelo
    {seg: 2.46, lugar: 'vila', clima: 'tarde', cam: cam(2.46, 640, 6, -255, 3), atores: [mae(-120, {acao: [[0, 'estende']], rosto: [[0, 'normal']]}), turma(14, 190, {acao: [[0, 'aponta']], arma: 'celular'})], gelo: [{s: 0.8, x: 30}]},
    // fala 4c - esse protege? ela levanta gelo na calcada
    {seg: 2.46, lugar: 'vila', clima: 'tarde', cam: cam(2.46, 760, -6, -245, 5), atores: [mae(-190, {acao: [[0.6, 'estende']], rosto: [[0, 'normal']]}), turma(14, 260, {acao: [[0, 'parado']], rosto: [[0, 'feliz']]})], gelo: [{s: 0.7, x: -40}, {s: 1.6, x: 90}]},
    // fala 4d - entao so preciso desse (aprova com a cabeca)
    {seg: 2.46, lugar: 'vila', clima: 'tarde', cam: cam(2.46, 500, 4, -268, 2), atores: [mae(0, {acao: [[0, 'cruza']], rosto: [[0, 'convencido']]})]},
    // fala 5a - ela atras dele, correndo
    {seg: 2.43, lugar: 'campo', clima: 'tarde', segue: 'l', cam: cam(2.43, 780, -24, -215, 4), atores: [liso(-420, {x: [[0, -420], [2.2, 260]], arma: 'ouro', rosto: [[0, 'susto']]}), mae(-620, {x: [[0, -620], [2.2, 40]], rosto: [[0, 'normal']]})]},
    // fala 5b - ele sobe o morro
    {seg: 2.43, lugar: 'morro', clima: 'tarde', segue: 'l', cam: cam(2.43, 760, 18, -220, 6), atores: [liso(-380, {x: [[0, -380], [2.2, 300]], arma: 'ouro'}), mae(-560, {x: [[0, -560], [2.2, -60]], rosto: [[0, 'normal']]})]},
    // fala 5c - ela presa na pedra (caixa = pedra)
    {seg: 2.43, lugar: 'morro', clima: 'tarde', cam: cam(2.43, 700, -8, -240, 5), objetos: [{tipo: 'cone', x: 60, z: 30, s: 1.6, cor: '#8a8f98'}], atores: [mae(-90, {acao: [[0, 'anda']], rosto: [[0, 'normal']]}), liso(330, {z: -90, acao: [[0, 'acena']], rosto: [[0, 'feliz']]})]},
    // fala 6a - squad pergunta quem e essa (virada ~35 s comeca)
    {seg: 1.84, lugar: 'morro', clima: 'tarde', cam: cam(1.84, 820, 10, -235, 5), atores: [turma(4, -240, {acao: [[0, 'aponta']], rosto: [[0, 'susto']]}), turma(12, -60, {acao: [[0, 'aponta']]}), liso(150, {acao: [[0, 'parado']], rosto: [[0, 'susto']]}), mae(360, {z: -70, acao: [[0, 'parado']]})], fala: [{s: 0.2, ate: 1.9, de: 't4', texto: 'QUEM É ESSA?'}]},
    // fala 6b - close nela olhando para a camera; 0,5 s de silencio
    {seg: 1.84, lugar: 'morro', clima: 'tarde', cam: cam(1.84, 460, 0, -280, 2), atores: [mae(0, {vira: [[0, 0]], acao: [[0, 'parado']], rosto: [[0, 'normal']]})]},
    // fala 7a - ultima safe, chuva, squad caido
    {seg: 2.98, lugar: 'campo', clima: 'chuva', cam: cam(2.98, 900, -12, -235, 6), atores: [turma(4, -260, {acao: [[0, 'caido']], rosto: [[0, 'susto']]}), turma(12, -60, {acao: [[0, 'caido']]}), liso(170, {acao: [[0, 'agacha']], arma: 'ouro', vida: true, rosto: [[0, 'susto']]})], tiros: [{s: 0.5, de: 't4', em: 'l', erra: true}]},
    // fala 7b - um de vida, sem bala; rival vem para cima (ff-x1-final entra)
    {seg: 2.98, lugar: 'campo', clima: 'chuva', cam: cam(2.98, 820, 14, -240, 5), atores: [liso(-190, {acao: [[0, 'agacha']], vida: true, rosto: [[0, 'susto']]}), turma(11, 460, {x: [[0, 460], [2.4, 130]], acao: [[0, 'mira']], arma: 'neon', rosto: [[0, 'bravo']]})], tiros: [{s: 1.0, de: 't11', em: 'l', erra: true}, {s: 1.8, de: 't11', em: 'l', erra: true}]},
    // fala 8a - O LANCE: primeiro gelo, camera lenta so aqui (tiro lento no gelo)
    {seg: 2.28, lugar: 'campo', clima: 'chuva', cam: cam(2.28, 780, -16, -250, 4), atores: [liso(-170, {acao: [[0, 'agacha']], rosto: [[0, 'triste']], olha: [[0, [0, 0.4]]]}), turma(11, 220, {acao: [[0, 'mira']], arma: 'neon'})], gelo: [{s: 0.6, x: -40, golpes: [1.3, 1.9]}], tiros: [{s: 1.3, de: 't11', em: 'l', erra: true, lento: true}, {s: 2.0, de: 't11', em: 'l', erra: true}]},
    // fala 8b - ele deu a volta, subiu outro
    {seg: 2.28, lugar: 'campo', clima: 'chuva', cam: cam(2.28, 800, 18, -245, 5), atores: [liso(-170, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), turma(11, 60, {x: [[0, 220], [1.2, 40]], zs: [[0, 0], [1.2, 130]], acao: [[0, 'mira']], arma: 'neon'})], gelo: [{s: 0.5, x: -60, z: 90, golpes: [1.4]}], tiros: [{s: 1.4, de: 't11', em: 'l', erra: true}]},
    // fala 8c - ele pulou, subiu mais um
    {seg: 2.28, lugar: 'campo', clima: 'chuva', cam: cam(2.28, 820, -6, -255, 6), atores: [liso(-170, {acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), turma(11, 90, {pulo: [[0.5, 260]], acao: [[0, 'mira']], arma: 'neon'})], gelo: [{s: 0.9, x: -30, z: 40, golpes: [1.6]}], tiros: [{s: 1.6, de: 't11', em: 'l', erra: true}]},
    // fala 9 - camera gira e revela a mae atras, levantando gelo sem parar
    {seg: 2.63, lugar: 'campo', clima: 'chuva', cam: [[0, {d: 760, gira: -34, y: -245, sobe: 5}], [2.63, {d: 700, gira: 30, y: -250, sobe: 4}]], atores: [liso(-60, {z: 60, acao: [[0, 'agacha']], rosto: [[0, 'susto']]}), mae(-300, {z: -110, acao: [[0, 'estende'], [0.9, 'parado'], [1.4, 'estende']], rosto: [[0, 'normal']]}), turma(11, 300, {acao: [[0, 'mira']], arma: 'neon'})], gelo: [{s: 0.4, x: 40, z: 30}, {s: 1.3, x: 110, z: -20}]},
    // fala 10a - rival sem bala; Liso pega arma no chao
    {seg: 1.66, lugar: 'campo', clima: 'chuva', cam: cam(1.66, 720, 10, -250, 4), atores: [turma(11, 230, {acao: [[0, 'cabeca']], rosto: [[0, 'susto']]}), liso(-150, {acao: [[0, 'cata'], [1.1, 'mira']], arma: 'ouro', rosto: [[0, 'bravo']]})]},
    // fala 10b - levanta e acerta; letreiro de vitoria
    {seg: 1.66, lugar: 'campo', clima: 'tarde', cam: cam(1.66, 760, -12, -245, 5), objetos: [{tipo: 'placa', x: 0, z: -300, y: 240, s: 1.5, texto: 'VITÓRIA', cor: '#4b5320'}], atores: [liso(-170, {acao: [[0, 'mira']], arma: 'ouro', rosto: [[0, 'feliz']]}), turma(11, 220, {acao: [[0, 'parado']], vida: true, rosto: [[0, 'susto']]})], tiros: [{s: 0.8, de: 'l', em: 't11', derruba: true, lento: true, dano: 201}], som: [[1.0, 'ff-vitoria', 0.55]]},
    // fala 11a - squad gritando quem e essa lenda
    {seg: 2.62, lugar: 'campo', clima: 'tarde', festa: true, cam: cam(2.62, 880, -8, -250, 6), atores: [turma(4, -280, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), turma(12, -90, {acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), liso(130, {acao: [[0, 'parado']], rosto: [[0, 'triste']]}), mae(340, {acao: [[0, 'parado']]})], fala: [{s: 0.2, ate: 2.1, de: 't4', texto: 'QUE LENDA É ESSA?'}]},
    // fala 11b - e minha mae, baixinho; ela aponta para fora
    {seg: 2.62, lugar: 'campo', clima: 'tarde', cam: cam(2.62, 640, 8, -260, 3), atores: [liso(-140, {acao: [[0, 'cabeca']], rosto: [[0, 'triste']]}), mae(180, {acao: [[0, 'aponta']], rosto: [[0, 'normal']]})], fala: [{s: 1.2, ate: 2.8, de: 'mae', texto: 'AGORA VEM COMER.'}]},
    // fala 11c - turma comemora atras, mae de vassoura no meio
    {seg: 2.10, lugar: 'campo', clima: 'tarde', festa: true, cam: cam(2.10, 860, 4, -255, 6), atores: [turma(4, -260, {acao: [[0, 'festa']], rosto: [[0, 'feliz']]}), turma(12, 260, {acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}), mae(0, {acao: [[0, 'cruza']]}), liso(-110, {z: 70, rosto: [[0, 'triste']]})]},
    // fala 12a - dois pratos frios na mesa (discos sobre a mesa)
    {seg: 2.29, lugar: 'quarto', clima: 'tarde', cam: cam(2.29, 680, -6, -250, 4), objetos: [{tipo: 'mesa', x: 0, z: 60, s: 1.15}, {tipo: 'bola', x: -75, z: 85, y: 152, s: 0.36, cor: '#f4f1ea'}, {tipo: 'bola', x: 75, z: 85, y: 152, s: 0.36, cor: '#f4f1ea'}], atores: [mae(-230, {z: -40, acao: [[0, 'senta']], rosto: [[0, 'normal']]}), liso(240, {z: -40, acao: [[0, 'senta']], rosto: [[0, 'triste']]})]},
    // fala 12b - ela tambem nao tinha comido; me esperava
    {seg: 2.29, lugar: 'quarto', clima: 'tarde', cam: cam(2.29, 520, 6, -268, 2), atores: [mae(0, {acao: [[0, 'senta']], rosto: [[0, 'normal']], olha: [[0, [0.5, 0.1]]]})]},
    // fala 13a - volta ao quadro 1, papeis trocados: ela no celular, ele de vassoura
    {seg: 2.59, lugar: 'morro', clima: 'tarde', cam: cam(2.59, 900, 10, -220, 6), atores: [mae(-170, {arma: 'celular', acao: [[0, 'celular']], rosto: [[0, 'feliz']]}), liso(170, {arma: 'vassoura', acao: [[0, 'varre']], rosto: [[0, 'normal']]})], gelo: [{s: 0.3, x: -40}]},
    // fala 13a2 - ele chama da porta, de vassoura
    {seg: 2.07, lugar: 'quarto', clima: 'noite', cam: cam(2.07, 600, 8, -262, 3), atores: [liso(160, {acao: [[0, 'cintura']], arma: 'vassoura', rosto: [[0, 'normal']]}), mae(-220, {z: -60, arma: 'celular', acao: [[0, 'celular']], rosto: [[0, 'feliz']]})], fala: [{s: 0.2, ate: 1.8, de: 'l', texto: 'MÃE, VEM COMER!'}]},
    // fala 13b - de noite ela grita do quarto. Corta.
    {seg: 2.54, lugar: 'quarto', clima: 'noite', cam: cam(2.59, 640, -8, -260, 3), atores: [mae(-140, {arma: 'celular', acao: [[0, 'celular']], rosto: [[0, 'feliz']]}), liso(230, {z: -50, arma: 'vassoura', acao: [[0, 'cruza']], rosto: [[0, 'normal']]})], fala: [{s: 0.8, ate: 2.9, de: 'mae', texto: 'JÁ VOU, É A ÚLTIMA!'}]},
  ],
  legendas: TEMPOS_FALAS.map((f) => [f.inicio, f.fim, f.texto] as [number, number, string]),
};
export const DUR_FF30DEZ09H = duracao3(filme09h);
export const FF30Dez09hMae: React.FC = () => <Filme3D m={filme09h} />;
