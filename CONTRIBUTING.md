# Contributing

Thanks for looking. Two kinds of change land here — code and content — and they have different
gates. Contributions are accepted under the repository's licenses: code under
[MIT](LICENSE), article and figure content under [CC BY 4.0](LICENSE-CONTENT.md). Opening an issue
before larger work is the safest start.

## Setup

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

No environment variables are needed for most work; see `.env.example` for the rest.

## Code changes

- `pnpm check` (typecheck, lint, unit tests, production build) must pass. Run `pnpm test:e2e`
  when you touch routing, the reader, sign-in or anything the browser tests cover (once per
  machine: `pnpm exec playwright install chromium`).
- Access control lives in `src/lib/auth/access.ts` and is enforced on the server in the
  middleware, the pages and the API routes. A change to who can read what needs tests at those
  layers, not only in the UI.
- Database changes are new SQL files in `drizzle/`, additive where possible, applied by
  `scripts/migrate.mjs`. Never edit a migration that has shipped.
- Match the surrounding code: its comment density, naming and idioms. `pnpm format` runs Prettier.

## Content changes

How an article and its teaching summary (öğretici özet) are written is in the
[shared standard](docs/seri-ortak/STANDART.md) (Turkish); each series contract
(`docs/seri*/SOZLESME.md`) adds what is specific to that series. For any change to an article:

```bash
node tools/series/sync-series-hashes.cjs --series=<ai|boun|guvenlik|darbogaz> --write
node tools/series/check-series-content.cjs --series=<ai|boun|guvenlik|darbogaz>
node tools/series/check-series-svg.cjs content/<series-dir>/assets
```

A changed article makes its teaching summary out of date. Read the summary again against the new
text, correct it where it no longer matches, then approve it by name:

```bash
node tools/series/ozet-onayla.cjs --series=<ai|boun|guvenlik|darbogaz> <slug> --write
node tools/series/check-series-ozet.cjs --series=<ai|boun|guvenlik|darbogaz>
```

A factual correction needs the source that supports it (link, and page or table where it helps).
A correction that changes what a reader takes away is marked with `revised_at` and
`revision_note` in the frontmatter and catalog (see §12 of the AI series contract). Article ids,
slugs and reading orders never change once published.

## Pull requests

Keep a pull request to one concern, describe how you verified it, and say if any part is
untested. The template asks for exactly that.
