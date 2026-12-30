# Project status

Last updated: 2026-12-29 · Phases 1 to 8 are in Production · Name: OpenFloor Academy (decided 2026-12-20)

## Wording, credits and notices (2026-12-29)

1. **Completed.** Lesson sentences that lean on a publisher's page are now fully in our own words. Trademark owners,
   a patent note and the three kinds of source are on `/licensing/`. The terms say that the site is not a school,
   and every tool links to them. Icon credits are in `third-party-licenses.txt`. YouTube is the only outside player;
   five audio episodes now open on the publisher's page. About says that lessons are drafted with the help of AI and
   checked against their sources.
2. **Files.** 69 lessons, `src/pages/{about/index,terms,licensing,disclaimer,privacy,accessibility}.astro`, `ToolLayout`,
   `Footer`, `MediaPlayer`, `src/data/media/`, `src/data/licenses/`, `public/_headers`, `docs/LESSON_QUALITY.md`.
3. **Functional.** All pages, tools and the media library. Type check, tests, build, link and size checks pass.
4. **Remaining.** Phase 9, translations.
5. **Decisions.** The product owner approved this for Production, with the line about AI, on 2026-12-29.
6. **Next.** Repeat the name search after 2027-02-25.

## Production release 8 (2026-12-29)

Phase 8, approved by the product owner on 2026-12-29, moved from `develop` (22913be) to `main` by pull request 8
(0c7e159): terms of use, an accessibility statement and fixes, cookieless page counts, a page size limit and a check
of every page on each push. After the deployment all 354 pages in the sitemap of
`https://openfloor.nexwavecapital.net` loaded, and search, a tool, a quiz and the new pages worked on the live site.

## Production release 7 (2026-12-29)

The practice data for the backtesting lessons, approved by the product owner on 2026-12-29, moved from `develop`
(251ed8d) to `main` by pull request 7 (f2028f2): nine data files, a Python starter, one ZIP and ten exercises with
an answer checker. After the deployment all 351 pages in the sitemap of `https://openfloor.nexwavecapital.net`
loaded, every download matched the tested build, the answer checker worked, and five lessons linked to the page.
One file returned 404 in the first minutes and then loaded.

## Production release 6 (2026-12-23)

Phase 7, approved by the product owner on 2026-12-23, moved from `develop` (3cd9537) to `main` by pull
request 6 (f22acf2): the video and podcast library with 65 items, six explainer videos of our own, "Watch or
listen" boxes in 138 lessons, and working sources in place of five dead links. After the deployment every page of
`https://openfloor.nexwavecapital.net` loaded. On the live site an explainer played, one YouTube, one Libsyn and
one Simplecast player opened, and the filters and search worked.

## Production release 5 (2026-12-22)

Phase 6b, approved by the product owner on 2026-12-22, moved from `develop` (4faa4a9) to `main` by pull
request 5 (7c0d0ad): 13 advanced stock lessons and 12 advanced options lessons with quizzes, 32 glossary terms
and a stock portfolio path. This completes the written syllabus. After the deployment every page of
`https://openfloor.nexwavecapital.net` loaded, and a quiz and search were tried on the live site.

## Production release 4 (2026-12-22)

Link previews, approved by the product owner on 2026-12-22, moved from `develop` (f9ef155) to `main` by pull
request 4 (eb2f80a). A shared link now shows a picture with the logo, where it used to show a bare link. No
lessons, quizzes or tools changed.

## Production release 3 (2026-12-22)

Phase 6a, approved by the product owner on 2026-12-22, moved from `develop` (cd801ab) to `main` by pull
request 3 (d7f8c3d): 33 futures lessons with quizzes, 47 contracts in the reference table and 31 glossary
terms. After the deployment every page of `https://openfloor.nexwavecapital.net` loaded, and a quiz, the
futures contract calculator and search were tried on the live site.

## Production release 2 (2026-12-22)

Phase 5, approved by the product owner on 2026-12-22, moved from `develop` (9f2be7c) to `main` by pull
request 2 (a2b4109): 44 lessons, quizzes on all 201 lessons, three practice tools and the progress file.
After the deployment every page of `https://openfloor.nexwavecapital.net` loaded, and the quiz, the drawdown
simulator and search were tried on the live site.

## Production release 1 (2026-12-21)

The product owner approved the first Production release on 2026-12-21: the Phase 1 to 4 work (157 lessons
across 157 of 259 syllabus topics, 328 glossary terms, 787 tests) moved from `develop` to `main` by pull
request.

| | Development | Production |
| --- | --- | --- |
| Address | `https://dev.openfloor.nexwavecapital.net` | `https://openfloor.nexwavecapital.net` |
| Cloudflare Pages project | `openfloor-dev` (builds `develop`) | `openfloor` (builds `main`) |
| Pages address | `https://openfloor-dev.pages.dev` | `https://openfloor-54v.pages.dev` |
| Hostinger record | CNAME `dev.openfloor` → `openfloor-dev.pages.dev` | CNAME `openfloor` → `openfloor-54v.pages.dev` |

From here on, every push to `develop` updates Development, and every merge into `main` updates Production.
A trademark search on the name before wider promotion is still advised (Phase 8).

## Milestone report: Phase 8, public launch checks (complete, in Production since 2026-12-29)

### 1. What was completed

- **Legal pages.** New terms of use. The privacy notice now names who is responsible, how to reach them, the host and
  visitors' rights. The disclaimer has the standard U.S. warning for simulated results and links the official options
  risk document. The About page has a contact address and says which other product the publisher makes. The license
  texts of the fonts and software we ship are at `/third-party-licenses.txt`.
- **Accessibility.** Every page was scanned and each kind of page was checked by hand. The scan found nothing; the hand
  checks found nine problems, all fixed (`docs/ACCESSIBILITY.md`). There is a public accessibility statement.
