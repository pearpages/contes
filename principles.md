# Principis

Qualsevol canvi, de codi, textos, dibuixos o procés, compleix aquestes regles. Si en trenca una, para i pregunta. Canviar un principi és una decisió: necessita l'acord de l'usuari i un ADR ([decisions.md](decisions.md)). Com està fet el projecte és a [architecture.md](architecture.md); la seguretat, a [security.md](security.md).

## Contes

**P1. Cada pàgina és completa: dibuix, text, descripció del dibuix, to i gest.**
*Why:* el mateix conte es mira sense text, s'explica en veu alta i l'ha de poder seguir qui no veu el dibuix. *Check:* `src/contes/contes.test.ts`.

**P2. El català es revisa amb eines oficials.** Els textos nous passen pel corrector de Softcatalà, i les paraules dubtoses es busquen al DIEC.
*Why:* la primera versió tenia castellanismes i un accent antic. *Check:* No script: el corrector marca com a error els sorolls inventats, i cal que algú ho decideixi.

**P3. Els dibuixos originals no es perden.** Una versió nova es desa a part.
*Why:* refer un dibuix costa diners i no surt mai igual. *Check:* `src/contes/contes.test.ts` comprova les dues versions del pare.

**P4. La casa i el castell tenen els temes en el mateix ordre.**
*Why:* en canviar d'edifici, la mateixa finestra parla del mateix tema. *Check:* No script: si dos contes tracten el mateix tema ho ha de jutjar una persona.

## Codi

**P5. Els estils van en fitxers `.css`, amb noms de bloc i d'element.** Res d'estils inline ni CSS-in-JS.
*Why:* els components es llegeixen millor i l'aspecte es canvia en un sol lloc. *Check:* `git grep -n "style=" -- src` no troba res. Ho farà el CI: https://github.com/pearpages/contes/issues/4.

**P6. La clau de Gemini no arriba mai al navegador.** Només la fan servir els scripts de `scripts/`.
*Why:* tot el que hi ha a `src/` és públic quan es publica la web. *Check:* `git grep -n "GEMINI" -- src` no troba res. Ho farà el CI: https://github.com/pearpages/contes/issues/4.

## Procés

**P7. Cada coneixement té el seu fitxer.** Com es treballa → `AGENTS.md`; regles → aquí; com està fet → `architecture.md`; per què → un ADR; feina → GitHub Issues; riscos → `security.md`.
*Why:* un diari de sessions amaga les decisions a qui ve després. *Check:* No script: ho mira `/craft:scaffold check` quan algú el passa. [ADR-0001](docs/adr/0001-project-knowledge-files.md)
