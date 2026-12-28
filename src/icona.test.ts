import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

// Si en falta cap, el telèfon posa una lletra o una captura en lloc de la icona.
it.each([
  ['index.html', 'public'],
  ['es/index.html', 'public/es'],
])('%s té icona per a la pantalla d’inici', (pagina, carpeta) => {
  const html = readFileSync(pagina, 'utf8')
  const enllac = (rel: string) => html.match(new RegExp(`rel="${rel}" href="([^"]+)"`))?.[1] ?? 'cap'
  expect(existsSync(join('public', enllac('apple-touch-icon')))).toBe(true)

  expect(join('public', enllac('manifest'))).toBe(join(carpeta, 'manifest.webmanifest'))
  const { icons } = JSON.parse(readFileSync(join(carpeta, 'manifest.webmanifest'), 'utf8'))
  expect(icons.length).toBeGreaterThan(0)
  icons.forEach(({ src }: { src: string }) => expect(existsSync(join(carpeta, src)), src).toBe(true))
})
