import '@pearpages/credit/credit.css'
import { Credit } from '@pearpages/credit/react'
import { imatge, teDibuixos } from '../contes/fitxers.ts'
import { adrecaMon, mons, type Mon } from '../contes/index.ts'
import { useIdioma } from '../llengua.ts'
import { AltraLlengua } from './AltraLlengua.tsx'
import { CasaPetita, CastellPetit, TorresDelCastell } from './Edificis.tsx'
import './Edificis.css'
import './Casa.css'

/** Canvia d'edifici. Va amb dibuixos perquè un nen que no llegeix pugui triar. */
function Tria({ mon }: { mon: Mon }) {
  const { t } = useIdioma()
  const opcions = [
    { id: 'casa', nom: t.nomCasa, dibuix: <CasaPetita /> },
    { id: 'castell', nom: t.nomCastell, dibuix: <CastellPetit /> },
  ] as const

  return (
    <nav className="tria" aria-label={t.edificis}>
      {opcions.map((o) => (
        <a key={o.id} className="tria__opcio" href={adrecaMon(o.id)} aria-current={o.id === mon ? 'page' : undefined}>
          {o.dibuix}
          <span className="tria__nom">{o.nom}</span>
        </a>
      ))}
    </nav>
  )
}

export function Casa({ mon }: { mon: Mon }) {
  const { t, tradueix } = useIdioma()
  const visibles = mons[mon].filter((c) => teDibuixos(c)).flatMap((c) => tradueix(c) ?? [])

  return (
    <main className={`casa casa--${mon}`}>
      <div className="casa__llengua">
        <AltraLlengua adreca={adrecaMon(mon)} />
      </div>
      {mon === 'casa' ? (
        <header className="casa__teulada">
          <h1 className="casa__titol">{t.web}</h1>
        </header>
      ) : (
        <TorresDelCastell />
      )}
      <div className="casa__facana">
        {mon === 'castell' && <h1 className="casa__titol">{t.castell}</h1>}
        <p className="casa__benvinguda">{t.benvinguda}</p>
        <ul className="casa__finestres">
          {visibles.map((c) => (
            <li key={c.id} className="finestra">
              <a className="finestra__enllac" href={`#/${c.id}`}>
                <span className="finestra__vidre">
                  <img className="finestra__imatge" src={imatge(c.id, c.portada)} alt="" loading="lazy" />
                </span>
                <span className="finestra__titol">{c.titol}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="casa__credit" lang="en">
        <Credit />
      </div>
      <Tria mon={mon} />
    </main>
  )
}
