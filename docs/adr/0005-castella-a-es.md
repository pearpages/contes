# 0005. El castellà viu a `/es/`, i el català és la llengua principal

- **Date:** 2026-12-28
- **Status:** Accepted

## Context

Els contes han de poder llegir-se també en castellà, sense que el català deixi de ser la llengua original i principal. La web no té servidor ni desa res del visitant, i els nens que la fan servir no llegeixen.

S'han valorat dues alternatives. Posar la llengua darrere de `#` és més senzill, però l'enllaç compartit sortiria sempre amb la targeta en català. Posar els contes castellans a la mateixa portada doblaria les finestres.

## Decision

El català és a l'arrel i el castellà a `/es/`, amb el seu títol i la seva targeta per compartir. S'entra sempre en català, sense mirar la llengua del navegador.

Es canvia amb un enllaç escrit, sense banderes, a la portada i a la porta de cada conte. Porta al mateix lloc en l'altra llengua. Dins d'un conte no hi és.

Un conte nou s'escriu primer en català. En castellà només surten els contes traduïts.

P2 s'amplia: els textos en castellà també es revisen amb un corrector, i les paraules dubtoses es busquen al diccionari de la RAE.

## Consequences

+ La llengua es comparteix i es guarda amb l'enllaç, sense desar res.
+ Les dues llengües fan servir els mateixos dibuixos.
+ Qui llegeix en català no descarrega els textos en castellà.
− Cada conte nou necessita dos textos.
− Mentre faltin traduccions, la portada castellana té menys finestres.
