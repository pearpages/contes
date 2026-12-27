import '@pearpages/credit/credit.css'
import { Credit } from '@pearpages/credit/react'
import { imatge, teDibuixos } from '../contes/fitxers.ts'
import { adrecaMon, mons, type Mon } from '../contes/index.ts'
import { CasaPetita, CastellPetit, TorresDelCastell } from './Edificis.tsx'
import './Edificis.css'
import './Casa.css'

/** Canvia d'edifici. Va amb dibuixos perquè un nen que no llegeix pugui triar. */
function Tria({ mon }: { mon: Mon }) {
  const opcions = [
    { id: 'casa', nom: 'Casa d’en Jaume', dibuix: <CasaPetita /> },
    { id: 'castell', nom: 'Castell màgic', dibuix: <CastellPetit /> },
  ] as const

  return (
    <nav className="tria" aria-label="Casa o castell">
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
  return (
    <main className={`casa casa--${mon}`}>
      {mon === 'casa' ? (
        <header className="casa__teulada">
          <h1 className="casa__titol">Contes de cada dia</h1>
        </header>
      ) : (
        <TorresDelCastell />
      )}
      <div className="casa__facana">
        {mon === 'castell' && <h1 className="casa__titol">Hi havia una vegada</h1>}
        <p className="casa__benvinguda">Toca una finestra i entra al conte.</p>
        <ul className="casa__finestres">
          {mons[mon].filter((c) => teDibuixos(c)).map((c) => (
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
