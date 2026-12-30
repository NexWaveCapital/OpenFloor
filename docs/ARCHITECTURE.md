# Step 2: Architecture

How the academy is organised, for readers and for contributors. Decisions here are reflected in the code;
where the two differ, the code wins and this file should be fixed.

## 1. Sitemap

```
/                                  Home
├── /stocks/                       Stock Trading Academy (Beginner · Intermediate · Advanced)
│   └── /stocks/<topic>/           Lessons
├── /options/                      Options Trading Academy (Beginner · Intermediate · Strategies · Advanced)
│   └── /options/<topic>/
├── /futures/                      Futures Trading Academy (Beginner · Instruments · Intermediate · Advanced)
│   └── /futures/<topic>/
├── /foundations/                  Market Foundations
├── /technical-analysis/           Technical Analysis
├── /strategies/                   Trading Strategies
├── /risk-management/              Risk Management
├── /psychology/                   Trading Psychology
│   └── /<section>/<topic>/        Lessons in each of the five core-skill sections
├── /tools/                        Trading Tools
│   ├── /tools/position-size-calculator/
│   ├── /tools/option-payoff-calculator/  (and three more option tools)
│   ├── /tools/futures-contract-calculator/
│   ├── /tools/drawdown-simulator/
│   ├── /tools/trading-journal-template/   Also /downloads/openfloor-trading-journal.csv
│   ├── /tools/pre-trade-checklist/
│   └── /tools/backtesting-practice-data/  Also /downloads/practice-data/ (CSV files, a Python script and a ZIP)
├── /learn/                        Learning Center (paths by level, progress on this device)
├── /media/                        Videos & Podcasts (filter by subject, level and type; ?subject=&level=&type=)
│   └── /media/<item>/             One video or episode: player, our notes, chapters, credit, matching lessons
├── /glossary/                     Glossary (filter, categories, A–Z)
├── /search/                       Full search page (?q=)
├── /about/                        About
├── /disclaimer/  /privacy/  /licensing/
└── /404.html
```

All 14 primary destinations from the project instructions exist. A lesson URL is always
`/<section>/<topic-slug>/`, where the slug comes from the topic title in `src/data/curriculum.ts`, so links
to a topic can be written before the lesson exists and start working the day it is published.

## 2. Navigation

**Desktop (≥ 1080 px):** a sticky header with six mega menus, a search button (`/` or Ctrl/Cmd+K) and the
theme toggle.

| Menu | Contents |
| --- | --- |
| Stocks | Overview card, levels (Beginner, Intermediate, Advanced), start-here lessons and tool |
| Options | Overview, levels plus Strategies, start-here lesson and payoff calculator |
| Futures | Overview, levels plus Instruments, start-here lesson, contract math, calculator |
| Core skills | Market Foundations, Technical Analysis, Trading Strategies, Risk Management, Trading Psychology |
| Tools | All calculators |
| Resources | Learning Center, Videos & Podcasts, Glossary, About |

Menus open on click (not hover), close on Escape, outside click or focus leaving, and expose
`aria-expanded`. Home is the logo.

**Mobile (< 1080 px):** logo, search and theme buttons, and a menu button that opens a full-height drawer.
The drawer repeats the same groups as expandable `<details>` sections, so every major category is two taps
away: open the menu, tap the category.

**Inside pages:** breadcrumbs on every page below Home (with BreadcrumbList structured data), a "Jump to"
bar on hubs, previous/next and related lessons at the end of each lesson, and a footer with four link
columns plus the education notice and licensing line.

## 3. Homepage layout

In order, mapping to section 3.1 of the instructions:

1. **Hero:** "Learn trading. Completely free.", primary call to action (start as a beginner), secondary
   (browse the curriculum), a search field, four promises (no sign-up, no paywalls, no signals, no
   affiliate links) and an original annotated chart drawn from simulated prices.
2. **Where are you starting?** Beginner, Intermediate and Advanced entry points.
3. **Three markets, one method:** Stocks, Options, Futures cards with live topic and lesson counts.
4. **Featured learning paths.**
5. **Start-here lessons** (the popular-lessons slot until there is real traffic data; see the page counts in section 7).
6. **Interactive tools.**
7. **Videos and podcasts:** three featured items, a link to the library and a link to audio only.
8. **Recently added:** newest lessons by publish or update date.
9. **Search everything.**
10. **Core skills** links and the **education-only disclaimer**.
11. **Footer** with licensing and sources.

## 4. Design system

Tokens live in `src/styles/tokens.css`; components use tokens, never raw values.

