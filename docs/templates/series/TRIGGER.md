# "<Series title>" — production trigger

BATCH=2+1

Hand this file to your coding agent to start a run. It is idempotent: every call does the same
steps from the published state. Rules live in `SOZLESME.md`, the current state in `HANDOFF.md`.

1. **Read:** [shared standard](../seri-ortak/STANDART.md) → `docs/seri-<key>/SOZLESME.md` →
   `HANDOFF.md` → `YOL-HARITASI.md` (your plan and decisions, once you keep one; there is no
   template for it).
2. **Reconcile:** compare `content/series-<key>/catalog.json`, the frontmatter and `roadmap.json`
   with the handoff's cursor. On any mismatch the published files win; resume from there. An article
   that is in the catalog, and its approved summary, are not written again.
3. **Check the workspace:** `git status`, parallel sessions, ports in use.
4. **Produce N articles and N teaching summaries** (N from the `BATCH=N+1` line above unless the
   request says otherwise): for the next `planlandi` entries in `roadmap.json`, verify sources,
   write, draw figures, then write the summary from the finished text
   (`content/series-<key>/ozetler/<slug>.md`). Run
   `node tools/series/check-series-content.cjs --series=<key>`,
   `node tools/series/check-series-svg.cjs content/series-<key>/assets`,
   `node tools/series/sync-series-hashes.cjs --series=<key> --write`,
   `node tools/series/ozet-onayla.cjs --series=<key> <slug> --write` once you have read the summary
   against the text, `node tools/series/entegre-batch.cjs --series=<key> --write`,
   `node tools/series/check-series-ozet.cjs --series=<key>` and `pnpm check`, then look at the
   rendered pages in both views.
5. **+1, state only:** update `HANDOFF.md`, the plan and `roadmap.json`; write no further article
   and no further summary. Then stop.

Committing, pushing, deploying and writing to live systems are not part of this trigger.
