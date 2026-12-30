/** Folha das ações, em close, uma por meio segundo: nome da ação no cartaz do lugar. */
import React from 'react';
import {TIPOS} from './objetos';
import type {Acao3, Cena3, Item3} from './contrato'; import {Filme3D} from './Filme3D'; import {ELENCO, SKINS} from '../nuko-ff/cria';
export const ACOES: [Acao3, Item3 | undefined, string][] = [['parado', undefined, 'normal'], ['mostra', 'celular', 'feliz'], ['liga', 'celular', 'bravo'], ['come', 'pipoca', 'feliz'], ['segura', 'cartaz', 'convencido'], ['varre', 'vassoura', 'triste'], ['comemora', undefined, 'feliz'], ['chora', undefined, 'triste'], ['ri', undefined, 'feliz'], ['assusta', undefined, 'susto'], ['aponta', undefined, 'bravo'], ['cabeca', undefined, 'susto'], ['cruza', undefined, 'convencido'], ['cintura', undefined, 'bravo'], ['senta', undefined, 'normal'], ['dorme', undefined, 'normal'], ['cata', undefined, 'triste'], ['segura', 'trofeu', 'feliz']];
const cenas: Cena3[] = ACOES.map(([a, arma, r], i) => ({seg: 1, lugar: 'vila', cam: [[0, {d: 900, y: -200, gira: 4, sobe: 5}]], atores: [{id: 'l', skin: i % 6 === 5 ? SKINS.nobru : ELENCO.liso, vida: false, x: [[0, 0]], vira: [[0, 14]], acao: [[0, a]], arma, texto: 'QUEM|GANHA?', rosto: [[0, r as never]]}]}));
export const Poses3D: React.FC = () => <Filme3D m={{cenas}} />;
export const DUR_POSES3D = cenas.length * 30;
/** Folha dos objetos de cena, três por plano. */
const obj: Cena3[] = Array.from({length: Math.ceil(TIPOS.length / 3)}, (_, i) => ({seg: 1, lugar: 'campo', cam: [[0, {d: 1500, y: -210, gira: 12, sobe: 8}]], objetos: TIPOS.slice(i * 3, i * 3 + 3).map((tipo, k) => ({tipo, x: [0, -300, 300][k], z: [-260, 60, 60][k], y: tipo === 'relogio' ? 250 : 0, texto: tipo === 'relogio' ? '0,8' : 'TEXTO', texto2: 'linha menor', de: tipo === 'relogio' ? 0 : undefined, ate: tipo === 'relogio' ? 60 : undefined})), atores: [{id: 'l', skin: ELENCO.liso, vida: false, x: [[0, 0]], z: 160, vira: [[0, 10]]}]}));
export const Objetos3D: React.FC = () => <Filme3D m={{cenas: obj}} />;
export const DUR_OBJETOS3D = obj.length * 30;
