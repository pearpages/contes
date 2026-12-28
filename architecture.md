# Arquitectura

Com està fet Contes de cada dia. Les regles són a [principles.md](principles.md), els motius a [decisions.md](decisions.md), la seguretat a [security.md](security.md) i la feina oberta a [GitHub Issues](https://github.com/pearpages/contes/issues). Si el codi i aquest fitxer no coincideixen, té raó el codi i aquest fitxer té un error.

## Forma

Una web estàtica amb dues entrades, una per llengua: el català a l'arrel i el castellà a `/es/`. Totes dues són la mateixa aplicació de React i TypeScript, feta amb Vite. No té servidor, base de dades ni comptes. A part hi ha uns scripts de Node que s'executen a mà per crear els dibuixos i, a la fase 2, la veu.

## Mòduls

| Lloc | De què s'encarrega |
|---|---|
| `src/contes/` | El contingut. Una carpeta per conte amb el text (`conte.ts`), què s'hi dibuixa (`escenes.ts`) i els dibuixos |
| `src/contes/index.ts` | Quins contes hi ha, en quin ordre i a quin edifici viuen |
| `src/contes/es.ts` | Quins contes estan traduïts. Cada traducció (`conte.es.ts`) viu a la carpeta del seu conte |
| `src/contes/fitxers.ts` | Troba el dibuix i l'àudio de cada pàgina, i tria la versió del pare |
| `src/components/` | Les pantalles: `Casa` (portada dels dos edificis), `Porta` (tria de format), `Mirar` i `Explicar`. `Sortida` té els dos enllaços per sortir-ne: enrere a la porta, o a l'edifici del conte |
| `src/llengua.ts`, `src/textos.ts` | En quina llengua es veu la pàgina, i els textos de botons i pantalles en cada llengua |
| `src/engega.tsx` | Engega la web en una llengua. El criden les dues entrades, `main.tsx` i `main.es.tsx` |
| `src/ruta.ts` | Tradueix l'adreça a conte i format |
| `scripts/` | Creació de dibuixos i veu amb Gemini, de la targeta per compartir i de la icona. No forma part de la web |
| `public/` | Fitxers que es publiquen tal qual: el domini, la targeta per compartir, i la icona i el manifest de cada llengua per posar la web a la pantalla d'inici. Sense connexió no funciona |
| `illustracions/` | Imatges de referència (l'estil i els personatges) i el disseny de la targeta per compartir i de la icona |

## Flux de dades

1. L'adreça diu què es veu: `#/` és la casa, `#/castell` el castell, `#/<conte>` la porta d'un conte i `#/<conte>/<format>` el conte obert. Va darrere de `#` perquè funcioni en qualsevol allotjament estàtic. És igual en totes dues llengües: en canviar de llengua només canvia el que hi ha abans de `#`.
2. Els textos i els dibuixos s'inclouen en construir la web. Mentre es fa servir, no es demana res a cap altre servei.
3. Un conte només s'obre si té tots els dibuixos. «Escoltar» només surt si totes les pàgines tenen àudio.
4. En castellà només surten els contes traduïts, i encara no hi ha veu. Les traduccions només es carreguen a `/es/`.
5. No es desa res del visitant, tampoc la llengua.

Per crear un dibuix, l'script envia a Gemini l'escena i una imatge de referència. Els contes de la casa fan servir el full de personatges; els màgics, només l'estil i una pàgina model del mateix conte.

## Proves, build i publicació

Node surt de `mise.toml`. `npm run build` comprova els tipus i deixa la web a `dist/`, amb camins relatius. Cada push a `main` engega `.github/workflows/deploy.yml`: passa les proves, construeix la web i la publica a <https://contes.soms.cat> amb GitHub Pages ([ADR-0004](docs/adr/0004-publicacio-a-github-pages.md)). Les branques i les PR encara no es comproven soles.

### Com es prova (tests)

`npm test -- --run` passa totes les proves una vegada, amb Vitest i un navegador simulat:

- **Contingut:** `src/contes/contes.test.ts` comprova que cada conte sigui complet.
- **Llengües:** `src/llengua.test.tsx` comprova que cada traducció tingui les mateixes pàgines i pistes que l'original, i el canvi de llengua.
- **Navegació:** `src/App.test.tsx` recorre la portada, els dos edificis i els formats.
- **Veu:** `src/components/Escoltar.test.tsx` prova la fase 2 amb àudio simulat.

Els scripts de Gemini no tenen proves. L'aspecte i la qualitat dels dibuixos es miren a mà.
