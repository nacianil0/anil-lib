---
article_id: article_00000000-0000-4000-8000-000000000000
slug: first-article
source_hash: sha256:0000000000000000000000000000000000000000000000000000000000000000
approved_at: 2026-12-23
explains: []
relies_on: []
---
The teaching summary of `first-article`, written from the finished text and not cut out of it. The
first sentence makes the idea clear. The rest leads the reader to it, shows what it explains in one
concrete case and says when it no longer holds. A reader who sees only this page should be able to
explain the idea in their own words, use it in a similar situation and name the condition that breaks
it.

Plain prose: no headings, figures or raw HTML. Say in words what a figure teaches if the logic is lost
without it. `explains` lists the terms this summary explains, `relies_on` the ones it uses because an
earlier summary of the series explained them. Leave `source_hash` as it is: once you have read the
summary against the text, `node tools/series/ozet-onayla.cjs --series=<key> first-article --write`
records the hash of the text you approved. What makes a summary good is written once, in the
shared standard (`docs/seri-ortak/STANDART.md`).
