import type {FazLugar} from '../contrato';
import {campo, morro} from './natureza';
import {fabrica, praca, vila} from './cidade';
import {quarto} from './casa';
export const LUGARES: Record<string, FazLugar> = {morro, campo, fabrica, praca, vila, quarto};
