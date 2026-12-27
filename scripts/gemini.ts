import { setTimeout } from 'node:timers/promises'

type Part = { text: string } | { inlineData: { mimeType: string; data: string } }
type Resposta = {
  error?: { message: string }
  candidates?: { finishReason?: string; content?: { parts?: { inlineData?: { mimeType: string; data: string } }[] } }[]
}

/** Demana una imatge o un àudio a Gemini i en torna els bytes. */
export async function demanaGemini(model: string, parts: Part[], generationConfig: object): Promise<Buffer> {
  const clau = process.env.GEMINI_API_KEY
  if (!clau) throw new Error('Falta GEMINI_API_KEY. Posa-la al fitxer .env (mira .env.example).')
  const demana = () =>
    fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': clau },
      body: JSON.stringify({ contents: [{ role: 'user', parts }], generationConfig }),
    })
  let r = await demana()
  // Si el servei va ple, s'espera cada cop una mica més.
  for (let intent = 1; intent <= 4 && (r.status === 429 || r.status >= 500); intent++) {
    await setTimeout(intent * 5000)
    r = await demana()
  }
  const cos = (await r.json()) as Resposta
  if (!r.ok) throw new Error(`Gemini ${r.status}: ${cos.error?.message}`)
  const dades = cos.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData
  if (!dades) throw new Error(`Gemini no ha tornat cap fitxer (${cos.candidates?.[0]?.finishReason}).`)
  return Buffer.from(dades.data, 'base64')
}

export const numero = (i: number) => String(i + 1).padStart(2, '0')

/** Llegeix "npm run <script> -- <conte> [pàgines]". Sense pàgines, les fa totes. */
export function arguments_(): { id: string; tria: (i: number) => boolean } {
  const [id, ...pagines] = process.argv.slice(2)
  if (!id || !/^[a-z0-9-]+$/.test(id)) throw new Error('Digues quin conte: per exemple, anar-a-dormir')
  return { id, tria: (i) => pagines.length === 0 || pagines.includes(String(i + 1)) }
}
