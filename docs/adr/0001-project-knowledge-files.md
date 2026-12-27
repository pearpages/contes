# 0001. El coneixement viu en fitxers propis; la feina, a GitHub Issues

- **Date:** 2026-12-27
- **Status:** Accepted

## Context

Qui treballa aquí, persona o agent, ha de trobar com es treballa, les regles, com està fet, per què, què queda obert i quins riscos hi ha. Si no té un lloc, tot acaba barrejat al fitxer d'instruccions de l'agent.

## Decision

- `AGENTS.md` diu com es treballa i on és cada cosa. `CLAUDE.md` només importa `AGENTS.md` i `principles.md`.
- `principles.md`: regles. `architecture.md`: com està fet. `decisions.md` i `docs/adr/`: per què. `security.md`: riscos, claus i dependències. `README.md`: per a qui el fa servir.
- La feina oberta és una issue de GitHub amb etiquetes `type:*`, `priority:*` i `area:*`, també al tauler [Backlog](https://github.com/users/pearpages/projects/3). Quan s'acaba, es tanca (`Fixes #N`). No hi ha `tasks.md`.

## Consequences

+ Cada cosa té un sol lloc, i es troba des d'`AGENTS.md`.
+ Les regles sempre estan carregades, sense duplicar-les.
− Són cinc fitxers per mantenir al dia.
