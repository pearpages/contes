import { imatge } from '../contes/fitxers.ts'
import type { Conte } from '../contes/tipus.ts'
import { useIdioma } from '../llengua.ts'
import { usePagines } from '../usePagines.ts'
import { SurtDelConte, TotsElsContes } from './Sortida.tsx'
import './Explicar.css'

/** Per als pares: el text gran per llegir en veu alta i, a sota, com explicar-lo. */
export function Explicar({ conte }: { conte: Conte }) {
  const { t } = useIdioma()
  const total = conte.pagines.length
  const { pagina, seguent, anterior, reinicia, acabat } = usePagines(total)
  const actual = conte.pagines[pagina]

  return (
    <main className="explicar">
      <header className="explicar__cap">
        <SurtDelConte conte={conte} />
        <span>{acabat ? t.fi : t.pagina(pagina + 1, total)}</span>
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
              <dt>{t.to}</dt>
              <dd>{actual.to}</dd>
              <dt>{t.gest}</dt>
              <dd>{actual.gest}</dd>
              {actual.pregunta && (
                <>
                  <dt>{t.pregunta}</dt>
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
            <h1 className="explicar__fi">{t.final}</h1>
            <TotsElsContes conte={conte} />
          </div>
        </>
      )}
      <nav className="explicar__peu" aria-label={t.pagines}>
        <button className="explicar__boto" onClick={anterior} disabled={pagina === 0}>
          {t.anterior}
        </button>
        <button className="explicar__boto explicar__boto--fort" onClick={acabat ? reinicia : seguent}>
          {acabat ? t.repeteix : t.seguent}
        </button>
      </nav>
    </main>
  )
}
