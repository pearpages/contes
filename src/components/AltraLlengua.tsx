import { useIdioma } from '../llengua.ts'
import './AltraLlengua.css'

const altres = {
  ca: { nom: 'Castellano', codi: 'es', carpeta: 'es/' },
  es: { nom: 'Català', codi: 'ca', carpeta: '../' },
} as const

/** Per als pares: porta al mateix lloc (`adreca`) en l'altra llengua. */
export function AltraLlengua({ adreca }: { adreca: string }) {
  const altra = altres[useIdioma().llengua]
  return (
    <a className="altra-llengua" href={altra.carpeta + adreca} lang={altra.codi} hrefLang={altra.codi}>
      {altra.nom}
    </a>
  )
}
