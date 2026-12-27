import { useCallback, useEffect, useState } from 'react'

/** Passa pàgines. Després de l'última ve el final (`acabat`). */
export function usePagines(total: number) {
  const [pagina, setPagina] = useState(0)
  const seguent = useCallback(() => setPagina((p) => Math.min(p + 1, total)), [total])
  const anterior = useCallback(() => setPagina((p) => Math.max(p - 1, 0)), [])
  const reinicia = useCallback(() => setPagina(0), [])

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') seguent()
      if (e.key === 'ArrowLeft') anterior()
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [seguent, anterior])

  return { pagina, acabat: pagina === total, seguent, anterior, reinicia }
}
