import { imatge, teDibuixos, teVeu } from './fitxers.ts'
import { contes, totsElsContes } from './index.ts'
import { escenes as escenesSopar } from './sopar/escenes.ts'

describe.each(totsElsContes)('$id', (conte) => {
  // Un conte sense cap dibuix encara és pendent i surt com a prova saltada. Si només en falten alguns, és un error.
  it.skipIf(conte.pagines.every((_, i) => !imatge(conte.id, i)))('té una il·lustració a cada pàgina', () => {
    conte.pagines.forEach((_, i) => expect(imatge(conte.id, i), `pàgina ${i + 1}`).toBeTruthy())
  })

  it('té un text i pistes a cada pàgina', () => {
    conte.pagines.forEach((p) => {
      expect(p.text.length).toBeGreaterThan(0)
      expect(p.alt && p.to && p.gest).toBeTruthy()
    })
  })

  it('només es pot escoltar si totes les pàgines tenen veu', () => {
    expect(teVeu(conte, () => 'veu.m4a')).toBe(true)
    expect(teVeu(conte, (_, i) => (i === 0 ? undefined : 'veu.m4a'))).toBe(false)
  })
})

it('el pare nou surt a les seves pàgines i els dibuixos originals es conserven', () => {
  escenesSopar.forEach((escena, i) => {
    const original = imatge('sopar', i, 'original')
    expect(original).toBeTruthy()
    expect(imatge('sopar', i, 'pare-camisa') !== original).toBe(/father bear/i.test(escena))
  })
})

it('un conte amb algun dibuix pendent no es dona per dibuixat', () => {
  const conte = contes[0]!
  expect(teDibuixos(conte)).toBe(true)
  expect(teDibuixos(conte, (_, i) => (i === 0 ? undefined : 'dibuix.webp'))).toBe(false)
})
