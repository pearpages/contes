export type Pagina = {
  /** Frases del conte, una per paràgraf. */
  text: string[]
  /** Descripció de la il·lustració per a qui no la pot veure. */
  alt: string
  /** Com dir-ho. Ho llegeixen els pares i, a la fase 2, també la veu. */
  to: string
  /** Què fer mentre s'explica. */
  gest: string
  /** Pregunta per fer participar el nen. */
  pregunta?: string
}

export type Conte = {
  id: string
  titol: string
  resum: string
  /** Pàgina que es veu a la finestra de la portada, comptant des de 0. */
  portada: number
  pagines: Pagina[]
}