- **Speed.** Four live pages scored 88 to 100 of 100 for performance on a simulated phone (Lighthouse). The
  lowest is the glossary, with 441 terms on one page. A size budget now stops pages from growing unnoticed.
- **Page counts.** Cloudflare Web Analytics, chosen by the product owner: no cookies, totals only. Visitors who ask not to
  be tracked, and devices on European time zones, are left out.

### 2. Files created or modified

- New: `src/pages/terms.astro`, `accessibility.astro`, `third-party-licenses.txt.ts`, `src/scripts/fields.ts`,
  `page-counts.ts`, `src/components/learning/ScrollTable.astro`, `scripts/check-a11y.mjs`, `check-budget.mjs`,
  `docs/ACCESSIBILITY.md`, `tests/page-counts.test.ts`, `tests/site-rules.test.ts`.
- Changed: the privacy, disclaimer, licensing and About pages, header, footer, search, all calculators, the lesson page,
  the strategy tables, CI and the documentation.

### 3. What is functional

- `npm run qa` passes, and `npm run check:a11y` reports nothing on all 355 pages.
- Both checks run on GitHub for every push and pull request.

### 4. What remains

- Phase 9: translations.

### 5. Issues requiring your decision

- An attorney's reading of the legal pages.

### 6. Next task

Phase 9, translations, once the product owner chooses the first language.

## Milestone report: Phase 6c, practice data for the backtesting lessons (complete, in Production since 2026-12-29)

### 1. What was completed

- **Nine free data files** at `/tools/backtesting-practice-data/`, one by one or in one ZIP of about 0.5 MB:
  - three daily markets (with trends, with no pattern, and a longer one for walk-forward tests),
  - 120 sessions of five-minute bars of an index future, and twelve monthly crude oil contracts that overlap,
  - 400 companies with the 33 that failed, and their list,
  - an index with the price of three puts on every day, and a list of 300 trades.
- **They are the lessons' own markets**, so a reader who follows a lesson on the file gets the lesson's result.
  Only the five-minute bars are new. Everything is simulated, and the dates start in 2101 to make that plain.
- **Ten exercises with an answer checker.** It knows the right result and the numbers that common mistakes produce
  (look-ahead, missing costs, survivors only, wrong fills), so it can often say what went wrong.
- **Two ways to start:** five spreadsheet formulas that solve the first exercise, and a short Python script that
  needs no extra packages.
- **Five backtesting lessons** have a new practice section, and five related lessons link to the page.

### 2. Files created or modified

- New: `src/lib/practice-data.ts`, `src/lib/answer-check.ts`, `src/data/practice-data.ts`, `practice-exercises.ts`,
  `practice-bundle.ts`, `practice-starter.py`, `src/pages/tools/backtesting-practice-data.astro`,
  `src/pages/downloads/practice-data/[file].ts`, `tests/practice-data.test.ts`.
- Changed: ten lessons, `src/data/tools.ts`, the tools, privacy and licensing pages, `LICENSE-CONTENT.md` and
  `docs/ARCHITECTURE.md`.

### 3. What is functional

- `npm run qa` passes: 0 type errors, 1,483 tests, 353 pages, all internal links resolve.
- A separate Python program (pandas) read the CSV files and arrived at the same answer in all ten exercises.
- The spreadsheet formulas were calculated in LibreOffice and give the lesson's $15,625.
- Accessibility checks (axe, WCAG 2.2 AA) report no problems on the new page and the changed ones, on desktop in
  light mode and on a phone in dark mode. No page scrolls sideways.

### 4. What remains

- Phase 8: public launch checks (legal review, full accessibility audit, analytics decision).
- Phase 9: translations.

### 5. Issues requiring your decision

- None. The release to Production was approved on 2026-12-29.

### 6. Next task

The Phase 8 launch checks.

## Milestone report: Phase 7, video and podcast library (complete, in Production since 2026-12-23)

### 1. What was completed

- **A library of 65 free items** at `/media/`: 59 videos and 6 audio episodes, with filters for subject, level
  and type.
  - 59 come from eight official publishers: CME Group (20), the Options Industry Council (12), Open Yale
    Courses (9), MIT OpenCourseWare (7), Federal Reserve Education (6), the Bank of England (2), FINRA (2) and
    the Chicago Fed (1).
  - **6 are our own short explainers:** how a market order fills, how a candle forms, a long call at expiration,
    time decay, daily futures settlement, and recovering from losses. They are silent, with every line on the
    screen and the full text on the page, and may be shared under the content license.
- **Each item has its own page** with our summary, what to look for, a warning about anything old, simplified or
  one-sided, credit, any interest the publisher has in people trading, and the lessons it goes with.
- **138 lessons have a "Watch or listen" box**, and the home page features three items.
- **Nothing is copied.** Videos and audio from others play in the publisher's own player, or open on the
  publisher's page. No request goes to another company before the reader presses play.
- Privacy, licensing and about pages explain this.

### 2. Files created or modified

- `src/data/media/**`, `src/components/media/**`, `src/scripts/media-player.ts`, `src/pages/media/[item].astro`,
  `scripts/explainers/**`, `public/explainers/**`, `functions/explainers/[file].js` (lets iPhones play our videos),
  `tests/media.test.ts`, `tests/explainers.test.ts`, `tests/video-ranges.test.ts` (new).
- Eight lessons: five source links that had stopped working now point to working pages.
- `src/pages/`: Videos & Podcasts, home, lesson page, privacy, licensing, about. `public/_headers` (only three
  outside player addresses are allowed). `scripts/check-sources.mjs` (now checks the library too).

### 3. What is functional

