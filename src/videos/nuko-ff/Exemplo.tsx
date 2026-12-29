/** Modelo do DIRETOR: 12 s descritos só em dados. Copie, troque os dados e registre em src/nuko-ff-entry.tsx. */
import React from 'react';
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
