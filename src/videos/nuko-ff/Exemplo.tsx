/** Modelo do DIRETOR: 12 s descritos só em dados. Copie, troque os dados e registre em src/nuko-ff-entry.tsx. */
import React from 'react';
import {ELENCO, TURMA} from './cria';
import {duracao, Filme, FilmeF} from './filme';

const filme: FilmeF = {
  cenas: [
    {seg: 3, lugar: 'morro', frente: true, cam: [[0, {d: 1500, gira: -26, sobe: 10}], [3, {d: 1080, gira: 6, sobe: 5}]], nome: {s: 0.2, ate: 2.8, texto: 'X1 NO MORRO', cor: ['#fff3b8', '#ffb01f'], borda: '#ffc42e'},
      atores: [{id: 'a', skin: 'black', x: [[0, -760], [1.1, -230]], arma: 'ouro'}, {id: 'b', skin: 'thurzin', x: [[0.2, 760], [1.3, 235]], arma: 'neon'}]},
    {seg: 6.4, lugar: 'morro', cam: [[0, {d: 1450, gira: 18, sobe: 11}], [2.4, {d: 1250, gira: -8, sobe: 9}], [4.2, {d: 1080, gira: -18, sobe: 4, x: 60}]],
      atores: [{id: 'a', skin: 'black', x: [[0, -330], [1.2, -330], [1.9, -250]], acao: [[0.5, 'agacha'], [0.9, 'auto']], pulo: [[3.1, 260]], arma: 'ouro'}, {id: 'b', skin: 'thurzin', x: [[0, 300]], acao: [[0.4, 'agacha'], [1.5, 'auto'], [2.2, 'agacha']], arma: 'neon'}],
      gelo: [{s: 0.3, x: 150, golpes: [0.8, 1.5], quebra: 3}], tiros: [{s: 0.8, de: 'a', em: 'b', erra: true}, {s: 1.7, de: 'b', em: 'a', dano: 62}, {s: 2.3, de: 'a', em: 'b', dano: 48}, {s: 3.55, de: 'a', em: 'b', derruba: true, dano: 201, lento: true, conta: '1/1'}]},
    {seg: 2.6, lugar: 'fabrica', festa: true, cam: [[0, {d: 1200, gira: 20}], [2.6, {d: 980, gira: -6}]], atores: [{id: 'a', skin: 'black', x: [[0, 0]], acao: [[0, 'festa']], rosto: [[0, 'feliz']], vida: false}], fala: [{s: 0.4, ate: 2.5, de: 'a', texto: 'Mais um?'}]},
  ],
  legendas: [[0, 1.5, 'um contra *um*'], [1.5, 3, 'sem *desculpa*'], [9.4, 12, 'quem *viveu* sabe']],
};
export const DUR_EXEMPLO = duracao(filme);
export const Exemplo: React.FC = () => <Filme m={filme} />;

/** Modelo da VOLTA NO TEMPO: 8 anos em 5 s e a câmera chega no ano da história. */
const volta: FilmeF = {cenas: [{seg: 7, volta: {passo: 0.6, chegada: 'o morro', anos: [[2026, TURMA[11], 'praca'], [2025, TURMA[1], 'fabrica'], [2024, TURMA[8], 'campo'], [2023, TURMA[4], 'praca'], [2022, TURMA[13], 'morro'], [2021, TURMA[5], 'fabrica'], [2020, TURMA[10], 'morro']]}}], legendas: [[0, 1.8, 'em que ano *você* entrou?'], [4.2, 7, 'foi *aqui* que tudo parou']]};
export const DUR_EXEMPLO_VOLTA = duracao(volta);
export const ExemploVolta: React.FC = () => <Filme m={volta} />;

/** Modelo do MOMENTO VIVIDO: um X1 famoso visto pelo Liso, que perde justo o lance. O som segue enquanto a imagem trava. Título, narrador na frente e a piada em 10 s. */
const vivido: FilmeF = {
  cenas: [
    {seg: 2.6, lugar: 'morro', cam: [[0, {d: 1330, gira: -14, sobe: 6, y: -175}], [2.6, {d: 1230, gira: 8, sobe: 5, y: -175}]], titulo: {ate: 2.6, linhas: [['BLACK x THURZIN'], ['E TRAVOU', '#ffd23a']]}, narrador: {s: 0, ate: 2.6, esc: 2.1, rosto: [[0, 'feliz']]},
      atores: [{id: 'a', skin: 'black', x: [[0, -270]], arma: 'ouro', vida: false, s: 1.1}, {id: 'b', skin: 'thurzin', x: [[0, 270]], arma: 'neon', vida: false, s: 1.1}]},
    {seg: 5, lugar: 'morro', cam: [[0, {d: 1500, gira: 18, sobe: 10}], [2.2, {d: 1300, gira: -10, sobe: 7, y: -60}]],
      atores: [{id: 'a', skin: 'black', x: [[0, -760], [0.9, -270], [2, -270], [2.4, -200]], pulo: [[2.05, 270]], arma: 'ouro', acao: [[3.2, 'festa']], rosto: [[3.2, 'feliz']]}, {id: 'b', skin: 'thurzin', x: [[0, 760], [1, 250]], acao: [[1.3, 'agacha']], arma: 'neon'}],
      gelo: [{s: 1.1, x: 120, skin: 'rubro', golpes: [1.6], quebra: 2.4}], tiros: [{s: 1.6, de: 'a', em: 'b', erra: true}, {s: 2.6, de: 'a', em: 'b', derruba: true}], trava: {s: 2.15, ate: 4}, narrador: {s: 2.3, ate: 5, x: 600, rosto: [[0, 'normal'], [2.65, 'susto'], [4.1, 'triste']]}},
    {seg: 2.4, lugar: 'campo', festa: true, cam: [[0, {d: 1050, gira: 10, sobe: 5}], [2.4, {d: 930, gira: -4, sobe: 5}]], atores: [{id: 'l', skin: ELENCO.liso, x: [[0, 0]], rosto: [[0, 'triste']], vida: false, s: 1.15}]},
  ],
  legendas: [[0, 2.6, 'esperei a *semana* inteira'], [2.6, 4.7, 'vai *começar*'], [5.2, 6.6, 'o que *aconteceu?*'], [7.6, 10, 'todo mundo viu. *menos eu*']],
};
export const DUR_EXEMPLO_VIVIDO = duracao(vivido);
export const ExemploVivido: React.FC = () => <Filme m={vivido} />;
