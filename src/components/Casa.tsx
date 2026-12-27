import { imatge } from '../contes/fitxers.ts'
import { contes } from '../contes/index.ts'
import './Casa.css'

export function Casa() {
  return (
    <main className="casa">
      <header className="casa__teulada">
        <h1 className="casa__titol">Contes de cada dia</h1>
      </header>
      <div className="casa__facana">
        <p className="casa__benvinguda">Toca una finestra i entra al conte.</p>
        <ul className="casa__finestres">
          {contes.map((c) => (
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
    </main>
  )
}
