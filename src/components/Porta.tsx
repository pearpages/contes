import { imatge, teVeu } from '../contes/fitxers.ts'
import type { Conte } from '../contes/tipus.ts'
import { useIdioma } from '../llengua.ts'
import { AltraLlengua } from './AltraLlengua.tsx'
import { Icona } from './Icona.tsx'
import { TotsElsContes } from './Sortida.tsx'
import './Porta.css'

export function Porta({ conte }: { conte: Conte }) {
  const { t, llengua } = useIdioma()
  return (
    <main className="porta">
      <div className="porta__cap">
        <TotsElsContes conte={conte} />
        <AltraLlengua adreca={`#/${conte.id}`} />
      </div>
      <img className="dibuix porta__imatge" src={imatge(conte.id, conte.portada)} alt={conte.pagines[conte.portada]?.alt} />
      <div className="porta__text">
        <h1 className="porta__titol">{conte.titol}</h1>
        <p>{conte.resum}</p>
        <nav className="modes" aria-label={t.formats}>
          <a className="modes__mode modes__mode--mirar" href={`#/${conte.id}/mirar`}>
            <Icona nom="ull" />
            <span>
              <strong className="modes__nom">{t.mirar}</strong>
              <span className="modes__detall">{t.mirarDetall}</span>
            </span>
          </a>
          <a className="modes__mode modes__mode--explicar" href={`#/${conte.id}/explicar`}>
            <Icona nom="llibre" />
            <span>
              <strong className="modes__nom">{t.explicar}</strong>
              <span className="modes__detall">{t.explicarDetall}</span>
            </span>
          </a>
          {llengua === 'ca' && teVeu(conte) && (
            <a className="modes__mode modes__mode--escoltar" href={`#/${conte.id}/escoltar`}>
              <Icona nom="orella" />
              <span>
                <strong className="modes__nom">{t.escoltar}</strong>
                <span className="modes__detall">{t.escoltarDetall}</span>
              </span>
            </a>
          )}
        </nav>
      </div>
    </main>
  )
}
