import { adrecaMon, monDe } from '../contes/index.ts'
import type { Conte } from '../contes/tipus.ts'
import { useIdioma } from '../llengua.ts'
import { CasaPetita, CastellPetit } from './Edificis.tsx'
import { Icona } from './Icona.tsx'
import './Edificis.css'
import './Sortida.css'

/** Torna a la porta del conte, on es tria com es vol mirar. */
export function SurtDelConte({ conte }: { conte: Conte }) {
  return (
    <a className="sortida" href={`#/${conte.id}`} aria-label={useIdioma().t.surt}>
      <span className="sortida__rodona">
        <Icona nom="enrere" />
      </span>
    </a>
  )
}

/** Va a l'edifici on viu el conte. El dibuix és el mateix dels botons de la portada, per a qui no llegeix. */
export function TotsElsContes({ conte }: { conte: Conte }) {
  return (
    <a className="sortida" href={adrecaMon(monDe(conte))}>
      <span className="sortida__rodona">{monDe(conte) === 'castell' ? <CastellPetit /> : <CasaPetita />}</span>
      {useIdioma().t.tots}
    </a>
  )
}