- `npm run qa` passes: 0 type errors, 1,435 tests, 352 pages, all internal links resolve.
- All 33 YouTube videos reported "OK" and "playable in embed" on 2026-12-23. One more was private and was left
  out. The five podcast episodes that play here are published and free. The other 21 items open on the
  publisher's page.
- Accessibility checks (axe, WCAG 2.2 AA) report no problems on 12 pages, on desktop in light mode and on a phone
  in dark mode. No page scrolls sideways.
- What was read before listing: 27 items against the full transcript, 20 against the publisher's written lesson,
  and 12 against the description and chapter list only, because nothing more is published. Each page says which.

### 4. What remains

- Phase 6: downloadable practice data for the backtesting lessons.
- Phases 8 and 9: public launch checks, translations.

### 5. Issues requiring your decision

- None. The release to Production was approved on 2026-12-23.

### 6. Next task

The practice data left from Phase 6, then the Phase 8 launch checks.

## Milestone report: Phase 6b, advanced stocks and options (complete 2026-12-22)

### 1. What was completed

- **25 new lessons**, which complete the written syllabus: **259 of 259 topics are live.**
  - **Stocks Advanced: 13 of 13.** Institutional ownership, sector rotation, market breadth, relative strength,
    correlation, advanced valuation, earnings analysis, portfolio construction, hedging, position sizing,
    algorithmic trading, backtesting and trading systems.
  - **Options Advanced: 12 of 12.** Multi-leg analysis, volatility trading, skew and term structure, portfolio
    Greeks, gamma exposure, dealer positioning, options flow, hedging, earnings, assignment and expiration,
    risk and reward modeling, and strategy backtesting.
- **95 quiz questions** for these lessons (798 in total) and **32 glossary terms** (441 in total).
- **21 new charts** and a new advanced path, "From stock picks to a portfolio" (12 paths in total).
- **The lessons show where ideas fail.** The same rotation rule wins in one simulated market and loses in
  another; a stock test turns from a loss into a gain when failed companies are left out; a put-selling rule
  is shown with and without a crash; the gamma exposure figure changes sign with one assumption.
- Sources: SEC and Investor.gov, FINRA, the OCC, Cboe, S&P Dow Jones Indices, MSCI, NBER, and published
  research on momentum, diversification, accruals, market impact, variance premiums and retail options trading.

### 2. Files created or modified

- `src/content/lessons/stocks/**` (13 new), `src/content/lessons/options/**` (12 new).
- `src/data/`: `stocks-advanced.ts`, `options-advanced.ts`, `data-charts-advanced.ts`,
  `quizzes/stocks-advanced.ts`, `quizzes/options-advanced.ts` (new); `glossary.ts`, `paths.ts` and the files
  that register the new data.
- `src/lib/portfolio.ts` (new). `src/styles/charts.css` (chart legends now line up).
- `src/pages/`: Stocks, Options and section hubs, Learning Center.
- `tests/`: `portfolio`, `stocks-advanced`, `options-advanced` (new). They recalculate the figures the lessons
  quote.

### 3. What is functional

- `npm run qa` passes: 0 type errors, 1,407 unit and content tests, 287 pages built, all internal links resolve.
- Accessibility checks (axe, WCAG 2.2 AA) report no violations on the 25 lessons, the hubs, the glossary, the
  Learning Center and the home page, on desktop in light mode and on a phone in dark mode. No page scrolls
  sideways.

### 4. What remains

- Phase 6: downloadable practice data for the backtesting lessons.
- Phases 7 to 9: video and podcast library, public launch checks, translations.

### 5. Issues requiring your decision

No new decisions.

### 6. Next task

Phase 7: the video and podcast library.

## Milestone report: Phase 6a, futures instruments and advanced futures (complete 2026-12-22)

### 1. What was completed

- **33 new lessons**, which complete the Futures Trading section (70 of 70 topics); 234 of 259 topics are live.
  - **Futures Instruments: 13 of 13.** Equity index futures, E-mini and micro contracts, the four U.S. index
    contracts, Treasury, currency, energy, agricultural, metals and cryptocurrency futures.
  - **Futures Advanced: 20 of 20.** Order flow, auction market theory, structure, liquidity, absorption,
    exhaustion, imbalances, delta divergence, failed breakouts, institutional participation, volume and market
    profile strategies, scalping, day, swing and spread trading, hedging, quantitative analysis, automation,
    and backtesting with statistical validation.
- **99 quiz questions** for these lessons (703 in total) and **31 glossary terms** (409 in total).
- **Contract reference: 47 contracts** (from 20), checked against CME Group on 2026-12-22, including the E-nano
  index contracts, micro grains and round-the-clock crypto hours. The calculator lists all of them.
- **Examples include losing cases.** The same written rule is shown winning in one session and losing in
  another; absorption and delta divergence are each shown failing; ten sessions of one rule show how much
  depends on two days. Each lesson says that simulated sessions prove nothing about profit.
- Sources: CFTC, CME Group, the SEC and CFTC report on May 6, 2010, Federal Reserve Bank of New York, FTSE
  Russell, the Bank for International Settlements, and published research on order flow, trends, carry, day
  trading and backtest overfitting.

### 2. Files created or modified

- `src/content/lessons/futures/**` (33 new).
- `src/data/`: `chart-scenarios-futures.ts`, `strategy-rules-futures.ts`, `orderflow-futures.ts`,
  `data-charts-futures.ts`, `futures-testing.ts`, `quizzes/futures-markets.ts` (new); `futures-contracts.ts`,
  `forward-curves.ts`, `glossary.ts` and the files that register the new data.
- `src/lib/`: `bonds.ts`, `resample.ts` (new); `candlechart.ts`, `tpochart.ts`.
- `src/components/diagrams/`: `ContractTable` (new); `ForwardCurve`, `RuleTrades`.
- `src/pages/`: Futures hub, futures contract calculator, lesson page.
- `tests/`: `futures-instruments`, `futures-advanced` (new). They recalculate the figures the lessons quote.

