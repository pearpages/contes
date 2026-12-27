import { useSyncExternalStore } from 'react'

export type Mode = 'mirar' | 'explicar' | 'escoltar'
export type Ruta = { conte?: string; mode?: Mode }

const modes: string[] = ['mirar', 'explicar', 'escoltar'] satisfies Mode[]

export function llegeixRuta(hash: string): Ruta {
  const [conte, mode] = hash.replace(/^#\/?/, '').split('/')
  if (!conte) return {}
  return mode && modes.includes(mode) ? { conte, mode: mode as Mode } : { conte }
}

const subscriu = (avisa: () => void) => {
  window.addEventListener('hashchange', avisa)
  return () => window.removeEventListener('hashchange', avisa)
}

export const useRuta = () => llegeixRuta(useSyncExternalStore(subscriu, () => window.location.hash))
