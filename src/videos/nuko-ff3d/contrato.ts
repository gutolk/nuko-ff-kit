/** CONTRATO do kit 3D. 1 unidade = 100 px do kit antigo; personagem tem ~4,1 de altura, chão em y = 0, x para a direita, z para a câmera. Tudo é função só do quadro: nada de Math.random, Date ou estado que acumula. */
import type * as THREE from 'three';
import type {AtorF, CenaF, FilmeF, TiroF} from '../nuko-ff/filme';
import type {Acao, Item, Visual} from '../nuko-ff/cria';
export type Passos<T> = [number, T][];
export type Luz3 = {/** céu de cima para baixo */ ceu: [string, string, string]; sol: [cor: string, forca: number, pos: [number, number, number]]; hemi: [ceu: string, chao: string, forca: number]; neblina: [cor: string, perto: number, longe: number]; /** cor das nuvens; sem isso, céu limpo */ nuvem?: string};
/** `vivo` anima o que se mexe no lugar (capim, gente torcendo, luz piscando). */
export type Lugar3 = {grupo: THREE.Group; luz: Luz3; vivo?: (f: number) => void};
export type OpLugar = {clima?: 'dia' | 'tarde' | 'chuva' | 'noite'; festa?: boolean; placa?: string};
export type FazLugar = (o: OpLugar) => Lugar3;
/** Efeito no espaço: `poe(f)` recebe o quadro da HISTÓRIA da cena e se esconde sozinho fora da hora. */
export type Vivo = {grupo: THREE.Object3D; poe: (f: number, cam: THREE.Camera) => void};
export type P3 = [number, number, number];
export type Acao3 = Acao | 'anda' | 'cata' | 'morto' | 'aponta' | 'cabeca' | 'cruza' | 'cintura' | 'senta' | 'come' | 'varre' | 'segura' | 'mostra' | 'comemora' | 'dorme' | 'liga' | 'chora' | 'ri' | 'assusta';
export type Item3 = Item | 'pipoca' | 'vassoura' | 'cartaz' | 'chinelo' | 'balde' | 'controle' | 'trofeu';
export type Ator3 = Omit<AtorF, 'acao' | 'arma' | 'skin'> & {
  skin: AtorF['skin']; acao?: Passos<Acao3 | 'auto'>; arma?: Item3; /** texto do cartaz ou da tela do celular */ texto?: string;
  /** profundidade no tempo, em px como o x. */ zs?: Passos<number>;
  /** para onde olha, em graus: 0 = câmera, 90 = direita, -90 = esquerda, 180 = de costas. Sem isso ele encara o rival. */ vira?: Passos<number>;
  olha?: Passos<[number, number]>; nome?: string; corNome?: string;
};
export type Objeto3 = {tipo: string; x: number; z?: number; y?: number; giro?: number; s?: number; texto?: string; texto2?: string; cor?: string; de?: number; ate?: number};
export type Cena3 = Omit<CenaF, 'atores' | 'lugar' | 'narrador' | 'clima'> & {
  lugar?: CenaF['lugar'] | 'vila'; clima?: OpLugar['clima']; atores?: Ator3[]; objetos?: Objeto3[];
  /** quem viveu o momento, colado na lente. `item` na mão; `texto` se for cartaz. */
  narrador?: {s: number; ate: number; skin?: Visual; x?: number; esc?: number; acao?: Passos<Acao3>; rosto?: AtorF['rosto']; item?: Item3; olha?: [number, number]};
};
export type Filme3F = Omit<FilmeF, 'cenas'> & {cenas: Cena3[]};
export type {TiroF};
