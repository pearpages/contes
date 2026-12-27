import { useEffect } from 'react'
import { Casa } from './components/Casa.tsx'
import { Explicar } from './components/Explicar.tsx'
import { Mirar } from './components/Mirar.tsx'
import { Porta } from './components/Porta.tsx'
import { teDibuixos, teVeu } from './contes/fitxers.ts'
import { monDe, trobaConte } from './contes/index.ts'
import { useRuta } from './ruta.ts'

export function App() {
  const ruta = useRuta()
  const conte = ruta.conte ? trobaConte(ruta.conte) : undefined

  useEffect(() => {
    document.title = conte ? `${conte.titol} | Contes de cada dia` : 'Contes de cada dia'
    window.scrollTo?.(0, 0)
  }, [conte, ruta.mode])

  if (!conte) return <Casa mon={ruta.conte === 'castell' ? 'castell' : 'casa'} />
  if (!teDibuixos(conte)) return <Casa mon={monDe(conte)} />
  if (ruta.mode === 'mirar') return <Mirar conte={conte} />
  if (ruta.mode === 'explicar') return <Explicar conte={conte} />
  if (ruta.mode === 'escoltar' && teVeu(conte)) return <Mirar conte={conte} ambVeu />
  return <Porta conte={conte} />
}