- **Colour:** the Navy and Sky theme, chosen by the owner on 2026-12-21: navy brand (`--brand`,
  `--brand-band`) with sky blue (`--accent`) as the one call-to-action accent. Each market has an identity
  colour (stocks blue, options teal, futures copper) used for icons, borders and chart series. Green and
  red (`--gain`, `--loss`) are reserved for profit and loss and never used for decoration. Every pair is
  defined for light and dark with `light-dark()`; `tests/contrast.test.ts` reads them from `tokens.css` and
  fails the build if any text pair drops below WCAG AA (4.5:1) or a focus ring or chart mark below 3:1.
  The logo tile and bar follow `--logo-tile` and `--logo-bar`.
- **Look:** flat colour fields, plain icons (no tinted icon tiles), no gradient glows, no hover lift on
  cards, corner radii of 4 to 12 px.
- **Themes:** follows the operating system by default; the toggle stores an explicit choice in
  `localStorage` and an inline script applies it before first paint, so there is no flash.
- **Type:** Source Serif 4 for display headings, Inter for everything else, both self-hosted variable
  fonts. Body text is 17 px with 1.65 line height; the smallest size anywhere is 13 px. Numbers use
  tabular figures.
- **Spacing and shape:** 4 px spacing scale, radii 6/10/16/22 px, three shadow depths.
- **Components:** buttons (primary, accent, ghost, small), cards with whole-card links, level badges,
  callouts (note, tip, warning, example), tables with horizontal scroll on small screens, form fields,
  result tiles, icons (original SVG set in `src/components/ui/icons.ts`).
- **Charts:** original SVG only. Payoff diagrams are generated from the same maths the calculator uses
  (`src/lib/options.ts`), so a lesson diagram and the tool can never disagree. Model values (Black-Scholes
  prices, Greeks, curves before expiration, expected move) come from `src/lib/pricing.ts`, and line charts
  from `src/lib/linechart.ts`; `src/lib/horizon.ts`, `src/lib/decay.ts` and `src/lib/movechart.ts` are
  shared by lesson diagrams and tools. Each chart is drawn twice, a full version and a compact one for
  phones, so labels stay readable at 390 px.
- **Motion:** short transitions only, all disabled under `prefers-reduced-motion`.

## 5. Folder structure

```
.
├── astro.config.mjs        Site URL, integrations, DEPLOY_ENV schema
├── public/                 Copied as-is: icons, link preview picture, _headers (security and cache headers)
├── functions/explainers/   The one Cloudflare Pages function: sends parts of our videos, which iPhones need
├── scripts/check-links.mjs Fails the build check if any internal link, #anchor or link preview is broken
├── scripts/share-image/    Source of the link preview picture and phone icon, and the script that draws them
├── scripts/explainers/     Draws our own explainer videos in public/explainers/ (scripts, scenes, renderer)
├── tests/                  Vitest unit tests for calculator maths
├── docs/                   ASSESSMENT.md, ARCHITECTURE.md
└── src/
    ├── config/site.ts      Brand name, operator, content license (one place to rename the site)
    ├── content.config.ts   Lesson schema (validated at build)
    ├── content/lessons/<section>/<topic-slug>.mdx
    ├── data/
    │   ├── sections.ts     The 13 sections: titles, summaries, icons, colours
    │   ├── curriculum.ts   Every track and topic from the project instructions (259 topics)
    │   ├── paths.ts        Learning paths (ordered topic lists per level)
    │   ├── glossary.ts     Glossary terms
    │   ├── media/          Video and podcast library: publishers, items, shows to follow, checking rules
    │   ├── tools.ts        Tool registry
    │   ├── futures-contracts.ts  Contract specs with the date they were checked
    │   ├── chart-scenarios.ts    Seeded, simulated price series used by every price chart
    │   ├── example-company.ts    "Riverbend Tools", the fictional company in the fundamentals lessons
    │   ├── orderflow.ts    Simulated order books, a trade tape and footprint bars
    │   ├── *-futures.ts    Scenarios, rules, books and charts for the advanced futures lessons, spread into the files above
    │   ├── futures-testing.ts  Seeded examples for the quantitative, spread and backtesting lessons
    │   ├── stocks-advanced.ts    Seeded markets and worked cases for the advanced stock lessons
    │   ├── options-advanced.ts   Option positions, books and tests for the advanced options lessons
    │   ├── data-charts-advanced.ts  Charts for both, spread into data-charts.ts
    │   ├── forward-curves.ts     Hypothetical futures curves (contango and backwardation)
    │   ├── strategy-rules.ts     Example trading rules, run on the simulated charts
    │   ├── testing-examples.ts   Backtest, overfitting and account examples quoted in lessons
    │   ├── data-charts.ts  Named line charts built from those examples
    │   ├── practice-data.ts, practice-exercises.ts, practice-bundle.ts, practice-starter.py  Downloadable practice data
    │   ├── quizzes/        Self-check questions, one file per section
    │   ├── checklist.ts    The pre-trade checklist
    │   └── navigation.ts   Header menus and footer columns
    ├── lib/                Pure logic: content queries, option pricing, chart maths, indicators,
    │                       fundamentals, order flow, futures fair value, position sizing, risk, portfolios,
    │                       backtests
    ├── scripts/            Browser code: search, lesson progress, quizzes, click-to-load media players
    ├── styles/             tokens, global, prose, charts
    ├── components/
    │   ├── layout/         Header, Footer, Breadcrumbs, SearchDialog, ThemeToggle, Logo
    │   ├── learning/       Hero, track lists, lesson/tool/path cards, level jump bar
    │   ├── diagrams/       PayoffChart, StrategySummary, HorizonChart, DecayChart, CandleChart,
    │   │                   TpoChart, CandleAnatomy, FinancialStatement, DomLadder, TimeAndSales,
    │   │                   FootprintChart, ForwardCurve, DataChart, RuleTrades, HeroChart
    │   ├── media/          MediaPlayer (loads nothing until play is pressed), MediaCard
    │   └── ui/             Icon, LevelBadge, Callout, Example
    ├── layouts/            BaseLayout, DocLayout (lessons and text pages), ToolLayout
    └── pages/              Routes (file-based); [section]/[lesson].astro renders every lesson
```

