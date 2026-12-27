import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { App } from './App.tsx'
import { contes } from './contes/index.ts'

const conte = contes[0]!
const obre = (hash: string) => {
  window.location.hash = hash
  render(<App />)
}
afterEach(cleanup)

it('la portada porta al conte', () => {
  obre('')
  expect(screen.getByRole('link', { name: conte.titol }).getAttribute('href')).toBe(`#/${conte.id}`)
})

it('mirar no ensenya text i arriba fins al final', () => {
  obre(`#/${conte.id}/mirar`)
  expect(screen.queryByText(conte.pagines[0]!.text[0]!)).toBeNull()
  conte.pagines.forEach((p) => {
    expect(screen.getByAltText(p.alt)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Pàgina següent' }))
  })
  fireEvent.click(screen.getByRole('button', { name: 'Torna a començar' }))
  expect(screen.getByAltText(conte.pagines[0]!.alt)).toBeTruthy()
})

it('explicar ensenya el text i les pistes, i es pot passar amb el teclat', () => {
  obre(`#/${conte.id}/explicar`)
  expect(screen.getByText(conte.pagines[0]!.to)).toBeTruthy()
  act(() => void fireEvent.keyDown(window, { key: 'ArrowRight' }))
  expect(screen.getByText(conte.pagines[1]!.text[0]!)).toBeTruthy()
})

it('una adreça desconeguda porta a la portada', () => {
  obre('#/no-existeix')
  expect(screen.getByText('Contes de cada dia')).toBeTruthy()
})

it('la finestra de dormir ofereix els dos contes, i del màgic es torna a la mateixa finestra', () => {
  obre('#/anar-a-dormir')
  const magic = screen.getByRole('link', { name: 'Mirar: La Lluna que no tenia son' })
  expect(magic.getAttribute('href')).toBe('#/lluna/mirar')
  expect(screen.getByRole('link', { name: /Mirar: En Jaume/ })).toBeTruthy()
  cleanup()

  obre('#/lluna')
  expect(screen.getByRole('link', { name: /Mirar: En Jaume/ })).toBeTruthy()
})
