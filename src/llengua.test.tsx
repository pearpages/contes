import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { App } from './App.tsx'
import { traduccionsEs } from './contes/es.ts'
import { contesMagics, totsElsContes, trobaConte } from './contes/index.ts'
import { ContextIdioma } from './llengua.ts'

const obre = (hash: string, castella = true) => {
  window.location.hash = hash
  const app = <App />
  render(castella ? <ContextIdioma value={{ llengua: 'es', traduccions: traduccionsEs }}>{app}</ContextIdioma> : app)
}
afterEach(cleanup)

describe.each(totsElsContes)('$id en castellà', ({ id, pagines }) => {
  const traduccio = traduccionsEs[id]

  // Un conte sense traduir és pendent. Si està traduït, ha de tenir les mateixes pàgines i pistes que l'original.
  it.skipIf(!traduccio)('té les mateixes pàgines i pistes que en català', () => {
    expect(traduccio!.titol && traduccio!.resum).toBeTruthy()
    expect(traduccio!.pagines).toHaveLength(pagines.length)
    traduccio!.pagines.forEach((p, i) => {
      expect(p.text, `pàgina ${i + 1}`).toHaveLength(pagines[i]!.text.length)
      expect(p.alt && p.to && p.gest, `pàgina ${i + 1}`).toBeTruthy()
      expect(!!p.pregunta, `pregunta de la pàgina ${i + 1}`).toBe(!!pagines[i]!.pregunta)
    })
  })
})

it('totes les traduccions són de contes que existeixen', () => {
  Object.keys(traduccionsEs).forEach((id) => expect(trobaConte(id), id).toBeTruthy())
})

it('la portada castellana només té contes traduïts i torna al català', () => {
  obre('#/castell')
  expect(screen.getByText('Érase una vez')).toBeTruthy()
  expect(screen.getByRole('link', { name: traduccionsEs.catifa!.titol })).toBeTruthy()
  expect(document.querySelectorAll('.finestra')).toHaveLength(contesMagics.filter((c) => traduccionsEs[c.id]).length)
  expect(screen.getByRole('link', { name: 'Català' }).getAttribute('href')).toBe('../#/castell')
})

it('es canvia de llengua sense sortir del conte', () => {
  obre('#/catifa', false)
  expect(screen.getByRole('link', { name: 'Castellano' }).getAttribute('href')).toBe('es/#/catifa')
  cleanup()
  obre('#/catifa')
  expect(screen.getByRole('link', { name: 'Català' }).getAttribute('href')).toBe('../#/catifa')
  expect(document.title).toBe('La princesa y la alfombra voladora | Cuentos de cada día')
})

it('explicar un conte en castellà no barreja llengües', () => {
  obre('#/cinturo/explicar')
  expect(screen.getByText('Hoy Jaume va al bosque en coche.')).toBeTruthy()
  traduccionsEs.cinturo!.pagines.forEach(() => act(() => void fireEvent.keyDown(window, { key: 'ArrowRight' })))
  expect(screen.getByText(/Colorín, colorado/)).toBeTruthy()
  expect(screen.getByRole('link', { name: 'Todos los cuentos' }).getAttribute('href')).toBe('#/')
})
