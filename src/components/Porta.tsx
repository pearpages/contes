import { imatge, teVeu } from '../contes/fitxers.ts'
import { adrecaMon, monDe } from '../contes/index.ts'
import type { Conte } from '../contes/tipus.ts'
import { Icona } from './Icona.tsx'
import './Porta.css'

export function Porta({ conte }: { conte: Conte }) {
  return (
    <main className="porta">
      <img className="dibuix porta__imatge" src={imatge(conte.id, conte.portada)} alt={conte.pagines[conte.portada]?.alt} />
      <div className="porta__text">
        <h1 className="porta__titol">{conte.titol}</h1>
        <p>{conte.resum}</p>
        <nav className="modes" aria-label="Com vols el conte?">
          <a className="modes__mode modes__mode--mirar" href={`#/${conte.id}/mirar`}>
            <Icona nom="ull" />
            <span>
              <strong className="modes__nom">Mirar</strong>
              <span className="modes__detall">Només dibuixos, per al nen</span>
            </span>
          </a>
          <a className="modes__mode modes__mode--explicar" href={`#/${conte.id}/explicar`}>
            <Icona nom="llibre" />
            <span>
              <strong className="modes__nom">Explicar</strong>
              <span className="modes__detall">Text i pistes, per als pares</span>
            </span>
          </a>
          {teVeu(conte) && (
            <a className="modes__mode modes__mode--escoltar" href={`#/${conte.id}/escoltar`}>
              <Icona nom="orella" />
              <span>
                <strong className="modes__nom">Escoltar</strong>
                <span className="modes__detall">Amb veu, i les pàgines passen soles</span>
              </span>
            </a>
          )}
        </nav>
        <a className="porta__casa" href={adrecaMon(monDe(conte))}>
          Tots els contes
        </a>
      </div>
    </main>
  )
}
