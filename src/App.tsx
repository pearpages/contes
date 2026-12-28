import { useEffect } from 'react'
import { Casa } from './components/Casa.tsx'
import { Explicar } from './components/Explicar.tsx'
import { Mirar } from './components/Mirar.tsx'
import { Porta } from './components/Porta.tsx'
import { teDibuixos, teVeu } from './contes/fitxers.ts'
import { monDe, trobaConte } from './contes/index.ts'
import { useIdioma } from './llengua.ts'
import { useRuta } from './ruta.ts'

export function App() {
  const ruta = useRuta()
  const { t, llengua, tradueix } = useIdioma()
  const original = ruta.conte ? trobaConte(ruta.conte) : undefined
  const conte = original && tradueix(original)
  const titol = conte ? `${conte.titol} | ${t.web}` : t.web

  useEffect(() => {
    document.title = titol
    window.scrollTo?.(0, 0)
  }, [titol, ruta.mode])

  if (!original) return <Casa mon={ruta.conte === 'castell' ? 'castell' : 'casa'} />
  if (!conte || !teDibuixos(conte)) return <Casa mon={monDe(original)} />
  if (ruta.mode === 'mirar') return <Mirar conte={conte} />
  if (ruta.mode === 'explicar') return <Explicar conte={conte} />
  if (ruta.mode === 'escoltar' && llengua === 'ca' && teVeu(conte)) return <Mirar conte={conte} ambVeu />
  return <Porta conte={conte} />
}
