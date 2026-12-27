import { imatge, teDibuixos, teVeu } from '../contes/fitxers.ts'
import { conteMagic } from '../contes/index.ts'
import type { Conte } from '../contes/tipus.ts'
import { Icona } from './Icona.tsx'
import './Porta.css'

function Modes({ conte }: { conte: Conte }) {
  return (
    <nav className="modes" aria-label={conte.titol}>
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
  )
}

const Tornar = () => (
  <a className="porta__casa" href="#/">
    Tots els contes
  </a>
)

/** El que hi ha darrere d'una finestra: el conte d'en Jaume i, si ja està dibuixat, el màgic al costat. */
export function Porta({ conte }: { conte: Conte }) {
  const magic = conteMagic(conte)

  if (magic && teDibuixos(magic)) {
    return (
      <main className="porta porta--parella">
        <h1 className="porta__pregunta">Quin conte vols?</h1>
        {[conte, magic].map((c) => (
          <section key={c.id} className="porta__conte">
            <a className="porta__obre" href={`#/${c.id}/mirar`} aria-label={`Mirar: ${c.titol}`}>
              <img className="porta__finestra" src={imatge(c.id, c.portada)} alt="" />
            </a>
            <h2 className="porta__nom">{c.titol}</h2>
            <Modes conte={c} />
          </section>
        ))}
        <Tornar />
      </main>
    )
  }

  return (
    <main className="porta">
      <img className="dibuix porta__imatge" src={imatge(conte.id, conte.portada)} alt={conte.pagines[conte.portada]?.alt} />
      <div className="porta__text">
        <h1 className="porta__titol">{conte.titol}</h1>
        <p>{conte.resum}</p>
        <Modes conte={conte} />
        <Tornar />
      </div>
    </main>
  )
}