## 6. Content architecture (no database)

There is no database and none is needed for Phase 1–3. Content is files in Git:

- **Curriculum** (`src/data/curriculum.ts`): the syllabus as data. Each topic has a title and a slug.
  Hubs render every topic; a topic with a published lesson becomes a link, the rest show
  "In development". This is how the site shows the whole plan without placeholder links.
- **Lessons** (`src/content/lessons/`): one MDX file per topic. Front matter is validated by
  `src/content.config.ts`; the build also fails if a file's folder or name does not match a curriculum
  topic, or if a lesson's `related`, `keyTerms` or `tools` point to something that does not exist.
- **Glossary, paths, tools, contracts:** typed data files, referenced by id.
- **Quizzes** (`src/data/quizzes/<section>.ts`): three or more questions per lesson, keyed by slug. Write
  the right answer in `a`, two or three wrong ones in `x` and the explanation in `why`;
  `src/lib/quiz.ts` mixes the order the same way on every build. `tests/quizzes.test.ts` fails if a
  published lesson has no quiz.
- **Reader state:** only in the reader's browser (`localStorage` keys `theme`, `ofa:completed`,
  `ofa:quiz`, `ofa:tool:*`). Nothing is sent anywhere. The Learning Center can save completed lessons and
  quiz scores to a JSON file and load it on another device; loading combines both sets and keeps the best
  score (`src/scripts/progress.ts`).

### Adding a lesson

1. Pick the topic in `src/data/curriculum.ts` and note its slug (the title in lower-case with hyphens).
2. Create `src/content/lessons/<section>/<slug>.mdx` with the front matter fields in `content.config.ts`
   (copy an existing lesson). Cite every source you relied on in `sources`.
3. Write original text. Use `<Callout>`, `<Example>` and, for options, `<PayoffChart>`.
4. Add its quiz to `src/data/quizzes/<section>.ts`.
5. Run `npm run qa`. The topic now links from its hub, paths, search and "Recently added".

Every options strategy lesson must cover the 12 points in section 3.4 of the instructions; the Options hub
states that standard publicly. `npm run new-lesson -- options "<strategy>"` scaffolds the 12 headings from
`src/data/strategy-template.ts`, and `tests/lessons.test.ts` fails the build if a strategy lesson is missing
one, has them out of order, or lacks a `<StrategySummary>` (which computes maximum profit, maximum loss,
breakevens and the position's Greeks from the legs, and links to the payoff calculator except for calendar
and diagonal spreads, whose legs expire on different dates).

### Charts and simulated market data

No lesson uses real market data, which would need a licence and would go stale. Every chart is drawn at
build time as static SVG or HTML from simulated, seeded data, and every number quoted in a lesson is
computed from the same data, so text and chart cannot disagree.

- **Price charts:** `<CandleChart scenario="…">` draws a named series from `src/data/chart-scenarios.ts`
  (generated by `src/lib/marketdata.ts`, with fixed seeds and optional per-bar overrides). Indicators
  (moving averages, VWAP and anchored VWAP, Bollinger Bands, RSI, MACD, ATR, volume profile, delta and
  cumulative delta) come from `src/lib/indicators.ts`. `<TpoChart>` draws a market profile from the same
  series. Charts label themselves "Simulated prices; not a real market."
