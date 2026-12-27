# 0004. La web es publica a contes.soms.cat amb GitHub Pages

- **Date:** 2026-12-27
- **Status:** Accepted

## Context

La web és estàtica i s'ha de poder obrir des del mòbil i la tauleta. El codi ja és a GitHub, i altres webs de soms.cat es publiquen amb GitHub Pages.

## Decision

Cada canvi a `main` passa les proves i, si van bé, es publica sol a <https://contes.soms.cat>. El domini és un registre `CNAME` a Dinahosting que apunta a `pearpages.github.io`.

## Consequences

+ És gratuït, i funciona igual que les webs germanes.
+ Una prova que falla atura la publicació.
− Tot el que arriba a `main` es veu a internet al cap d'uns minuts.
