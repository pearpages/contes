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

/** Contes màgics ("hi havia una vegada…") sobre el mateix tema que un conte d'en Jaume. */
const magics: Partial<Record<string, Conte>> = {
  [anarADormir.id]: lluna,
  [dents.id]: drac,
  [recollir.id]: osPetit,
  [esmorzar.id]: tren,
  [cole.id]: peixet,
  [migdiada.id]: sol,
  [compartir.id]: formiga,
  [enfadat.id]: volca,
  [metge.id]: robot,
  [bolquer.id]: astronauta,
  [bany.id]: elefant,
  [sopar.id]: gegant,
  [fosca.id]: cuca,
  [germana.id]: estrelles,
  [testimem.id]: balena,
}

export const conteMagic = (tema: Conte) => magics[tema.id]

export const totsElsContes = contes.flatMap((c) => [c, conteMagic(c)].filter((x) => x !== undefined))

export const trobaConte = (id: string) => totsElsContes.find((c) => c.id === id)

/** El conte de la portada on viu aquest conte: ell mateix o, si és màgic, el d'en Jaume. */
export const temaDe = (conte: Conte) => contes.find((c) => c === conte || conteMagic(c) === conte) ?? conte
