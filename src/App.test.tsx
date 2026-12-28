import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { App } from './App.tsx'
import { contes, contesMagics } from './contes/index.ts'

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

it.each(['mirar', 'explicar'])('de %s se surt a la porta del conte, i al final, a tots els contes', (mode) => {
  const magic = contesMagics[0]!
  obre(`#/${magic.id}/${mode}`)
  expect(screen.getByRole('link', { name: 'Surt del conte' }).getAttribute('href')).toBe(`#/${magic.id}`)
  expect(screen.queryByRole('link', { name: 'Tots els contes' })).toBeNull()
  magic.pagines.forEach(() => act(() => void fireEvent.keyDown(window, { key: 'ArrowRight' })))
  expect(screen.getByRole('link', { name: 'Tots els contes' }).getAttribute('href')).toBe('#/castell')
})

it('una adreça desconeguda porta a la portada', () => {
  obre('#/no-existeix')
  expect(screen.getByText('Contes de cada dia')).toBeTruthy()
})

it('es passa de la casa al castell, i del castell a la casa', () => {
  obre('')
  const castell = screen.getByRole('link', { name: 'Castell màgic' })
  expect(screen.getByRole('link', { name: 'Casa d’en Jaume' }).getAttribute('aria-current')).toBe('page')
  act(() => {
    window.location.hash = castell.getAttribute('href')!
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  })
  expect(screen.getByText('Hi havia una vegada')).toBeTruthy()
  expect(screen.getByRole('link', { name: 'El Drac Badall' })).toBeTruthy()
  expect(screen.queryByRole('link', { name: conte.titol })).toBeNull()
})

it('d’un conte màgic es torna al castell, i d’un d’en Jaume, a la casa', () => {
  obre('#/drac')
  expect(screen.getByRole('link', { name: 'Tots els contes' }).getAttribute('href')).toBe('#/castell')
  cleanup()
  obre('#/dents')
  expect(screen.getByRole('link', { name: 'Tots els contes' }).getAttribute('href')).toBe('#/')
})

it('el crèdit surt als dos edificis, però no dins dels contes', () => {
  for (const [hash, hiEs] of [['', true], ['#/castell', true], [`#/${conte.id}/mirar`, false]] as const) {
    obre(hash)
    expect(screen.queryByRole('link', { name: 'pearpages' }) !== null, hash).toBe(hiEs)
    cleanup()
  }
})
