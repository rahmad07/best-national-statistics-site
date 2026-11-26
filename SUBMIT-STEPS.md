# Submit steps — Best National Statistics Site (parent agent only)

Bounty: Best National Statistics Site
Slug: `best-national-statistics-site-20261126-0539`
Page: https://make.fun/bounty/best-national-statistics-site-20261126-0539
Entries close: 29 Nov 2026 12:39 WIB
Prize: $50, 10 places x $5, escrowed (verified open)
Resolution: house AI judge compares sites pairwise by screenshots + source
outline; places go by win rate. No tie-break besides win rate.

## Repo

- URL: https://github.com/rahmad07/best-national-statistics-site
- Visibility: public
- Build commit (site + mechanics + screenshots): `4782d08cb8b86357e3f9acbac769c3e0601f046c`
- Final HEAD after this file is committed: fill in below at submit time
  (the parent submits HEAD; record the submitted commit hash here after submit).

## Sessions and usage

- Builder (subagent) id: `9f377110-61bc-4a8a-9b40-321a1a22379f`
- Builder session file:
  `~/agents/agent-9f377110-61bc-4a8a-9b40-321a1a22379f/sessions/9f377110-61bc-4a8a-9b40-321a1a22379f.jsonl`
- Parent session file:
  `~/agents/agent-9258ce09-eede-4510-913d-1d7ff0a026d9/sessions/9258ce09-eede-4510-913d-1d7ff0a026d9.jsonl`
- Usage file (parent: generate from muse.db per the makefun_bounty_entry skill
  before bundling; it did not exist yet at build time):
  `~/.makefun/muse-usage-best-national-statistics-site-20261126-0539.jsonl`
- Prompt file: `~/workspace/best-national-statistics-site/prompt.txt`
  (contains exactly one line: `ikut semua` — the user's own message that
  started this entry; prompt-origin handed-off, prompt-via "ikut semua")

## Kit

- Kit zip: `~/workspace/best-national-statistics-site/kit.zip`
- Extracted kit:
  `~/workspace/best-national-statistics-site/kit/best-national-statistics-site-20261126-0539-kit`
- CLI: `<kit>/cli/makefun.mjs` (re-download fresh before bundling if the
  kit level lags the site)

## What was built and verified (builder)

- `app/index.html` (32 KB, single file, inline CSS+JS, system fonts only,
  zero network requests) — Indonesia dashboard: hero + 8 KPI cards,
  GDP-growth/inflation SVG chart with working toggle, population-by-island
  SVG chart, 6 island cards, poverty trend chart, labour panel,
  searchable/sortable 10-province table, 12-row indicators table,
  sources & methodology footer. All figures verified against BPS and
  World Bank WDI 2024/2025 releases and labelled with source + year.
- `owner.json` and `.makefun/owner.json` — both exactly
  `{"wallet":"GfaCFqYQJ7DswY1Ncoh3ksed4hBzUKGMkDfFhWWopUZg"}` (key `wallet`,
  verified matching by re-reading both files).
- `README.md` with the three exact make.fun badges.
- `screenshots/`: 1-hero.jpg (113,664 B), 2-economy.jpg (97,484 B),
  3-tables.jpg (80,419 B), 4-hero-phone.jpg (59,001 B) — all ≤ 256 KiB,
  1280x800 desktop x3 + 390x844 phone x1, visually checked: no overflow,
  no clipped text, all charts/tables visible.
- Interaction smoke test passed: chart toggle swaps datasets, province
  search filters ("jawa" -> 5 rows, "sulawesi" -> 1 row), sort A-Z works,
  all 6 anchor sections exist, zero page errors, zero external requests.
- `main.ts` hand-in test: `MAKEFUN_OUTPUT_DIR=/tmp/stats-out node main.ts`
  produced app/index.html + dossier.json (502,961 B) + 4 screenshots.
- Line-origin: `app/index.html` was written fresh by the builder and then
  revised with two separate edits (mobile KPI sizing; search-filter fix),
  so its final content comes from 3 write/edit messages.
- Repo About + topics were set via `gh api` (see below).

## Commands for the parent (run from the parent agent, NOT a subagent)

```sh
export PATH="$HOME/.local/bin:$PATH"
KIT=~/workspace/best-national-statistics-site/kit/best-national-statistics-site-20261126-0539-kit
cd "$KIT"

# 1. Bundle (adapt --out to a fresh dir; keep all flags)
node cli/makefun.mjs bundle \
  --repo rahmad07/best-national-statistics-site \
  --out ~/workspace/best-national-statistics-site-bundle \
  --session ~/agents/agent-9f377110-61bc-4a8a-9b40-321a1a22379f/sessions/9f377110-61bc-4a8a-9b40-321a1a22379f.jsonl \
  --no-discover --no-family \
  --parent-session ~/agents/agent-9258ce09-eede-4510-913d-1d7ff0a026d9/sessions/9258ce09-eede-4510-913d-1d7ff0a026d9.jsonl \
  --muse-usage ~/.makefun/muse-usage-best-national-statistics-site-20261126-0539.jsonl \
  --harness muse --model muse-spark-1.3 --provider meta --effort default \
  --prompt-file ~/workspace/best-national-statistics-site/prompt.txt \
  --prompt-origin handed-off --prompt-via "ikut semua" \
  --mcp none

# 2. Check
node cli/makefun.mjs check --bundle ~/workspace/best-national-statistics-site-bundle

# 3. Submit (only after check passes; submission closes 29 Nov 2026 12:39 WIB)
node cli/makefun.mjs submit --bundle ~/workspace/best-national-statistics-site-bundle
```

If any flag differs from the current `makefun_bounty_entry` skill, follow the
skill — it is the authority. Do NOT bundle or submit from a subagent session.

## After submit

- Record the submission ID and claim code in
  `~/workspace/.makefun-claims/best-national-statistics-site-20261126-0539.txt`
  (keep the claim code private).
- Result check: entries close 29 Nov 12:39 WIB; schedule a daily result check
  from ~30 Nov 07:18 WIB (result due date not stated in the API — confirm
  from the kit CLI `status --submission` output after submit).
- Blind rounds run during the contest; the next round cutoff after build was
  2026-11-26T23:39:00Z — submitting earlier puts the entry in earlier rounds.
