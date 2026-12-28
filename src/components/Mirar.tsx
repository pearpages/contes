import { useEffect, useRef, useState } from 'react'
import { audio, imatge } from '../contes/fitxers.ts'
import type { Conte } from '../contes/tipus.ts'
import { useIdioma } from '../llengua.ts'
import { usePagines } from '../usePagines.ts'
import { Icona } from './Icona.tsx'
import { SurtDelConte, TotsElsContes } from './Sortida.tsx'
import './Mirar.css'

const LLISCAR_MINIM = 50

/** Dibuixos a pantalla completa, sense text. Amb veu, les pàgines passen soles. */
export function Mirar({ conte, ambVeu = false }: { conte: Conte; ambVeu?: boolean }) {
  const { t } = useIdioma()
  const { pagina, acabat, seguent, anterior, reinicia } = usePagines(conte.pagines.length)
  const [sonant, setSonant] = useState(ambVeu)
  const veu = useRef<HTMLAudioElement>(null)
  const iniciDit = useRef<number | null>(null)

  useEffect(() => {
    if (!veu.current) return
    if (sonant) veu.current.play().catch(() => setSonant(false))
    else veu.current.pause()
  }, [sonant, pagina])

  if (acabat) {
    return (
      <main className="mirar mirar--final">
        <img className="dibuix mirar__final" src={imatge(conte.id, conte.pagines.length - 1)} alt="" />
        <h1>{t.final}</h1>
        <div className="mirar__sortides">
          <button className="mirar__boto" onClick={reinicia} aria-label={t.repeteix}>
            <Icona nom="repeteix" />
          </button>
          <TotsElsContes conte={conte} />
        </div>
      </main>
    )
  }

  const proxima = imatge(conte.id, pagina + 1)
  return (
    <main
      className="mirar"
      onTouchStart={(e) => (iniciDit.current = e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        const final = e.changedTouches[0]?.clientX
        if (iniciDit.current === null || final === undefined) return
        const recorregut = final - iniciDit.current
        if (recorregut < -LLISCAR_MINIM) seguent()
        if (recorregut > LLISCAR_MINIM) anterior()
      }}
    >
      <img key={pagina} className="dibuix mirar__dibuix" src={imatge(conte.id, pagina)} alt={conte.pagines[pagina]?.alt} />
      {proxima && <link rel="preload" as="image" href={proxima} />}
      <div className="mirar__sortir">
        <SurtDelConte conte={conte} />
      </div>
      <button className="mirar__zona mirar__zona--anterior" onClick={anterior} disabled={pagina === 0} aria-label={t.paginaAnterior}>
        <Icona nom="anterior" />
      </button>
      <button className="mirar__zona mirar__zona--seguent" onClick={seguent} aria-label={t.paginaSeguent}>
        <Icona nom="seguent" />
      </button>
      {ambVeu && (
        <>
          <audio ref={veu} src={audio(conte.id, pagina)} onEnded={seguent} />
          <button className="mirar__boto mirar__veu" onClick={() => setSonant(!sonant)} aria-label={sonant ? t.pausa : t.escolta}>
            <Icona nom={sonant ? 'pausa' : 'engega'} />
          </button>
        </>
      )}
    </main>
  )
}
