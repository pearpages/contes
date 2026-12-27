// npm run targeta → converteix illustracions/targeta.html en public/og.jpg (necessita Google Chrome al Mac).
import { execFile } from 'node:child_process'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import sharp from 'sharp'

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const arrel = new URL('../', import.meta.url)

const temporal = await mkdtemp(join(tmpdir(), 'contes-targeta-'))
try {
  const captura = join(temporal, 'targeta.png')
  await promisify(execFile)(
    CHROME,
    [
      '--headless',
      '--hide-scrollbars',
      '--allow-file-access-from-files',
      // Un perfil a part, per no tocar el navegador de qui l'executa.
      `--user-data-dir=${join(temporal, 'perfil')}`,
      '--window-size=1200,630',
      `--screenshot=${captura}`,
      new URL('illustracions/targeta.html', arrel).href,
    ],
    { timeout: 45_000 },
  )
  const { size } = await sharp(captura)
    .resize(1200, 630)
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(fileURLToPath(new URL('public/og.jpg', arrel)))
  console.log(`✓ public/og.jpg (${Math.round(size / 1024)} KB)`)
} finally {
  await rm(temporal, { recursive: true, force: true })
}
