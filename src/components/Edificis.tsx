/** Dibuix petit de cada edifici, per als botons de la portada. */
export function CasaPetita() {
  return (
    <svg className="edifici" viewBox="0 0 80 64" aria-hidden="true">
      <path className="edifici__teulada" d="M40 4 74 31v5H6v-5Z" />
      <path className="edifici__paret" d="M13 36h54v26H13Z" />
      <path className="edifici__llum" d="M21 55V47a6 6 0 0 1 12 0v8Z" />
      <path className="edifici__porta" d="M43 62V48a7 7 0 0 1 14 0v14Z" />
    </svg>
  )
}

export function CastellPetit() {
  return (
    <svg className="edifici edifici--castell" viewBox="0 0 80 64" aria-hidden="true">
      <path className="edifici__bandera" d="M15 1l9 3.5-9 3.5ZM65 1l9 3.5-9 3.5Z" />
      <path className="edifici__teulada" d="M14 6 26 27H2ZM64 6 76 27H52Z" />
      <path className="edifici__paret" d="M5 27h18v9h5v-6h6v6h12v-6h6v6h5v-9h18v35H5Z" />
      <path className="edifici__llum" d="M10 44v-6a4 4 0 0 1 8 0v6ZM62 44v-6a4 4 0 0 1 8 0v6Z" />
      <path className="edifici__porta" d="M32 62V51a8 8 0 0 1 16 0v11Z" />
    </svg>
  )
}

/** La part de dalt del castell: ocupa tota l'amplada i encaixa amb la façana. */
export function TorresDelCastell() {
  return (
    <svg className="edifici edifici--castell casa__torres" viewBox="0 0 680 170" aria-hidden="true">
      <path className="edifici__bandera" d="M62 4l34 12-34 12ZM618 4l34 12-34 12ZM340 24l30 11-30 11Z" />
      <path className="edifici__teulada" d="M60 14 112 92H8ZM620 14 672 92H568ZM340 34 384 96H296Z" />
      <path
        className="edifici__paret"
        d="M0 170V112h16V92h88v36h22v-18h28v18h28v-18h28v18h28v-18h28v18h38V96h72v32h38v-18h28v18h28v-18h28v18h28v-18h28v18h22V92h88v20h16v58Z"
      />
      <path
        className="edifici__llum"
        d="M46 144v-20a14 14 0 0 1 28 0v20ZM606 144v-20a14 14 0 0 1 28 0v20ZM328 138v-14a12 12 0 0 1 24 0v14Z"
      />
    </svg>
  )
}
