import { anarADormir } from './anar-a-dormir/conte.es.ts'
import { astronauta } from './astronauta/conte.es.ts'
import { balena } from './balena/conte.es.ts'
import { bany } from './bany/conte.es.ts'
import { bolquer } from './bolquer/conte.es.ts'
import { catifa } from './catifa/conte.es.ts'
import { cinturo } from './cinturo/conte.es.ts'
import { cole } from './cole/conte.es.ts'
import { compartir } from './compartir/conte.es.ts'
import { cuca } from './cuca/conte.es.ts'
import { dents } from './dents/conte.es.ts'
import { drac } from './drac/conte.es.ts'
import { elefant } from './elefant/conte.es.ts'
import { enfadat } from './enfadat/conte.es.ts'
import { esmorzar } from './esmorzar/conte.es.ts'
import { estrelles } from './estrelles/conte.es.ts'
import { formiga } from './formiga/conte.es.ts'
import { fosca } from './fosca/conte.es.ts'
import { gegant } from './gegant/conte.es.ts'
import { germana } from './germana/conte.es.ts'
import { lluna } from './lluna/conte.es.ts'
import { metge } from './metge/conte.es.ts'
import { migdiada } from './migdiada/conte.es.ts'
import { osPetit } from './os-petit/conte.es.ts'
import { peixet } from './peixet/conte.es.ts'
import { recollir } from './recollir/conte.es.ts'
import { robot } from './robot/conte.es.ts'
import { sol } from './sol/conte.es.ts'
import { sopar } from './sopar/conte.es.ts'
import { testimem } from './testimem/conte.es.ts'
import { tren } from './tren/conte.es.ts'
import { volca } from './volca/conte.es.ts'
import type { Traduccio } from './tipus.ts'

/** Els contes en castellà. Els que no hi són no surten a la versió castellana. */
export const traduccionsEs: Record<string, Traduccio> = {
  'anar-a-dormir': anarADormir,
  astronauta,
  balena,
  bany,
  bolquer,
  catifa,
  cinturo,
  cole,
  compartir,
  cuca,
  dents,
  drac,
  elefant,
  enfadat,
  esmorzar,
  estrelles,
  formiga,
  fosca,
  gegant,
  germana,
  lluna,
  metge,
  migdiada,
  'os-petit': osPetit,
  peixet,
  recollir,
  robot,
  sol,
  sopar,
  testimem,
  tren,
  volca,
}