### 3. What is functional

- `npm run qa` passes: 0 type errors, 1,219 unit and content tests, 262 pages built, all internal links resolve.
- Accessibility checks (axe, WCAG 2.2 AA) report no violations on the 33 lessons, the Futures hub and the
  calculator, on desktop in light mode and on a phone in dark mode. No page scrolls sideways.

### 4. What remains

- Phase 6b: Stocks Advanced (13) and Options Advanced (12), the last 25 topics of the syllabus.
- Phases 7 to 9: video and podcast library, public launch checks, translations.

### 5. Issues requiring your decision

No new decisions.

### 6. Next task

Phase 6b: advanced stocks and options lessons.

## Milestone report: Phase 5, strategies, psychology and practice (complete 2026-12-22)

### 1. What was completed

- **44 new lessons**, which complete three sections of the syllabus:
  - **Trading Strategies: 17 of 17.** Building blocks, trend, breakout, pullback, range, mean reversion,
    momentum, opening range, VWAP and gap strategies, then plans, backtests, forward tests, metrics and
    overfitting.
  - **Risk Management: 16 of 16** (11 new). Expectancy, win rate and payoff, drawdowns, daily limits,
    correlation, portfolio heat, gaps, slippage, events, tail risk and risk of ruin.
  - **Trading Psychology: 16 of 16.** Discipline, emotions, biases, routines, the journal, losing streaks
    and process over outcome.
- **Self-check quizzes on every published lesson:** 604 questions on 201 lessons, scored in the browser,
  with an explanation for each answer.
- **Three new tools (9 in total):** drawdown simulator (2,000 simulated accounts), trading journal template
  (spreadsheet with formulas and a printable sheet) and pre-trade checklist (interactive and printable).
- **Progress file:** the Learning Center can save completed lessons and quiz scores to a file and load them
  on another device. A new beginner path, "Steady decisions", puts the psychology lessons in order.
- **Glossary: 378 terms** (from 328), with new Strategy and Psychology categories.
- **Example rules are run by code.** Every trade result in the strategy lessons comes from a rule that the
  site runs on its own simulated charts, including the losing trades. Each lesson says that these examples
  show how a rule behaves and prove nothing about profit.
- Sources (checked 2026-12-22): SEC and Investor.gov, FINRA, CFTC, CME Group, the Federal Reserve, and
  published research on trend following, momentum, day trading, overtrading and decision biases.

### 2. Files created or modified

- `src/content/lessons/strategies/**` (17), `psychology/**` (16), `risk-management/**` (11 new).
- `src/data/`: `strategy-rules.ts`, `testing-examples.ts`, `data-charts.ts`, `checklist.ts`, `quizzes/**`
  (new); `glossary.ts`, `paths.ts`, `tools.ts`, `chart-scenarios.ts`.
- `src/lib/`: `backtest.ts`, `risk.ts`, `quiz.ts`, `simulator.ts`, `journal-template.ts` (new);
  `linechart.ts`.
- `src/components/`: `diagrams/DataChart`, `diagrams/RuleTrades`, `learning/LessonQuiz` (new).
- `src/pages/`: `tools/drawdown-simulator`, `tools/trading-journal-template`, `tools/pre-trade-checklist`,
  `downloads/openfloor-trading-journal.csv` (new); Learning Center, Tools, Privacy and lesson pages.
- `tests/`: `backtest`, `risk`, `strategy-rules`, `testing-examples`, `quizzes`, `progress`, `tools` (new).

### 3. What is functional

- `npm run qa` passes: 0 type errors, 1,029 unit and content tests, 229 pages built, 31,301 internal links
  resolve. A published lesson without a quiz fails the build.
- Accessibility checks (axe, WCAG 2.2 AA) report no violations on the 49 lessons of the three sections, the
  new tools, the hubs and the Learning Center, on desktop in light mode and on a phone in dark mode. No page
  scrolls sideways. Wide tables can now be reached and scrolled with the keyboard.
- The journal's formulas were recalculated in a spreadsheet program with a long, a short and a futures trade.

### 4. What remains

- Phase 6, the advanced tracks: Stocks Advanced (13), Options Advanced (12), Futures Instruments (13) and
  Futures Advanced (20).
- Phases 7 to 9: video and podcast library, public launch checks, translations.

### 5. Issues requiring your decision

No new decisions.

### 6. Next task

Phase 6: advanced stocks and options lessons.

## Milestone report: Phase 4, technical analysis and futures market structure (complete 2026-12-21)

### 1. What was completed

- **60 new lessons; 157 lessons live** (from 97), covering 157 of the 259 syllabus topics.
  - **Technical Analysis: 23 of 23.** Price action, market structure and volume come first; moving
    averages, VWAP, Fibonacci, RSI, MACD and volatility indicators follow as supporting tools.
  - **Stocks Intermediate: 17 of 17.** Fundamentals (statements, EPS, P/E and PEG, balance sheets, cash
    flow, valuation) use one fictional company whose statements tie; the technical lessons use stock
    charts, gaps, earnings moves and limit up-limit down rules.
  - **Futures Intermediate: 20 of 20.** Order types, market depth, the DOM, time and sales, volume, open
    interest, bid and ask volume, delta, cumulative volume delta, footprint charts, volume profile, VWAP,
    market profile, value area, point of control, initial balance, opening range, Globex and regular
    hours, contango and backwardation, basis and spreads.
- **Original chart components, all built from simulated data:** candlestick, OHLC and line charts with
  volume, indicator panels and annotations; market profile (TPO); candle anatomy; financial statements; a
  DOM ladder; a time-and-sales tape; footprint charts with diagonal imbalances; futures curves. Every chart
  is labelled as simulated, and every number quoted in a lesson is computed from the chart's own data.
