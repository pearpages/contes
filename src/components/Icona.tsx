const dibuixos = {
  ull: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z M12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6Z',
  llibre: 'M12 6.5C9.5 4.8 6 4.5 3 5v13c3-.5 6.5-.2 9 1.5 2.5-1.7 6-2 9-1.5V5c-3-.5-6.5-.2-9 1.5Z M12 6.5v13',
  orella: 'M6.5 9.5a5.5 5.5 0 0 1 11 0c0 4-3.5 4.5-3.5 7.5a3 3 0 0 1-5.5 1.6 M9.5 9.7a2.5 2.5 0 0 1 5 0c0 1.8-2 2-2 3.8',
  seguent: 'M9 5l7 7-7 7',
  anterior: 'M15 5l-7 7 7 7',
  casa: 'M3.5 11.5 12 4l8.5 7.5 M6 10v9.5h12V10',
  repeteix: 'M4.5 12a7.5 7.5 0 1 0 2.4-5.5 M4.5 4v4h4',
  pausa: 'M9 6v12 M15 6v12',
  engega: 'M8 5.5v13l10.5-6.5Z',
}

export function Icona({ nom }: { nom: keyof typeof dibuixos }) {
  return (
    <svg className="icona" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor"
      strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dibuixos[nom]} />
    </svg>
  )
}
