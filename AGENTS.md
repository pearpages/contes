# Contes de cada dia

Web de contes il·lustrats en català per a nens d'uns 3 anys. Té dos edificis: la casa, amb contes de situacions quotidianes, i el castell, amb contes màgics sobre els mateixos temes. És una web estàtica, sense servidor ni comptes. Es publica a <https://contes.soms.cat>.

## Documents del projecte: llegeix-los abans de treballar

| Fitxer | Què hi ha |
|---|---|
| [principles.md](principles.md) | Les regles que segueix qualsevol canvi |
| [architecture.md](architecture.md) | Com està fet: mòduls, flux de dades, proves i build |
| [decisions.md](decisions.md) | Índex dels ADR de `docs/adr/`: per què s'ha triat cada cosa |
| [Issues](https://github.com/pearpages/contes/issues) | Feina oberta, també al tauler [Backlog](https://github.com/users/pearpages/projects/3). Les issues tancades i el git diuen què s'ha fet |
| [security.md](security.md) | Superfície d'atac, claus, dependències i com avisar d'un problema |
| [LICENSE](LICENSE) | MIT per al codi. Els textos i dibuixos, CC BY-NC-SA 4.0: [LICENSE-CONTES.md](LICENSE-CONTES.md) |

[README.md](README.md) és l'entrada per a qui fa servir el projecte.

Knowledge standard: craft v4 (`/craft:scaffold check` upgrades it)

## Com es treballa

1. **Llegeix `principles.md` abans de tocar codi, textos o dibuixos.** Si un canvi trenca una regla, para i pregunta.
2. **La feina és a GitHub Issues**, no en un fitxer. Feina nova: una issue amb etiquetes `type:*`, `priority:*` i `area:*`. Feina acabada: es tanca des del commit o la PR (`Fixes #N`).
3. **Un canvi d'estructura o de comportament actualitza `architecture.md` en el mateix commit**, i el README si es nota des de fora.
4. **Una tria entre alternatives reals** és un ADR nou a `docs/adr/` i una línia a `decisions.md`. Es proposa abans d'acceptar-lo. Un ADR acceptat no s'edita: se'n fa un de nou que el substitueix.
5. **Tot el que toqui claus, entrada de dades o dependències es compara amb `security.md`**, que s'actualitza si la superfície canvia.
6. **En acabar una sessió, els resultats van a aquests fitxers i a les issues, no aquí.** Aquest fitxer no és un diari.
7. Demana confirmació abans de res que surti enfora: push, publicar, desplegar, o gastar saldo de Gemini. Un push a `main` publica la web.

## Ordres

- `npm run dev`: engega la web en local.
- `npm test -- --run`: passa totes les proves una vegada.
- `npm run build`: comprova els tipus i construeix la web a `dist/`.
- `npm run imatges -- <conte> [pàgines]`: dibuixa pàgines amb Gemini. Gasta saldo i sobreescriu les que ja hi són.
- `npm run imatges:pare -- <conte> [pàgines]`: fa la versió del pare amb sobrecamisa, desada a part.
- `npm run icona`: refà les icones de la pantalla d'inici, a partir d'`illustracions/icona.svg`.
- `npm run targeta`: refà la imatge que surt en compartir l'enllaç, a partir d'`illustracions/targeta.html`. Necessita Google Chrome.
- `npm run veu -- <conte> [pàgines]`: fase 2, crea la veu. Gasta saldo i necessita macOS.

## Trampes que ja han passat

- **`npm test` no acaba mai** → engega vitest en mode watch → fes servir `npm test -- --run`.
- **Un dibuix surt amb un braç de més o de menys, o amb lletres** → el model d'imatges s'equivoca sovint → mira cada dibuix nou en gran, no en miniatura, i refés només aquella pàgina.
- **Gemini respon 402** → s'ha acabat el saldo, que és del compte de facturació i no del projecte → cal recarregar-lo; repetir la crida no serveix de res.
- **Es perd un dibuix bo en refer un conte** → sense números de pàgina, l'script els refà tots → passa-li només les pàgines que vols canviar.
