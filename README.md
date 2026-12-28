# Contes de cada dia

[![Publicació](https://github.com/pearpages/contes/actions/workflows/deploy.yml/badge.svg)](https://github.com/pearpages/contes/actions/workflows/deploy.yml)
[![Llicència: MIT i CC BY-NC-SA 4.0](https://img.shields.io/badge/llic%C3%A8ncia-MIT%20%2B%20CC%20BY--NC--SA%204.0-4d8a72)](#llicència)

Trenta-dos contes il·lustrats en català per a nens d'uns 3 anys. També hi ha la [versió en castellà](https://contes.soms.cat/es/). A la casa, en Jaume i la Cristina, dos ossets germans, viuen situacions de cada dia. Al castell, hi ha contes màgics sobre els mateixos temes.

**Obre els contes: [contes.soms.cat](https://contes.soms.cat)**

[![La portada de la web: a l'esquerra, la casa d'en Jaume; a la dreta, el castell màgic. Cada finestra és un conte.](docs/imatges/casa-i-castell.webp)](https://contes.soms.cat)

Cada conte té tres maneres d'entrar-hi:

- **Mirar:** només dibuixos, per al nen.
- **Explicar:** text i pistes de to, gest i preguntes, per als pares.
- **Escoltar (fase 2):** veu, i les pàgines passen soles. Apareix quan totes les pàgines tenen àudio.

## Engegar-ho

```bash
npm install
npm run dev
npm test -- --run
npm run build
```

## Afegir un conte

1. Crea la carpeta `src/contes/<nom>/` amb `conte.ts` (text i pistes) i `escenes.ts` (què s'hi dibuixa).
2. Afegeix-lo a `src/contes/index.ts`, en l'ordre en què ha de sortir a la portada.
3. Copia `.env.example` a `.env`, posa-hi la clau de Gemini i executa `npm run imatges -- <nom>`.

Per tenir-lo també en castellà, escriu `conte.es.ts` a la mateixa carpeta i afegeix-lo a `src/contes/es.ts`. Sense traducció, el conte no surt a la versió castellana.

Els personatges surten sempre d'`illustracions/personatges.png`. Per refer només unes pàgines: `npm run imatges -- <nom> 3 7`.

## Les dues versions del pare

La web ensenya el pare sense ulleres, amb samarreta i sobrecamisa. Els dibuixos originals, amb ulleres i jersei, es conserven a la carpeta de cada conte; els nous són a `pare-camisa/`. Per canviar de versió, edita `VERSIO` a `src/contes/fitxers.ts`.

En un conte nou, després de generar les imatges, executa `npm run imatges:pare -- <nom>`.

## Fase 2: la veu

`npm run veu -- <nom>` crea un àudio per pàgina a partir del text i de la pista de to (necessita macOS). També s'hi poden posar gravacions pròpies: `01.m4a`, `02.m4a`…

## Contes màgics («Hi havia una vegada»)

Els contes sense en Jaume viuen al castell; els d'en Jaume, a la casa. A la portada es canvia d'un edifici a l'altre amb els dos botons de baix.
Es fan com qualsevol altre conte, amb dues diferències:

- A `src/contes/index.ts` s'afegeixen a `contesMagics`, a la mateixa posició que el tema té a `contes`.
- A `escenes.ts` hi ha `nomesEstil = true` (no fa servir la família d'en Jaume) i `model`, la pàgina que fixa com són els personatges. Aquesta es dibuixa primer.

Un conte màgic no surt al castell fins que té tots els dibuixos.

## Documentació

Qui vulgui treballar en el projecte, persona o agent, pot començar per [AGENTS.md](AGENTS.md).

## Llicència

El codi és [MIT](LICENSE). Els textos i els dibuixos dels contes són [CC BY-NC-SA 4.0](LICENSE-CONTES.md): es poden compartir i adaptar citant-ne l'origen, sense ús comercial i amb la mateixa llicència.
