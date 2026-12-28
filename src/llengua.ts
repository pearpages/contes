import { createContext, use } from 'react'
import type { Conte, Traduccio } from './contes/tipus.ts'
import { textos, type Llengua } from './textos.ts'

export type Idioma = {
  llengua: Llengua
  /** Les traduccions dels contes, per identificador. En català no cal: és l'original. */
  traduccions?: Record<string, Traduccio>
}

export const ContextIdioma = createContext<Idioma>({ llengua: 'ca' })

export function useIdioma() {
  const { llengua, traduccions } = use(ContextIdioma)
  return {
    llengua,
    t: textos[llengua],
    /** El conte en la llengua de la pàgina, o res si encara no està traduït. */
    tradueix: (conte: Conte): Conte | undefined => {
      if (!traduccions) return conte
      const traduccio = traduccions[conte.id]
      return traduccio && { ...conte, ...traduccio }
    },
  }
}