- **Glossary: 328 terms** (from 229).
- **Design:** the "remove AI traces" cleanup and the Navy and Sky colour theme you picked are applied, and a
  contrast test now checks every colour pair in light and dark mode.
- Sources (checked 2026-12-21): CME Group (order types, matching algorithms, trading hours, volume and open
  interest, roll dates, equity index daily and final settlement, WTI fact card), CFTC (Commitments of
  Traders, the first Dodd-Frank spoofing case, futures basics), SEC, Investor.gov and FINRA (filings,
  earnings, limit up-limit down, day trading), and CME education pages on technical analysis.

### 2. Files created or modified

- `src/content/lessons/technical-analysis/**` (23), `src/content/lessons/stocks/**` (17 new),
  `src/content/lessons/futures/**` (20 new).
- `src/lib/`: `marketdata.ts`, `indicators.ts`, `candlechart.ts`, `tpochart.ts`, `fundamentals.ts`,
  `orderflow.ts`, `futures.ts` (new); `linechart.ts` (optional zero baseline).
- `src/data/`: `chart-scenarios.ts`, `example-company.ts`, `orderflow.ts`, `forward-curves.ts` (new);
  `glossary.ts`.
- `src/components/diagrams/`: `CandleChart`, `TpoChart`, `CandleAnatomy`, `FinancialStatement`,
  `DomLadder`, `TimeAndSales`, `FootprintChart`, `ForwardCurve` (new).
- `tests/`: `indicators`, `chart-scenarios`, `fundamentals`, `orderflow`, `contrast` (new).
- `src/styles/charts.css`, `src/styles/tokens.css`, `docs/ARCHITECTURE.md` (charts and simulated data),
  `DEVELOPMENT_ROADMAP.md`, `PROJECT_STATUS.md`.

### 3. What is functional

- All 157 lessons render with objectives, key terms, sources and related lessons, and appear in hubs,
  learning paths, search and "Recently added". Charts have full and compact versions for phones, and text
  descriptions for screen readers.
- `npm run qa` passes: 0 type errors, 787 unit and content tests, 182 pages built, 23,795 internal links
  resolve. A chart scenario with an impossible bar, or an order book or footprint that does not add up,
  fails the build.
- Accessibility checks (axe) report no violations on the new futures pages and the glossary; no page
  scrolls sideways at phone width (wide tables scroll inside their own frame).
- CI is green on `develop` for every Phase 4 commit (latest: `879ced4`).

### 4. What remains

- Hosting: the Development site (`dev.nexwavecapital.net`) still waits on the hosting and DNS decisions.
- 102 of 259 syllabus topics remain: Trading Strategies (17), Trading Psychology (16), Risk Management
  account-level topics (11), and the advanced tracks (Stocks 13, Options 12, Futures Instruments 13,
  Futures Advanced 20).

### 5. Issues requiring your decision

No new decisions. Still open (see the Phase 1 table below): hosting and DNS, what lives at
`nexwavecapital.net` today, and whether Development sits behind Cloudflare Access.

### 6. Next task

Phase 5: Trading Strategies, Trading Psychology and the remaining Risk Management topics, plus
self-check quizzes scored in the browser.

## Milestone report: Phase 3, options strategies, Greeks and tools (complete 2026-12-21)

### 1. What was completed

- **34 new options lessons; 97 lessons live** (from 63). Options Trading now has 46 of its 58 syllabus topics:
  Beginner 12 of 12, Intermediate 15 of 15, Strategies 19 of 19. Options Advanced (12) is Phase 6.
- **Options Intermediate:** delta, gamma, theta, vega, rho, implied volatility, historical volatility,
  IV Rank and IV Percentile, time decay, volatility crush, put-call parity, probability of profit,
  expected move, option pricing models, and liquidity and spreads in options.
