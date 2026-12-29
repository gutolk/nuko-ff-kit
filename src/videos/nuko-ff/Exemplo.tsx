/** Modelo do DIRETOR: 12 s descritos só em dados. Copie, troque os dados e registre em src/nuko-ff-entry.tsx. */
import React from 'react';
import {ELENCO, TURMA} from './cria';
import {Caixa} from './efeitos';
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

/** Modelo do MOMENTO VIVIDO: um X1 famoso visto pelo Liso no celular, que trava justo no lance. Plano curto, um gesto por plano, e a piada em 10 s. */
const LISO = {id: 'l', skin: ELENCO.liso, vida: false} as const;
const vivido: FilmeF = {
  cenas: [
    {seg: 1.9, lugar: 'morro', cam: [[0, {d: 1340, gira: -12, sobe: 6, y: -120}], [1.9, {d: 1210, gira: 7, sobe: 5, y: -125}]], titulo: {ate: 1.9, linhas: [['BLACK x THURZIN'], ['E TRAVOU', '#ffd23a']]}, narrador: {s: 0, ate: 1.9, rosto: [[0, 'feliz']]},
      atores: [{id: 'a', skin: 'black', x: [[0, -300], [0.5, -250]], acao: [[1.25, 'agacha'], [1.6, 'mira']], arma: 'ouro', vida: false, s: 1.1}, {id: 'b', skin: 'thurzin', x: [[0, 260]], face: [[0, -1]], acao: [[0.4, 'agacha'], [0.9, 'mira']], arma: 'neon', vida: false, s: 1.1}], tiros: [{s: 0.45, de: 'a', em: 'b', erra: true}, {s: 1.3, de: 'b', em: 'a', erra: true}]},
    {seg: 1.3, lugar: 'quarto', cam: [[0, {d: 760, y: -270, gira: -5, sobe: 2}], [1.3, {d: 620, y: -275, gira: 3, sobe: 2}]], atores: [{...LISO, x: [[0, 0]], arma: 'celular', acao: [[0, 'celular']], rosto: [[0, 'fala']]}]},
    {seg: 2.9, lugar: 'morro', cam: [[0, {d: 1260, gira: 20, sobe: 9, y: -230}], [1.5, {d: 1060, gira: -8, sobe: 6, y: -260}]],
      atores: [{id: 'a', skin: 'black', x: [[0, -420], [0.5, -250], [1.3, -250], [1.7, -170]], pulo: [[1.15, 290]], arma: 'ouro'}, {id: 'b', skin: 'thurzin', x: [[0, 330], [0.4, 230]], acao: [[0.6, 'agacha'], [1.3, 'mira']], arma: 'neon'}],
      gelo: [{s: 0.4, x: 95, skin: 'rubro', golpes: [0.8], quebra: 1.45}], tiros: [{s: 0.8, de: 'a', em: 'b', erra: true}, {s: 9, de: 'a', em: 'b'}], trava: {s: 1.6, ate: 9}},
    {seg: 1.4, lugar: 'quarto', cam: [[0, {d: 600, y: -265, gira: 4, sobe: 2}], [0.25, {d: 500, y: -270, gira: 0, sobe: 2}], [1.4, {d: 460, y: -270, gira: -3, sobe: 2}]], atores: [{...LISO, x: [[0, 0]], arma: 'celular', acao: [[0, 'sacode']], rosto: [[0, 'susto']]}]},
    {seg: 1.1, lugar: 'morro', cam: [[0, {d: 1120, gira: -8, sobe: 6, y: -230}], [1.1, {d: 1000, gira: 4, sobe: 5, y: -230}]], atores: [{id: 'a', skin: 'black', x: [[0, -120]], acao: [[0, 'festa']], rosto: [[0, 'feliz']], arma: 'ouro', vida: false}], mundo: <Caixa x={210} at={-20} />},
    {seg: 1.9, lugar: 'campo', festa: true, cam: [[0, {d: 1000, y: -300, gira: 10, sobe: 5}], [1.9, {d: 720, y: -300, gira: -3, sobe: 4}]], atores: [{...LISO, x: [[0, 0]], z: 60, arma: 'celular', acao: [[0, 'celular']], rosto: [[0, 'triste']], s: 1.1}]},
  ],
  legendas: [[1.9, 3.2, 'esperei a *semana* inteira'], [3.2, 4.8, 'é *agora!*'], [6.1, 7.5, 'não... agora *não!*'], [7.5, 8.6, 'ué, *acabou?*'], [8.6, 10.5, 'todo mundo viu. *menos eu*']],
};
export const DUR_EXEMPLO_VIVIDO = duracao(vivido);
export const ExemploVivido: React.FC = () => <Filme m={vivido} />;
