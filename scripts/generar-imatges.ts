// npm run imatges -- personatges            → full de personatges
// npm run imatges -- anar-a-dormir [3 7]    → pàgines d'un conte
// npm run imatges:pare -- sopar [1 7]       → les del pare amb sobrecamisa, desades a part
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { arguments_, demanaGemini, numero } from './gemini.ts'

const MODEL = process.env.GEMINI_IMAGE_MODEL ?? 'gemini-2.5-flash-image'
const arrel = new URL('../', import.meta.url)
const ESTIL =
  "Soft warm watercolour children's picture book illustration on plain white paper, gentle pencil outlines, cosy colours, simple uncluttered composition readable by a 3-year-old, loose watercolour edges fading to white. Absolutely no text, letters or numbers."

const referencia = async (cami: string) => ({
  inlineData: { mimeType: cami.endsWith('.webp') ? 'image/webp' : 'image/png', data: (await readFile(new URL(cami, arrel))).toString('base64') },
})
const dibuixa = (parts: Parameters<typeof demanaGemini>[1]) =>
  demanaGemini(MODEL, parts, { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '4:3' } })

const PARE_CAMISA = process.env.PARE === 'camisa'
const PARE = /father bear( \([^)]*\))?/gi
const PARE_NOU =
  'father bear (darker brown fur, NO glasses, wearing an OPEN sage-green button-up overshirt with a shirt collar over a plain white T-shirt, brown trousers)'

const { id, tria } = arguments_()

if (id === 'personatges') {
  const imatge = await dibuixa([
    await referencia('illustracions/estil.png'),
    {
      text: `Using the exact art style of this image and the same bear cub, draw a character sheet on plain white: a bear family standing in a row, full body, well separated. From left to right: 1) FATHER bear, tall, darker brown fur, round glasses, green jumper, brown trousers. 2) MOTHER bear, honey brown fur, mustard yellow cardigan over a long white and blue dress. 3) The BOY cub, about 3 years old, same face as in the image, red T-shirt and blue shorts. 4) The same BOY cub again in blue and white striped pyjamas holding the beige plush rabbit with a blue patch on its tummy. 5) The BABY sister cub, tiny, pale cream fur, sitting, in a white sleepsuit with yellow dots. ${ESTIL}`,
    },
  ])
  await writeFile(new URL('illustracions/personatges.png', arrel), imatge)
  console.log('✓ personatges')
} else {
  const { escenes, model, nomesEstil } = (await import(`../src/contes/${id}/escenes.ts`)) as {
    escenes: string[]
    model?: number
    nomesEstil?: boolean
  }
  const full = await referencia(
    nomesEstil
      ? 'illustracions/estil.png'
      : PARE_CAMISA
        ? 'illustracions/personatges-pare-camisa.png'
        : 'illustracions/personatges.png',
  )
  const carpeta = new URL(`src/contes/${id}/${PARE_CAMISA ? 'pare-camisa/' : ''}`, arrel)
  await mkdir(carpeta, { recursive: true })
  const demanades = process.argv.length > 3
  // Una pàgina ja feta pot fer de model per als personatges que no són al full.
  const llegeixModel = async () => (model ? [await referencia(`src/contes/${id}/${numero(model - 1)}.webp`)] : [])
  const pendents = [...escenes.entries()].filter(
    ([i, escena]) => tria(i) && (!PARE_CAMISA || demanades || escena.search(PARE) >= 0),
  )
  const dibuixaPagina = async ([i, escena]: [number, string]) => {
    const paginaModel = i + 1 === model ? [] : await llegeixModel()
    const guio = nomesEstil
      ? `The first image ONLY shows the art style: do NOT draw its bear, rabbit, bed or room. ${paginaModel.length ? 'The second image is an earlier page of the same book: keep its characters identical (shape, colours, face, clothes), but the pose, the facial expression, the background and the composition must follow the scene below, not that page. ' : ''}Never write letters, words or names in the picture. Draw ONE picture book scene. Draw each character once, with complete and correct limbs, and only those the scene names.`
      : `${paginaModel.length ? 'The second image is an earlier page of the same book: keep any secondary character identical to it, but do not copy its composition. ' : ''}The first image is a character sheet. Draw ONE new picture book scene, not a sheet, keeping these characters' faces, fur, proportions and clothes identical. Draw each character at most once and only those the scene names.`
    const imatge = await dibuixa([
      full,
      ...paginaModel,
      {
        text: `${guio} Scene: ${PARE_CAMISA ? escena.replace(PARE, PARE_NOU) : escena} ${ESTIL}`,
      },
    ])
    // Es retalla un 4% per banda: el model hi deixa ombres de paper a les cantonades.
    const { width, height } = await sharp(imatge).metadata()
    const marge = { x: Math.round(width * 0.04), y: Math.round(height * 0.04) }
    await sharp(imatge)
      .extract({ left: marge.x, top: marge.y, width: width - 2 * marge.x, height: height - 2 * marge.y })
      .resize({ width: 1200 })
      .webp({ quality: 84 })
      .toFile(fileURLToPath(new URL(`${numero(i)}.webp`, carpeta)))
    console.log(`✓ ${id} ${numero(i)}`)
  }
  // El model primer: les altres pàgines s'hi han d'assemblar.
  const primera = pendents.findIndex(([i]) => i + 1 === model)
  if (primera >= 0) await dibuixaPagina(pendents.splice(primera, 1)[0]!)
  const ALHORA = 4
  await Promise.all(
    Array.from({ length: ALHORA }, async () => {
      for (let seguent = pendents.shift(); seguent; seguent = pendents.shift()) await dibuixaPagina(seguent)
    }),
  )
}