- **All 19 strategies**, each covering the 12 required points in order: outlook, construction, maximum
  profit, maximum loss, breakeven, risk profile, Greeks, volatility, time decay, expiration scenarios,
  early assignment and worked numbers. Every page opens with a computed summary (legs, maximum profit and
  loss, breakevens, net premium and the position's Greeks), an original payoff chart, a chart of profit
  and loss today, midway and at expiration, and a link that opens the position in the payoff calculator.
- **One consistent worked example:** every lesson prices its options with Black-Scholes from the same
  hypothetical stock ($100, 25% volatility, 4% rate, 30 days), so figures can be compared across pages.
  Every number in the text was recomputed from the site's own pricing code before publishing.
- **Tools: 6** (from 3). New: option pricing and Greeks calculator, expected move calculator (with a
  straddle reading), time decay explorer, and a "before expiration" chart in the option payoff
  calculator. All run in the browser, need no account, and keep inputs in `localStorage` only.
- **Glossary: 229 terms** (from 197), each linked to the lesson that teaches it.
- **Charts readable on phones:** every chart is now drawn in a full and a compact version.
- Sources (checked 2026-12-21): the Options Industry Council strategy and education pages, the OCC
  (Characteristics and Risks of Standardized Options, exercise and assignment), FINRA, Investor.gov, Cboe
  and nobelprize.org (the history of Black-Scholes).

### 2. Files created or modified

- `src/content/lessons/options/**`: 34 new lessons.
- `src/lib/pricing.ts` (Black-Scholes, Greeks, implied volatility solver, position Greeks, profit and loss
  before expiration, expected move), `src/lib/linechart.ts`, `src/lib/horizon.ts`, `src/lib/decay.ts`,
  `src/lib/movechart.ts`, `src/lib/options.ts` (legs with their own expiration).
- `src/components/diagrams/`: `StrategySummary`, `HorizonChart`, `DecayChart` (new), `PayoffChart`
  (compact version for phones).
- `src/data/strategy-template.ts` (the 12 headings), `src/data/tools.ts`, `src/data/glossary.ts`.
- `src/pages/tools/`: `option-pricing-calculator`, `expected-move-calculator`, `time-decay-explorer` (new),
  `option-payoff-calculator` (before-expiration chart).
- `tests/`: `pricing`, `options`, `lessons` (12-point check), `decay` and `horizon` tests.
- `scripts/new-lesson.mjs` (scaffolds the 12 headings for strategies), `docs/LESSON_QUALITY.md`,
  `docs/ARCHITECTURE.md`, `DEVELOPMENT_ROADMAP.md`, `PROJECT_STATUS.md`, `src/styles/charts.css`.

### 3. What is functional

- All 97 lessons render with objectives, key terms, sources, related lessons and tool links, and appear in
  hubs, learning paths, search and "Recently added".
- `npm run qa` passes: 0 type errors, 473 unit and content tests, 122 pages built, 15,768 internal links
  resolve. A strategy lesson that skips or reorders one of the 12 points fails the build.
- Accessibility checks (axe, light and dark) report no violations on all 34 new lessons and the tool
  pages, and no page scrolls sideways at phone width.
- CI is green on `develop` for every Phase 3 commit.

### 4. What remains

- Hosting: the Development site (`dev.nexwavecapital.net`) still waits on the hosting and DNS decisions.
- 162 of 259 syllabus topics remain. Next: Technical Analysis (23), Stocks Intermediate (17) and Futures
  Intermediate (20), with original chart components (candlesticks, volume profile, market profile, DOM).
- Options Advanced (12 topics, such as skew, portfolio Greeks and gamma exposure) is scheduled for Phase 6.

### 5. Issues requiring your decision

Licenses decided on 2026-12-21 (CC BY-NC-SA 4.0 for content, MIT for code) and applied. Still open (see
the Phase 1 table below): hosting and DNS, what lives at `nexwavecapital.net` today, and whether
Development sits behind Cloudflare Access.

### 6. Next task

Phase 4: original chart components drawn from simulated data, then the Technical Analysis track (price
action and volume first, indicators after), then Stocks and Futures Intermediate.

## Phase 2 progress (beginner core)

| Track | Lessons live | Status |
| --- | --- | --- |
| Market Foundations: Markets and participants | 6 of 6 | Done 2026-12-21 |
| Market Foundations: Orders, prices and liquidity | 7 of 7 | Done 2026-12-21 |
| Market Foundations: The economy and the markets | 6 of 6 | Done 2026-12-21 |
| Stock Trading: Beginner | 10 of 10 | Done 2026-12-21 |
| Options Trading: Beginner | 12 of 12 | Done 2026-12-21 |
| Futures Trading: Beginner | 17 of 17 | Done 2026-12-21 |
| Risk Management: Risk on every trade | 5 of 5 | Done 2026-12-21 |

Added on 2026-12-21: 10 Market Foundations lessons (primary and secondary markets; exchanges and market
participants; retail and institutional traders; market makers; brokers and clearing houses; price
discovery; volume and volatility; bull, bear and sideways markets; market structure; trading sessions and
market hours), 12 new glossary terms (100 in total), and hub pages that list lessons in syllabus order.
Every lesson cites SEC, Investor.gov, FINRA, DTCC, OCC, SIPC, NYSE or CME Group pages checked on
2026-12-21.

Also added on 2026-12-21: the 6 intermediate lessons of "The economy and the markets" (economic
indicators; GDP, inflation and employment; the Federal Reserve and interest rates; central bank policy;
global financial markets; asset-class correlations) and 24 glossary terms in a new Economy category plus
correlation and diversification (124 in total). Sources: BEA, BLS, Census Bureau, Department of Labor,
Federal Reserve Board (including an October 2026 FEDS Note on stock-bond correlation), ECB, Bank of
England, Bank of Japan, BIS (2025 Triennial Survey), Japan Exchange Group and the London Stock Exchange.
Lessons avoid quoting current policy rates, which change; they point readers to the official source.
Market Foundations is now complete: 19 of 19 topics live.

Also added on 2026-12-21: the 9 remaining Stock Trading beginner lessons (how companies issue shares; stock
exchanges; common and preferred stock; ETFs and index funds; market capitalization; dividends; trading versus
investing; long and short positions; stock order types) and 25 glossary terms (149 in total). The trading
versus investing lesson reflects FINRA's intraday margin rules, which replaced the pattern day trader rule
and its $25,000 minimum from June 4, 2026 (firms may transition through October 20, 2027). Sources: SEC and
Investor.gov bulletins (IPOs, SPACs, ETFs, Regulation SHO, order types, ex-dividend dates, extended hours,
microcap risk, listing standards), FINRA (corporate actions, order types, non-traditional ETFs, intraday
margin), the IRS (capital gains holding periods) and S&P Dow Jones Indices (index weighting).

Also added on 2026-12-21: the 11 remaining Options Trading beginner lessons (calls and puts; option buyers and
sellers; strike price; expiration; premium; intrinsic and extrinsic value; ITM, ATM and OTM; exercise and
assignment; American and European options; option chains; bid, ask and open interest), with four original
payoff diagrams, and 15 glossary terms (164 in total). Sources: OCC (equity option specifications, the options
disclosure document), the Options Industry Council (pricing, exercise, weeklies, open interest, penny
increments), FINRA (assignment allocation under Rule 2360) and Cboe (SPX exercise style, settlement and
trading hours).

Also added on 2026-12-21: the 16 remaining Futures Trading beginner lessons (history of futures markets;
exchanges and clearing; standardized contracts; futures versus stocks; futures versus options; contract
specifications; tick size; tick value; point value; notional value; initial and maintenance margin;
leverage; mark-to-market; expiration; settlement; contract rollover), with two original payoff diagrams and
29 glossary terms (193 in total). Margin figures are hypothetical throughout, because exchange margins change
with volatility. Sources: CFTC (futures history, market basics, FCM segregation, the April 2020 WTI report),
CME Group (rulebook chapter 358, WTI fact card, month codes, equity roll dates, margin education, financial
safeguards, product anniversaries, history), Japan Exchange Group (Dojima), SIPC and IRS Form 6781.

Also added on 2026-12-21: the 4 remaining Risk Management "Risk on every trade" lessons (risk per trade; stop-loss
placement; risk-reward ratio; leverage and margin risk) and 4 glossary terms (197 in total). Streak
probabilities in the risk per trade lesson are calculated exactly, assuming independent trades. Sources: SEC
(day trading risks), Investor.gov (types of orders, understanding margin accounts), FINRA (order types,
options, Rule 2264 margin disclosure statement, intraday margin) and CME Group (futures margin). The beginner
core of Phase 2 is now complete: 63 lessons live.

## Milestone report: Phase 2, beginner core (content complete 2026-12-21)

### 1. What was completed

- **63 lessons live** (from 7): Market Foundations 19 of 19, Stock Trading beginner 10 of 10, Options
  Trading beginner 12 of 12, Futures Trading beginner 17 of 17, Risk Management "Risk on every trade" 5 of 5.
  A beginner can now take a complete first pass through markets, stocks, options and futures.
- Every lesson cites primary sources checked on 2026-12-21 (regulators, exchanges, clearing houses,
  central banks, the IRS), uses original text and diagrams, and labels invented numbers as hypothetical.
- **Glossary: 197 terms** (from 88), each linked to the lesson that teaches it, with a new Economy category.
- **Quality tooling:** `docs/LESSON_QUALITY.md` (the publishing checklist), automated content tests
  (sources present, no scaffold text, no empty table headers, unique chart ids, glossary links valid),
  `npm run new-lesson` to scaffold a draft from the syllabus, and a monthly source-link check in CI.

### 2. Files created or modified

- `src/content/lessons/**`: 56 new lessons.
- `src/data/glossary.ts`: 109 new terms; existing terms relinked to their new lessons.
- `tests/lessons.test.ts`, `scripts/new-lesson.mjs`, `scripts/check-sources.mjs`,
  `.github/workflows/source-links.yml`, `docs/LESSON_QUALITY.md`.
- `README.md`, `DEVELOPMENT_ROADMAP.md`, `PROJECT_STATUS.md`, `package.json` (two new scripts).

### 3. What is functional

- All 63 lessons render with objectives, key terms, sources, related lessons and tool links, and appear in
  hubs, learning paths, search and "Recently added".
- `npm run qa` passes: 0 type errors, 270 unit and content tests, 85 pages built, 10,444 internal links
  resolve. Accessibility checks (axe, light and dark) report no violations on every new page, and no page
  scrolls sideways at phone width.
- CI is green on `develop`.

### 4. What remains

- Hosting: the Development site (`dev.nexwavecapital.net`) still waits on the hosting and DNS decisions.
- The monthly source check starts running once the workflow reaches `main` (GitHub runs scheduled
  workflows only from the default branch). It can be run any time with `npm run check:sources`.
- 196 of 259 syllabus topics remain, starting with options strategies and Greeks (Phase 3).

### 5. Issues requiring your decision

Unchanged from Phase 1 (see the table below): content license, code license, hosting and DNS, what lives
at `nexwavecapital.net` today, and whether Development sits behind Cloudflare Access. Nothing new.

### 6. Next task

Phase 3: the options strategy page template that enforces the 12 required points, then the 19 strategy
lessons and Options Intermediate (Greeks, volatility and pricing), with new in-browser tools.

## Milestone report: Phase 1, Foundation

### 1. What was completed

- **Assessment (Step 1):** requirements review, stack choice, free-tier limits, technical, legal and
  licensing concerns, three name and branding options. See `docs/ASSESSMENT.md`.
- **Architecture (Step 2):** sitemap, desktop and mobile navigation, homepage layout, design system,
  folder structure, content architecture (no database needed), environments and deployment.
  See `docs/ARCHITECTURE.md` and `DEVELOPMENT_ROADMAP.md`.
- **Working site (Step 3):** a static Astro site with 29 pages:
  - Homepage with every block from section 3.1 of the instructions.
  - Stock, Options and Futures academies with their full syllabus by level, plus five core-skill hubs
    (Market Foundations, Technical Analysis, Trading Strategies, Risk Management, Trading Psychology).
  - Seven original, sourced lessons: What is a financial market?; Bid, ask, spread and liquidity;
    Market, limit and stop orders; What is a stock?; What are options?; What are futures?; Position sizing.
  - Three calculators: position size (stocks and futures), option payoff (10 presets, up to 6 legs, chart,
    max profit and loss, breakevens), futures contract (20 CME Group contracts, tick and point values).
  - Learning Center (10 learning paths, progress saved on the device), Glossary (88 terms with filter and
    categories), Videos & Podcasts (standards and official resources), About, Disclaimer, Privacy,
    Sources and licensing, 404.
  - Mega menus, mobile drawer, site search (`/` or Ctrl/Cmd+K), breadcrumbs, related lessons, footer.
  - Light and dark themes (follows the device, with a toggle).
- **Standards (Step 4):** mobile-first, no paid dependencies, no sign-up, no cookies, no tracking, no
  external requests, no placeholder links (unwritten topics are labelled "In development", not linked),
  all content original with cited public sources.
- **Quality:** Lighthouse (mobile) performance 96 to 98, accessibility 100, best practices 100, SEO 100 on
  the homepage, a lesson and a calculator; axe-core finds no WCAG A/AA issues on 16 key pages in light and
  dark; 15 unit tests; 3,370 internal links verified.
- **Environments:** `DEPLOY_ENV` switch. Development builds carry a preview banner, a `noindex` tag on
  every page and a `robots.txt` that blocks crawlers; only Production is indexable.

### 2. Files created or modified

Everything in the repository is new in this milestone:

- Config: `package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`, `vitest.config.ts`,
  `.nvmrc`, `.gitignore`, `.env.example`, `.github/workflows/ci.yml`, `public/_headers`, `public/favicon.svg`
- Docs: `README.md`, `PROJECT_STATUS.md`, `DEVELOPMENT_ROADMAP.md`, `docs/ASSESSMENT.md`,
  `docs/ARCHITECTURE.md`
- Data: `src/config/site.ts`, `src/data/` (sections, curriculum, paths, glossary, tools,
  futures-contracts, navigation), `src/content.config.ts`
- Lessons: `src/content/lessons/` (7 MDX files)
- Code: `src/lib/` (content, options, sizing), `src/scripts/` (search, progress), `src/styles/` (4 files),
  `src/components/` (20 components and an original icon set), `src/layouts/` (3 layouts), `src/pages/` (20 route files)
- Tests and tooling: `tests/options.test.ts`, `tests/sizing.test.ts`, `scripts/check-links.mjs`

### 3. What is functional

All 29 pages, navigation on desktop and mobile, search, theme switching, lesson progress tracking, the
three calculators, glossary filtering, and every internal link. `npm run qa` passes (type check, tests,
build, link check). The site is in the repository on the `develop` branch; it is not hosted yet.

### 4. What remains

- Hosting: Cloudflare account and project, DNS, `dev.nexwavecapital.net` (needs decisions below).
- Content: 252 of 259 syllabus topics still to write, starting with the beginner core (Phase 2).
- Options strategy template with the 12 required points, and the 19 strategy pages (Phase 3).
- Videos & Podcasts library (Phase 7); quizzes and practice tools (Phase 5).
- See `DEVELOPMENT_ROADMAP.md` for the full order.

### 5. Issues requiring your decision

| # | Decision | Options | Recommendation |
| --- | --- | --- | --- |
| 1 | Site name | **Decided 2026-12-20: OpenFloor Academy.** | A trademark search before the public launch is still advised (Phase 8). |
| 2 | Lesson content license | **Decided 2026-12-21: CC BY-NC-SA 4.0.** | Applied: `LICENSE-CONTENT.md`, footer, licensing page, every lesson. |
| 3 | Code license | **Decided 2026-12-21: MIT.** | Applied: `LICENSE`, `package.json`. |
| 4 | Hosting and DNS | **Decided 2026-12-21: Cloudflare Pages; DNS stays at Hostinger.** | Pages projects `openfloor` (Production) and `openfloor-dev` (Development), each on a subdomain by a CNAME record at Hostinger. See `docs/ARCHITECTURE.md` section 7. |
| 5 | Address of the academy | **Decided 2026-12-21: `openfloor.nexwavecapital.net`.** | The main domain is left as it is. |
| 6 | Development access | Public but hidden from search; or the Pages access policy, which limits previews to members of the Cloudflare account | Open until the product owner chooses. Either way the Development build is noindex. |

### 6. Next task

Phase 2: as soon as the Cloudflare account exists, connect the repository and bring up the Development site;
in parallel, write the Market Foundations track (19 topics) and the Stock, Options and Futures beginner
tracks.

## Change log

| Date | Change |
| --- | --- |
| 2026-12-20 | Phase 1 foundation built and pushed to `develop`. |
| 2026-12-20 | Name decided: OpenFloor Academy. |
| 2026-12-21 | 10 Market Foundations lessons, 12 glossary terms; hubs list lessons in syllabus order. |
| 2026-12-21 | 6 economy lessons complete Market Foundations; glossary at 124 terms with a new Economy category. |
| 2026-12-21 | Stock Trading beginner track complete (9 lessons); glossary at 149 terms; empty table headers fixed. |
| 2026-12-21 | Options Trading beginner track complete (11 lessons); glossary at 164 terms. |
| 2026-12-21 | Futures Trading beginner track complete (16 lessons); glossary at 193 terms. |
| 2026-12-21 | Risk Management per-trade track complete (4 lessons); glossary at 197 terms; Phase 2 beginner core done. |
| 2026-12-21 | Lesson quality checklist, content tests, `new-lesson` scaffold and monthly source-link check. |
| 2026-12-21 | Black-Scholes pricing library and option pricing and Greeks calculator. |
| 2026-12-21 | Options strategy template enforcing the 12 required points. |
| 2026-12-21 | Options Intermediate track complete (15 lessons); glossary at 216 terms. |
| 2026-12-21 | All 19 options strategy lessons; glossary at 229 terms. |
| 2026-12-21 | Expected move calculator, time decay explorer, before-expiration chart in the payoff calculator; Phase 3 done. |
| 2026-12-21 | Licenses decided and applied: CC BY-NC-SA 4.0 for content, MIT for code. |
| 2026-12-22 | Phase 5 complete: 44 lessons on strategies, risk and psychology; quizzes on every lesson; drawdown simulator, journal template and pre-trade checklist; progress file; glossary at 378 terms. |
| 2026-12-22 | Phase 6a complete: 33 futures lessons (13 instruments, 20 advanced) finish the Futures section; 47 contracts in the reference table; 99 quiz questions; glossary at 409 terms. |
| 2026-12-22 | Phase 6b complete: 13 advanced stock and 12 advanced options lessons; all 259 syllabus topics are live; 95 quiz questions; glossary at 441 terms. |
