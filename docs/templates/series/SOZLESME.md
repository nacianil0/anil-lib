# "<Series title>" — series contract

How the full text and its teaching summary (öğretici özet) are written is defined once, for every
series, in the [shared standard](../seri-ortak/STANDART.md). This file adds only what is specific
to this series; do not copy the standard here.

The binding rules for every article and every run of this series. Change them only on purpose,
with a dated note at the end. The full contracts of the existing series
(`docs/seri/SOZLESME.md`, `docs/seri-guvenlik/SOZLESME.md`) show what each section can hold.

## 1. Identity
Title, key, routes, content paths, audience, planned length.

## 2. Editorial rules
Voice, terms, how earlier articles are referred to, tools that belong to this series (a decision
card, a worked problem) and when they earn their place. Length and section order follow the subject.
The checker (`tools/series/check-series-content.cjs`) looks at integrity: an H2 opening, figures that
the prose names, `## Kaynakça` at the end.

## 3. Sources and claims
Which sources count, how they are cited (author, year, title, venue, link, access date),
how numbers are reported (with the model and condition they were measured under).

## 4. Figures
When a figure earns its place, `assets/<slug>/*.svg`, alt text that states the figure's claim.

## 5. Runs
Batch size (`BATCH=N+1`: N articles, each with its teaching summary, then one state update), gates to
pass, what the agent may and may not do (no commit, push or deploy), how corrections are marked.

## Change notes
- <date>: created.
