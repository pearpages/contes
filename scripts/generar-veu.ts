// Fase 2. npm run veu -- anar-a-dormir [3 7]
// Desa una pista per pàgina. Quan hi són totes, la web mostra sola "Escoltar".
// També s'hi poden posar gravacions pròpies: 01.m4a, 02.m4a…
import { execFile } from 'node:child_process'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import { trobaConte } from '../src/contes/index.ts'
import { arguments_, demanaGemini, numero } from './gemini.ts'

const MODEL = process.env.GEMINI_TTS_MODEL ?? 'gemini-2.5-flash-preview-tts'
const VEU = process.env.GEMINI_TTS_VOICE ?? 'Sulafat'
const FREQUENCIA = 24_000

/** Gemini torna àudio cru; aquí s'hi posa la capçalera WAV (mono, 16 bits). */
function wav(cru: Buffer): Buffer {
  const cap = Buffer.alloc(44)
  cap.write('RIFF', 0)
  cap.writeUInt32LE(36 + cru.length, 4)
  cap.write('WAVEfmt ', 8)
  cap.writeUInt32LE(16, 16)
  cap.writeUInt16LE(1, 20)
  cap.writeUInt16LE(1, 22)
  cap.writeUInt32LE(FREQUENCIA, 24)
  cap.writeUInt32LE(FREQUENCIA * 2, 28)
  cap.writeUInt16LE(2, 32)
  cap.writeUInt16LE(16, 34)
  cap.write('data', 36)
  cap.writeUInt32LE(cru.length, 40)
  return Buffer.concat([cap, cru])
}

const { id, tria } = arguments_()
const conte = trobaConte(id)
if (!conte) throw new Error(`No hi ha cap conte que es digui ${id}`)

const temporal = await mkdtemp(join(tmpdir(), 'contes-veu-'))
try {
  for (const [i, pagina] of conte.pagines.entries()) {
    if (!tria(i)) continue
    const cru = await demanaGemini(
      MODEL,
      [
        {
          text: `Ets una persona que explica contes a un nen de tres anys. Parla en català central, amb pronúncia natural, a poc a poc i amb calidesa. To d'aquesta pàgina: ${pagina.to}\nLlegeix només això:\n${pagina.text.join('\n')}`,
        },
      ],
      { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VEU } } } },
    )
    const origen = join(temporal, `${numero(i)}.wav`)
    const desti = fileURLToPath(new URL(`../src/contes/${id}/${numero(i)}.m4a`, import.meta.url))
    await writeFile(origen, wav(cru))
    await promisify(execFile)('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '96000', origen, desti])
    console.log(`✓ ${id} ${numero(i)}`)
  }
} finally {
  await rm(temporal, { recursive: true, force: true })
}
