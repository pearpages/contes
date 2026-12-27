import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { App } from '../App.tsx'
import { contes } from '../contes/index.ts'

vi.mock('../contes/fitxers.ts', () => ({
  imatge: (_: string, i: number) => `${i}.webp`,
  audio: (_: string, i: number) => `${i}.m4a`,
  teVeu: () => true,
  teDibuixos: () => true,
}))

const conte = contes[0]!
afterEach(cleanup)

it('quan hi ha veu, apareix Escoltar i les pàgines passen soles', () => {
  const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockReturnValue()

  window.location.hash = `#/${conte.id}`
  const { unmount } = render(<App />)
  expect(screen.getAllByRole('link', { name: /Escoltar/ })).toHaveLength(2)
  unmount()

  window.location.hash = `#/${conte.id}/escoltar`
  const vista = render(<App />)
  fireEvent.ended(vista.container.querySelector('audio')!)
  expect(screen.getByAltText(conte.pagines[1]!.alt)).toBeTruthy()
  expect(play).toHaveBeenCalledTimes(2)
})
