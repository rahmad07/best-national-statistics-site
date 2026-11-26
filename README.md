# Statistik Indonesia — Indonesia dalam Angka

![Bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)
![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/rahmad07/best-national-statistics-site/rank.svg)
![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/rahmad07/best-national-statistics-site/reward.svg)

A single-file static national statistics dashboard for **Indonesia**, built for the
[Best National Statistics Site](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
bounty on make.fun.

## What it shows

- **Hero + 8 headline KPI cards** — population, GDP, GDP per capita, growth, inflation, poverty, unemployment, HDI.
- **Economy section** — SVG bar chart of real GDP growth 2020–2025 with a working toggle to switch to the inflation series, plus a 2025 GDP fact panel in rupiah.
- **Population section** — SVG bar chart of population by island group from the 2020 census, plus density, growth, urban share and fertility mini-stats.
- **Regions section** — six island-group cards with population, national share and GRDP weight.
- **Social section** — poverty trend chart (Mar 2024 → Sep 2025) and an August 2024 labour panel (labour force, unemployment by province extremes, urban/rural poverty).
- **Data tables** — the 10 most populous provinces (searchable, sortable by population or name) and a 12-row key-indicators table with value, period and source for every figure.
- **Sources & methodology footer** — every figure is labelled with its source and year on the page; figures come from BPS Statistics Indonesia and the World Bank (WDI) and are rounded, never invented.

## How to run it

No build step, no network requests, no external fonts or libraries — just static files.

```sh
# serve the site (any static server works)
node serve.ts
# then open http://localhost:8080
```

Or open `app/index.html` directly in a browser.

## Layout

- `app/index.html` — the whole site: inline CSS + JS, system fonts only, zero network requests.
- `screenshots/` — 4 screenshots of the running site (desktop hero, economy charts, data tables, phone hero).
- `main.ts` + `vendor/makefun-frontend.ts` — the make.fun hand-in program from the competition kit.
- `shots.json` — which views the screenshots were taken of.
- `owner.json` / `.makefun/owner.json` — payout wallet for the entry.

## Data vintage

Figures cover 2020–2025; each value on the page carries its source and year.
National figures use the latest BPS releases available at build time (26 Nov 2026);
island-group shares use the 2020 Population Census, the latest census published by BPS.
