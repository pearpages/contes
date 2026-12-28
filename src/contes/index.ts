import { catifa } from './catifa/conte.ts'
import { tren } from './tren/conte.ts'
import { peixet } from './peixet/conte.ts'
import { sol } from './sol/conte.ts'
import { formiga } from './formiga/conte.ts'
import { volca } from './volca/conte.ts'
import { robot } from './robot/conte.ts'
import { astronauta } from './astronauta/conte.ts'
import { elefant } from './elefant/conte.ts'
import { gegant } from './gegant/conte.ts'
import { cuca } from './cuca/conte.ts'
import { estrelles } from './estrelles/conte.ts'
import { balena } from './balena/conte.ts'
import { drac } from './drac/conte.ts'
import { lluna } from './lluna/conte.ts'
import { osPetit } from './os-petit/conte.ts'
import { anarADormir } from './anar-a-dormir/conte.ts'
import { bany } from './bany/conte.ts'
import { bolquer } from './bolquer/conte.ts'
import { cinturo } from './cinturo/conte.ts'
import { cole } from './cole/conte.ts'
import { compartir } from './compartir/conte.ts'
import { dents } from './dents/conte.ts'
import { enfadat } from './enfadat/conte.ts'
import { esmorzar } from './esmorzar/conte.ts'
import { fosca } from './fosca/conte.ts'
import { germana } from './germana/conte.ts'
import { metge } from './metge/conte.ts'
import { migdiada } from './migdiada/conte.ts'
import { recollir } from './recollir/conte.ts'
import { sopar } from './sopar/conte.ts'
import { testimem } from './testimem/conte.ts'
import type { Conte } from './tipus.ts'

/** L'ordre de la portada: primer el dia, del matí a la nit, i al final els de la família. */
export const contes: Conte[] = [
  esmorzar,
  cole,
  cinturo,
  migdiada,
  compartir,
  enfadat,
  recollir,
  metge,
  bolquer,
  bany,
  sopar,
  dents,
  anarADormir,
  fosca,
  germana,
  testimem,
]

/** Els contes màgics («Hi havia una vegada»), amb els temes en el mateix ordre que `contes`. */
export const contesMagics: Conte[] = [
  tren,
  peixet,
  catifa,
  sol,
  formiga,
  volca,
  osPetit,
  robot,
  astronauta,
  elefant,
  gegant,
  drac,
  lluna,
  cuca,
  estrelles,
  balena,
]

/** Els dos edificis de la portada: a la casa hi viu en Jaume; al castell, els contes màgics. */
export type Mon = 'casa' | 'castell'

export const mons: Record<Mon, Conte[]> = { casa: contes, castell: contesMagics }

export const adrecaMon = (mon: Mon) => (mon === 'castell' ? '#/castell' : '#/')

export const monDe = (conte: Conte): Mon => (contesMagics.some((c) => c.id === conte.id) ? 'castell' : 'casa')

export const totsElsContes = [...contes, ...contesMagics]

export const trobaConte = (id: string) => totsElsContes.find((c) => c.id === id)
