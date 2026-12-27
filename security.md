# Seguretat

La superfície d'atac de Contes de cada dia i les regles que la protegeixen. Les regles generals són a [principles.md](principles.md); com encaixen les peces, a [architecture.md](architecture.md). Actualitza aquest fitxer quan la superfície canviï.

## Com avisar d'un problema

Obre un [avís privat a GitHub](https://github.com/pearpages/contes/security/advisories/new): només el veu qui manté el projecte. No facis servir una issue pública per a un problema sense resoldre.

## Superfície

- **La web:** estàtica, sense servidor, comptes, formularis, galetes ni analítica. L'única entrada és l'adreça: el text de després de `#` es compara amb la llista de contes i no es mostra ni s'executa.
- **La publicació:** ho fa GitHub Actions des de `main`, sense cap clau desada. Les accions estan fixades a una versió exacta, i només el pas de publicar té permís per fer-ho.
- **Els scripts:** els executa a mà qui desenvolupa. El nom del conte només admet lletres minúscules, números i guions, perquè no pugui sortir de la seva carpeta.
- **Tercers:** només Gemini, i només des dels scripts. Rep les escenes, els textos per a la veu i les imatges de referència.

## Claus

- L'única clau és `GEMINI_API_KEY`. Viu a `.env`, que git ignora; `.env.example` només en diu el nom.
- No es fa servir mai dins de `src/` (P6) ni es mostra en registres.
- Si s'escapa, es revoca a Google AI Studio i se'n crea una de nova.

## Privacitat

El repositori és públic. No s'hi posen fotos ni dades de persones reals, ni a les imatges de referència.

## Dependències

Les mínimes: a la web hi arriben React, dues fonts tipogràfiques i el crèdit compartit `@pearpages/credit`, servits des de la mateixa web. El fitxer de versions (`package-lock.json`) es desa al repositori. TODO: set up Dependabot (https://github.com/pearpages/contes/issues/5), perquè les actualitzacions encara no són automàtiques.

## Riscos coneguts

Cap de conegut.
