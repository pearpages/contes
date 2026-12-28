// npm run icona → converteix illustracions/icona.svg en les icones de public/ per a la pantalla d'inici.
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const arrel = new URL('../', import.meta.url)
const origen = fileURLToPath(new URL('illustracions/icona.svg', arrel))

for (const mida of [180, 192, 512]) {
  await sharp(origen, { density: 144 })
    .resize(mida, mida)
    .flatten()
    .png()
    .toFile(fileURLToPath(new URL(`public/icona-${mida}.png`, arrel)))
  console.log(`✓ public/icona-${mida}.png`)
}
