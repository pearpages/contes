# 0003. La veu es deixa preparada per a una fase 2

- **Date:** 2026-12-27
- **Status:** Proposed

## Context

Els contes s'han de poder mirar, explicar i escoltar. Crear la veu gasta saldo de Gemini, i els textos encara canvien.

## Decision

La primera versió només té «Mirar» i «Explicar». «Escoltar» està programat, però no surt fins que totes les pàgines d'un conte tenen àudio, creat amb `npm run veu` o gravat a mà. No es genera cap veu sense l'acord de l'usuari.

## Consequences

+ No es paga veu per a textos que després canvien.
+ Afegir-la no demana tocar la web: només els fitxers d'àudio.
− Hi ha codi que encara no fa servir ningú, i s'ha de mantenir.
