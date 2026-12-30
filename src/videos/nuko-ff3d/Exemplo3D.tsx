/** MODELO do Free Fire em 3D: uma história inteira, só em dados. Copie, troque a história e registre em src/nuko-ff-entry.tsx. */
import React from 'react';
import {ELENCO, SKINS, TURMA} from '../nuko-ff/cria';
import type {Filme3F} from './contrato';
import {duracao3, Filme3D} from './Filme3D';
const LISO = {id: 'l', skin: ELENCO.liso, vida: false} as const;
const gente = (i: number, x: number, z: number) => ({id: `t${i}`, skin: TURMA[i], vida: false, x: [[0, x]] as [number, number][], z, vira: [[0, 180 - x / 14]] as [number, number][], acao: [[0, i % 2 ? 'festa' : 'parado']] as [number, 'festa' | 'parado'][]});
export const vivido3: Filme3F = {
  cenas: [
    // 1. o evento e o azar, já no quadro 0
    {seg: 2.4, lugar: 'morro', cam: [[0, {d: 980, gira: -16, sobe: 5, y: -190}], [2.4, {d: 860, gira: 10, sobe: 4, y: -190}]], titulo: {ate: 2.4, linhas: [['BLACK x THURZIN'], ['E TRAVOU', '#ffd23a']]}, narrador: {s: 0, ate: 2.4, rosto: [[0, 'fala'], [1.5, 'triste']]},
      atores: [{id: 'a', skin: 'black', x: [[0, -300], [0.45, -175]], acao: [[1.2, 'agacha'], [1.6, 'mira']], arma: 'ouro', vida: false}, {id: 'b', skin: 'thurzin', x: [[0, 185]], acao: [[0.4, 'agacha'], [0.9, 'mira']], arma: 'neon', vida: false}], tiros: [{s: 0.5, de: 'a', em: 'b', erra: true}, {s: 1.25, de: 'b', em: 'a', erra: true}, {s: 1.9, de: 'a', em: 'b', erra: true}]},
    // 2. a rua para
    {seg: 2.1, lugar: 'vila', clima: 'tarde', festa: true, cam: [[0, {d: 1180, gira: 12, sobe: 9, y: -290}], [2.1, {d: 1000, gira: -4, sobe: 6, y: -300}]], objetos: [{tipo: 'telao', x: 0, z: -330, texto: 'X1|AO VIVO', texto2: 'BLACK x THURZIN', y: 110, s: 1.15}, {tipo: 'caixa_som', x: -330, z: -240}, {tipo: 'caixa_som', x: 330, z: -240}],
      atores: [gente(3, -210, 190), gente(8, 30, 240), gente(5, 235, 180), {id: 'm', skin: TURMA[10], vida: false, x: [[0, 620], [1.7, -520]], z: 20, arma: 'pipoca', rosto: [[0, 'feliz']]}]},
    // 3 e 4. apresenta cada um
    {seg: 1.6, lugar: 'morro', clima: 'tarde', cam: [[0, {d: 640, gira: -24, sobe: 1, y: -230}], [0.3, {d: 540, gira: -14, sobe: 1, y: -235}], [1.6, {d: 500, gira: 4, sobe: 2, y: -240}]], nome: {s: 0.1, ate: 1.6, texto: 'BLACK', cor: ['#d8f4ff', '#59c8ff'], borda: '#59c8ff'}, atores: [{id: 'a', skin: 'black', x: [[0, 0]], vira: [[0, 24]], acao: [[0, 'mira']], arma: 'ouro', vida: false, rosto: [[0, 'convencido']]}]},
    {seg: 1.6, lugar: 'morro', clima: 'tarde', cam: [[0, {d: 640, gira: 24, sobe: 1, y: -230}], [0.3, {d: 540, gira: 14, sobe: 1, y: -235}], [1.6, {d: 500, gira: -4, sobe: 2, y: -240}]], nome: {s: 0.1, ate: 1.6, texto: 'THURZIN', cor: ['#f3dcff', '#b06bff'], borda: '#b06bff'}, atores: [{id: 'b', skin: 'thurzin', x: [[0, 0]], vira: [[0, -22]], acao: [[0, 'mira']], arma: 'neon', vida: false}]},
    // 5. o plano perfeito dele
    {seg: 2.2, lugar: 'quarto', cam: [[0, {d: 700, y: -285, gira: -6, sobe: 3}], [0.3, {d: 600, y: -275, gira: -3, sobe: 3}], [2.2, {d: 540, y: -275, gira: 4, sobe: 3}]], atores: [{...LISO, x: [[0, 0]], arma: 'pipoca', acao: [[0, 'come']], rosto: [[0, 'feliz']]}]},
    // 6. a jogada, e trava
    {seg: 3.4, lugar: 'morro', cam: [[0, {d: 1040, gira: 22, sobe: 8, y: -215}], [1.6, {d: 900, gira: -6, sobe: 5, y: -225}], [2.4, {d: 820, gira: -14, sobe: 3, y: -290}]],
      atores: [{id: 'a', skin: 'black', x: [[0, -470], [0.55, -215], [1.5, -215], [2.1, -110]], pulo: [[1.55, 250]], arma: 'ouro'}, {id: 'b', skin: 'thurzin', x: [[0, 440], [0.45, 215]], acao: [[0.6, 'agacha'], [1.65, 'mira']], arma: 'neon'}],
      gelo: [{s: 0.45, x: 95, skin: 'rubro', golpes: [0.95, 1.25], quebra: 1.7}], tiros: [{s: 0.95, de: 'a', em: 'b', erra: true}, {s: 1.25, de: 'a', em: 'b', erra: true}, {s: 1.5, de: 'b', em: 'a', dano: 62}], trava: {s: 2.1, ate: 9}},
    // 7. pânico
    {seg: 1.4, lugar: 'quarto', cam: [[0, {d: 560, y: -275, gira: 5, sobe: 2}], [0.2, {d: 430, y: -285, gira: 1, sobe: 2}], [1.4, {d: 400, y: -285, gira: -3, sobe: 2}]], atores: [{...LISO, x: [[0, 0]], arma: 'celular', acao: [[0, 'sacode']], rosto: [[0, 'susto']]}]},
    // 8. o culpado
    {seg: 1.7, lugar: 'quarto', cam: [[0, {d: 600, y: -210, gira: 8, sobe: 7}], [1.7, {d: 520, y: -190, gira: -4, sobe: 6}]], objetos: [{tipo: 'roteador', x: 0, z: 190, s: 1.5, cor: '#ff3b3b'}], atores: [{...LISO, x: [[0, 0]], z: -60, acao: [[0, 'cabeca']], rosto: [[0, 'susto']], olha: [[0, [0, -0.9]]]}]},
    // 9. a rua viu
    {seg: 1.7, lugar: 'vila', clima: 'tarde', festa: true, cam: [[0, {d: 1060, gira: -12, sobe: 4, y: -300}], [0.25, {d: 940, gira: -8, sobe: 3, y: -300}], [1.7, {d: 860, gira: 8, sobe: 4, y: -300}]], objetos: [{tipo: 'telao', x: 0, z: -330, y: 150, texto: 'ACABOU!', cor: '#d8344f', s: 1.15}], fala: [{s: 0.15, ate: 1.6, de: 't3', texto: 'EITAAAAA!'}], som: [[0.05, 'ff-vitoria', 0.5]],
      atores: [{...gente(3, -170, 60), vira: [[0, 20]], acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}, {...gente(9, 60, -20), vira: [[0, 0]], acao: [[0, 'festa']], rosto: [[0, 'susto']]}, {...gente(6, 230, 80), vira: [[0, -22]], acao: [[0, 'comemora']], rosto: [[0, 'feliz']]}]},
    // 10. ele desce correndo
    {seg: 1.4, lugar: 'vila', clima: 'tarde', segue: 'l', cam: [[0, {d: 820, gira: -34, sobe: 4, y: -200}], [1.4, {d: 700, gira: -20, sobe: 3, y: -205}]], atores: [{...LISO, x: [[0, -520], [1.4, 260]], rosto: [[0, 'susto']]}]},
    // 11 a 13. ninguém conta
    ...([[3, 'Cê não viu?!', 'aponta', 'susto'], [9, 'Perdeu TUDO!', 'ri', 'feliz'], [6, 'Conto não!', 'cruza', 'convencido']] as const).map(([i, texto, a, r], k) => ({seg: 1.25, lugar: 'vila' as const, clima: 'tarde' as const, cam: [[0, {d: 620, gira: [14, -12, 8][k], sobe: 2, y: -250}], [0.2, {d: 520, gira: [10, -8, 5][k], sobe: 2, y: -260}], [1.25, {d: 490, gira: [4, -2, 0][k], sobe: 2, y: -262}]] as never, atores: [{id: 'q', skin: TURMA[i], vida: false, x: [[0, 0]] as [number, number][], vira: [[0, [10, -14, 6][k]]] as [number, number][], acao: [[0, a]] as never, rosto: [[0, r]] as never}], fala: [{s: 0.12, ate: 1.25, de: 'q', texto}]})),
    // 14. fecha com a pergunta que nasceu da história
    {seg: 3, lugar: 'vila', clima: 'chuva', cam: [[0, {d: 620, gira: 0, sobe: 3, y: -245}], [3, {d: 900, gira: -10, sobe: 8, y: -260}]], atores: [{...LISO, x: [[0, 0]], vira: [[0, 0]], arma: 'cartaz', texto: 'ALGUÉM|GRAVOU?', acao: [[0, 'segura']], rosto: [[0, 'triste']]}]},
  ],
  legendas: [[0, 1.3, 'o x1 que *todo mundo* viu'], [1.3, 2.4, 'menos *eu*'], [2.4, 4.5, 'a rua *inteira* parou'], [4.5, 6.1, 'de um lado, *Black*'], [6.1, 7.7, 'do outro, *Thurzin*'], [7.7, 9.9, 'eu fiquei em casa pra *não perder nada*'], [9.9, 11.9, 'é *agora!*'], [13.3, 14.7, 'não... agora *não!*'], [14.7, 16.4, 'o wi-fi *escolheu* a hora'], [18.1, 19.5, 'desci *correndo*'], [23.25, 26.25, 'até hoje eu pergunto: *alguém gravou?*']],
};
export const DUR_VIVIDO3D = duracao3(vivido3);
export const Vivido3D: React.FC = () => <Filme3D m={vivido3} />;
