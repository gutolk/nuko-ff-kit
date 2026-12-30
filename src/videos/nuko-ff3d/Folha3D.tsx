/** Folha de conferência: um lugar e um clima por quadro, com dois jogadores e gelo em cena. */
import React from 'react';
import type {Cena3} from './contrato'; import {Filme3D} from './Filme3D'; import {ELENCO, SKINS} from '../nuko-ff/cria';
const lug = [['morro', 'dia'], ['morro', 'tarde'], ['campo', 'dia'], ['praca', 'dia'], ['fabrica', 'dia'], ['vila', 'dia'], ['quarto', 'noite'], ['vila', 'chuva'], ['praca', 'noite'], ['fabrica', 'tarde'], ['campo', 'tarde'], ['quarto', 'dia']] as const;
const cenas: Cena3[] = lug.map(([lugar, clima], i) => lugar === 'quarto' ? {seg: 1, lugar, clima, cam: [[0, {d: 760, y: -290, gira: -6, sobe: 3}]], atores: [{id: 'l', skin: ELENCO.liso, vida: false, x: [[0, 0]], arma: 'celular', acao: [[0, 'celular']], rosto: [[0, 'fala']]}]} : {seg: 1, lugar, clima, festa: i % 2 === 0, cam: [[0, {d: 1300, y: -330, gira: [-22, 16, -8, 14, -14, 10][i % 6], sobe: 8}]], atores: [{id: 'a', skin: SKINS.black, x: [[0, -230]], arma: 'ouro'}, {id: 'b', skin: SKINS.thurzin, x: [[0, 260]], arma: 'neon', acao: [[0, 'agacha']]}], gelo: [{s: 0, x: 90, skin: i % 2 ? 'rubro' : undefined}], tiros: [{s: 0.55, de: 'a', em: 'b', erra: true}]});
export const Folha3D: React.FC = () => <Filme3D m={{cenas}} />;
export const DUR_FOLHA3D = lug.length * 30;
