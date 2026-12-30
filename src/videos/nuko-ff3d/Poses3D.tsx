/** Folha das ações, em close, uma por meio segundo: nome da ação no cartaz do lugar. */
import React from 'react';
import type {Acao3, Cena3, Item3} from './contrato'; import {Filme3D} from './Filme3D'; import {ELENCO, SKINS} from '../nuko-ff/cria';
export const ACOES: [Acao3, Item3 | undefined, string][] = [['parado', undefined, 'normal'], ['mostra', 'celular', 'feliz'], ['liga', 'celular', 'bravo'], ['come', 'pipoca', 'feliz'], ['segura', 'cartaz', 'convencido'], ['varre', 'vassoura', 'triste'], ['comemora', undefined, 'feliz'], ['chora', undefined, 'triste'], ['ri', undefined, 'feliz'], ['assusta', undefined, 'susto'], ['aponta', undefined, 'bravo'], ['cabeca', undefined, 'susto'], ['cruza', undefined, 'convencido'], ['cintura', undefined, 'bravo'], ['senta', undefined, 'normal'], ['dorme', undefined, 'normal'], ['cata', undefined, 'triste'], ['segura', 'trofeu', 'feliz']];
const cenas: Cena3[] = ACOES.map(([a, arma, r], i) => ({seg: 1, lugar: 'vila', cam: [[0, {d: 900, y: -200, gira: 4, sobe: 5}]], atores: [{id: 'l', skin: i % 6 === 5 ? SKINS.nobru : ELENCO.liso, vida: false, x: [[0, 0]], vira: [[0, 14]], acao: [[0, a]], arma, texto: 'QUEM|GANHA?', rosto: [[0, r as never]]}]}));
export const Poses3D: React.FC = () => <Filme3D m={{cenas}} />;
export const DUR_POSES3D = cenas.length * 30;