- **Order flow:** `<DomLadder>`, `<TimeAndSales>` and `<FootprintChart>` read `src/data/orderflow.ts`; the
  maths (walking the book, volume at price, delta, diagonal imbalances) is in `src/lib/orderflow.ts`.
- **Fundamentals:** `<FinancialStatement>` renders the fictional company in `src/data/example-company.ts`;
  ratios and valuation come from `src/lib/fundamentals.ts`, and tests check that its statements tie.
- **Futures pricing:** `src/lib/futures.ts` (cost-of-carry fair value, basis, curve shape, roll return)
  and `<ForwardCurve>` with `src/data/forward-curves.ts`.
- **Trading rules:** `src/data/strategy-rules.ts` holds the example rules (trend, pullback, breakout, mean
  reversion, range, opening range, VWAP). `src/lib/backtest.ts` runs them on a chart scenario: signals fill
  at the next bar's open, a gap through a stop fills at the open, and the stop comes first when a bar
  touches both stop and target. `<RuleTrades rule="…" scenario="…">` prints every trade in R.
- **Account risk:** `src/lib/risk.ts` (expectancy, drawdown, losing streaks, risk of ruin, correlation,
  seeded account simulations) feeds the Risk Management lessons and the drawdown simulator
  (`src/lib/simulator.ts`). `<DataChart name="…">` draws named results from `src/data/data-charts.ts`.
- **Tests:** `tests/strategy-rules.test.ts` and `tests/testing-examples.test.ts` pin the strategy and risk
  figures the lessons quote; `tests/chart-scenarios.test.ts` rejects any invalid bar; `tests/indicators.test.ts`,
  `tests/orderflow.test.ts`, `tests/futures-instruments.test.ts`, `tests/futures-advanced.test.ts`,
  `tests/stocks-advanced.test.ts`, `tests/options-advanced.test.ts` and `tests/fundamentals.test.ts` pin the
  figures the lessons quote.
- **Portfolios:** `src/lib/portfolio.ts` (portfolio volatility, risk shares, beta, hedge size and the four
  limits on a stock position) feeds the advanced stock lessons.

To add a chart, add a scenario (or reuse one), compute the figures you plan to quote with the library
functions, and only then write the text.

### Practice data for the backtesting lessons

`/tools/backtesting-practice-data/` offers the lessons' simulated markets as CSV files, with ten exercises.

- `src/data/practice-data.ts` defines the files. They come from the functions behind the lesson figures, with an
  open, high, low and volume added around the closes (`src/lib/practice-data.ts`). Prices have four decimals,
  because two would change some of the published results. Dates start in 2101 so that they cannot be mistaken for real ones.
- `src/data/practice-exercises.ts` solves every exercise **from the CSV text**, as a reader would, and also works out
  the results of common mistakes (no costs, look-ahead, survivors only). The page recognises them by value, so two
  results of one exercise may never lie within each other's tolerance. The tests check that.
- `src/data/practice-bundle.ts` adds the README, the Python starter and the ZIP. Everything is built with the site;
  no generated file is kept in Git.
- `tests/practice-data.test.ts` compares the answers with the figures printed in the lessons. If a lesson's market
  changes, the files, the answers and the test change together.

To add an exercise, add it to `EXERCISES` and link to `#<id>` from its lesson, which the tests require.

### When a database might be needed

Only if a future feature needs shared server state, for example optional cross-device progress sync or
community Q&A. Both would be optional and would never gate lessons. A free option at that point would be
Cloudflare D1 (SQLite), which keeps everything on one provider.

### Adding a video or episode

1. Find it on the publisher's own site. The publisher must be in `src/data/media/publishers.ts`; add one only
   after reading its terms of use, and state any interest it has in people trading.
2. If the official page embeds a YouTube video, copy its ID. YouTube's terms allow its player on other sites. For
   any other player use `{ type: 'page' }`, and the item opens on the publisher's page. Never download, re-upload or cut a recording.
3. Read the transcript, or the written lesson printed beside it, and write our own summary and listening
   points. Set `checked` to what you read. Put anything old, simplified or one-sided in `note`.
4. List the lessons it supports; the first decides its subject, and each of them then shows it under "Watch or
   listen".
5. Run `npm run qa`. `tests/media.test.ts` checks the entry, and `npm run check:sources` asks YouTube whether
   the video still exists and may be embedded.

### Changing one of our own explainers

