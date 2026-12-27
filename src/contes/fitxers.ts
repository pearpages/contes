import type { Conte } from './tipus.ts'

const imatges = import.meta.glob<string>('./*/*.webp', { eager: true, query: '?url', import: 'default' })
const imatgesPareCamisa = import.meta.glob<string>('./*/pare-camisa/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})
const audios = import.meta.glob<string>('./*/*.m4a', { eager: true, query: '?url', import: 'default' })

const cami = (id: string, pagina: number, extensio: string) =>
  `./${id}/${String(pagina + 1).padStart(2, '0')}.${extensio}`

/**
 * Quin pare es veu a la web:
 * - 'pare-camisa': sense ulleres, amb samarreta i sobrecamisa.
 * - 'original': amb ulleres i jersei.
 */
type Versio = 'original' | 'pare-camisa'
const VERSIO: Versio = 'pare-camisa'

/** Les pàgines on no surt el pare només tenen l'original. */
export const imatge = (id: string, pagina: number, versio: Versio = VERSIO) =>
  (versio === 'pare-camisa' ? imatgesPareCamisa[cami(`${id}/pare-camisa`, pagina, 'webp')] : undefined) ??
  imatges[cami(id, pagina, 'webp')]
export const audio = (id: string, pagina: number) => audios[cami(id, pagina, 'm4a')]

/** Un conte màgic no s'ensenya fins que té tots els dibuixos. */
export const teDibuixos = (conte: Conte, busca = imatge) => conte.pagines.every((_, i) => busca(conte.id, i))

/** Un conte es pot escoltar quan totes les pàgines tenen la seva veu. */
export const teVeu = (conte: Conte, busca = audio) => conte.pagines.every((_, i) => busca(conte.id, i))
