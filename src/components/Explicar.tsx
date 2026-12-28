import { imatge } from '../contes/fitxers.ts'
import type { Conte } from '../contes/tipus.ts'
import { usePagines } from '../usePagines.ts'
import { SurtDelConte, TotsElsContes } from './Sortida.tsx'
import './Explicar.css'

/** Per als pares: el text gran per llegir en veu alta i, a sota, com explicar-lo. */
export function Explicar({ conte }: { conte: Conte }) {
  const total = conte.pagines.length
  const { pagina, seguent, anterior, reinicia, acabat } = usePagines(total)
  const actual = conte.pagines[pagina]

  return (
    <main className="explicar">
      <header className="explicar__cap">
        <SurtDelConte conte={conte} />
        <span>{acabat ? 'Fi' : `Pàgina ${pagina + 1} de ${total}`}</span>
      </header>
      {actual ? (
        <>
          <img className="dibuix explicar__dibuix" src={imatge(conte.id, pagina)} alt={actual.alt} />
          <div className="explicar__lectura" aria-live="polite">
            <div className="explicar__text">
              {actual.text.map((frase) => (
                <p key={frase}>{frase}</p>
              ))}
            </div>
            <dl className="explicar__pistes">
              <dt>To</dt>
              <dd>{actual.to}</dd>
              <dt>Gest</dt>
              <dd>{actual.gest}</dd>
              {actual.pregunta && (
                <>
                  <dt>Pregunta-li</dt>
                  <dd>{actual.pregunta}</dd>
                </>
              )}
            </dl>
          </div>
        </>
      ) : (
        <>
          <img className="dibuix explicar__dibuix" src={imatge(conte.id, total - 1)} alt="" />
          <div className="explicar__lectura explicar__final">
            <h1 className="explicar__fi">Vet aquí un gat, vet aquí un gos, aquest conte ja s’ha fos.</h1>
            <TotsElsContes conte={conte} />
          </div>
        </>
      )}
      <nav className="explicar__peu" aria-label="Pàgines">
        <button className="explicar__boto" onClick={anterior} disabled={pagina === 0}>
          Anterior
        </button>
        <button className="explicar__boto explicar__boto--fort" onClick={acabat ? reinicia : seguent}>
          {acabat ? 'Torna a començar' : 'Següent'}
        </button>
      </nav>
    </main>
  )
}