The script of each short video is in `src/data/media/explainers.ts` and its picture in
`scripts/explainers/scenes.js`. The page prints the same script as the text version of the video. After a change,
run `node scripts/explainers/render.mjs --stills <folder>` to look at one picture per line, then
`node scripts/explainers/render.mjs <id>` to draw the video. `tests/explainers.test.ts` recalculates the figures
and fails if a video is not as long as its script. The videos are silent on purpose: every line is on the screen,
so they work with the sound off, for people who cannot hear, and without a paid voice service.

Cloudflare Pages does not answer requests for part of a static file, and iPhones do not play a video without
them. `functions/explainers/[file].js` adds that for `/explainers/*`. It is the only code that runs on a server.

### How players load

No player loads before the reader presses play (`src/scripts/media-player.ts`). A new player host has to be
added to `frame-src` in `public/_headers`, to `embedUrl` in `src/data/media/index.ts` and to the privacy page.

## 7. Environments and deployment

Decided 2026-12-21: the academy launches at `openfloor.nexwavecapital.net`. The domain's DNS stays at
Hostinger; the site is hosted on Cloudflare Pages, in two projects that both build from this repository
through Cloudflare's Git integration. This follows the setup of the owner's other sites
(`www.nexwavesolutions.net`, `tools.nexwavesolutions.net`): Pages builds, custom subdomains by CNAME records
at Hostinger.

| | Development | Production |
| --- | --- | --- |
| Branch | `develop` | `main` |
| Pages project | `openfloor-dev` (production branch `develop`) | `openfloor` (production branch `main`) |
| Address | `https://dev.openfloor.nexwavecapital.net` | `https://openfloor.nexwavecapital.net` |
| Pages address | `https://openfloor-dev.pages.dev` | `https://openfloor-54v.pages.dev` |
| `SITE_URL` | `https://dev.openfloor.nexwavecapital.net` | `https://openfloor.nexwavecapital.net` |
| `DEPLOY_ENV` | `development` (noindex, robots blocks all, preview banner) | `production` |
| `ANALYTICS_TOKEN` | token of the Development site in Cloudflare Web Analytics | token of the Production site |
| Gets changes | Every push to `develop` | Only after the product owner approves the launch |
| Hostinger record | CNAME `dev.openfloor` → `openfloor-dev.pages.dev` | CNAME `openfloor` → `openfloor-54v.pages.dev` (at launch) |

**Why two projects:** with DNS outside Cloudflare, a Pages custom domain always serves the project's
production branch. A branded Development address therefore needs its own project whose production branch
is `develop`. Workers custom domains need the zone on Cloudflare, so Workers are not used.

**Project settings (set 2026-12-21 through the Cloudflare API):**

- Both: build command `npm run build`, output `dist`, Node from `.nvmrc`, preview deployments off.
- `openfloor-dev`: automatic deployments on for `develop`; variables `SITE_URL` and `DEPLOY_ENV` as above.
- `openfloor`: automatic production deployments **off** until launch; Production variables as above.

**Page counts (decided by the product owner 2026-12-29):** Cloudflare Web Analytics, without cookies. The build puts
`ANALYTICS_TOKEN` in a meta tag and `src/scripts/page-counts.ts` loads Cloudflare's script, except for visitors who
send Global Privacy Control or Do Not Track or whose device is on a European time zone. The privacy page promises
exactly this, so change both together. Each environment has its own token, so test visits never mix with real ones.
Results: Cloudflare dashboard, Analytics & Logs, Web Analytics. Do not also press "Enable" under Metrics in the
Pages project: that would add a second script without these exceptions.

**Custom domains:** add the domain in the Pages project first, then the CNAME at Hostinger (the other order
gives a 522 error). If the domain has CAA records, they must allow `letsencrypt.org`, `pki.goog` and
`ssl.com`.

**Launch:** turn on automatic production deployments in `openfloor`, merge the approved `develop` → `main`
pull request, add `openfloor.nexwavecapital.net` under Custom domains, then the Hostinger CNAME.

**Fallback on Hostinger:** run `npm run build` with the Production variables and upload `dist/` to a
subdomain's folder. `_headers` is ignored there; the equivalent headers would go in an `.htaccess` file.

## 8. Quality gates

`npm run qa` runs, in order: `astro check` (types and templates), Vitest, the production build with
Pagefind indexing, the internal link checker and the page size budget (`scripts/check-budget.mjs`). CI (`.github/workflows/ci.yml`) runs the same on every
push to `develop` or `main` and on every pull request.
A second CI job checks the accessibility of every page (`npm run check:a11y`, see `docs/ACCESSIBILITY.md`).
