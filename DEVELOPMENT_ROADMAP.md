# Development roadmap

The academy is built in phases. Each phase ends with a milestone report in `PROJECT_STATUS.md`, lands on
Development (`develop`) first, and reaches Production (`main`) only with the product owner's approval.

Topic counts come from `src/data/curriculum.ts` (259 topics in total). "Lesson" means a full, original,
sourced page; the rest of the syllabus is visible on the site as "In development".

## Phase 1: Foundation (done, 2026-12-20)

- Stack, architecture and assessment (`docs/ASSESSMENT.md`, `docs/ARCHITECTURE.md`).
- Design system, light and dark themes, original icons and charts.
- Header with mega menus, mobile drawer, search (Pagefind), breadcrumbs, footer.
- Homepage; Stock, Options and Futures academies; five core-skill hubs; Learning Center; Tools; Videos &
  Podcasts; Glossary; About; disclaimer, privacy and licensing pages.
- Full syllabus as data; 7 starter lessons; 3 calculators; 10 learning paths; 88 glossary terms.
- Quality gates: type check, unit tests, link checker, CI; Development builds hidden from search engines.

## Phase 2: Go live on Development, beginner core (done 2026-12-21)

Goal: a beginner can finish a complete first pass through markets, stocks, options and futures.

- Hosting: Cloudflare Pages, DNS at Hostinger (decided 2026-12-21). Development builds from `develop` in the
  `openfloor-dev` project at `dev.openfloor.nexwavecapital.net`. First Production release approved and
  published 2026-12-21 at `openfloor.nexwavecapital.net` (project `openfloor`).
- Done: Market Foundations, all 19 topics.
- Done: Stock Trading, Beginner, all 10 topics.
- Done: Options Trading, Beginner, all 12 topics.
- Done: Futures Trading, Beginner, all 17 topics (with exchange-sourced contract examples).
- Done: Risk Management, "Risk on every trade", all 5 topics.
- Done: lesson quality checklist (`docs/LESSON_QUALITY.md`), automated content tests and a
  `npm run new-lesson` scaffold.
- Done: monthly external source check (`npm run check:sources`, `.github/workflows/source-links.yml`).
  GitHub runs scheduled workflows only from the default branch, so it starts once this reaches `main`.

## Phase 3: Options strategies and Greeks (done, 2026-12-21)

- Done: a strategy page template that enforces the 12 required points (outlook, construction, max profit,
  max loss, breakeven, risk profile, Greeks, volatility, time decay, expiration scenarios, early
  assignment, worked numbers), with a computed summary, payoff chart, curves before expiration and an
  "open in calculator" link.
- Done: all 19 strategies and Options Intermediate (15 topics: Greeks, volatility, pricing).
- Done: new free tools, all in the browser: option pricing and Greeks (Black-Scholes), expected move,
  time-decay explorer, and profit and loss before expiration in the payoff calculator.

## Phase 4: Technical analysis and futures market structure (done, 2026-12-21)

- Done: original chart components drawn from simulated data: candlestick, OHLC and line charts with
  indicators and annotations, volume profile, market profile (TPO), DOM ladder, time and sales, footprint
  charts and futures curves.
- Done: Technical Analysis, all 23 topics, price action and volume before indicators.
- Done: Stocks Intermediate (17) and Futures Intermediate (20).

## Phase 5: Strategies, psychology and practice (done, 2026-12-22)

- Done: Trading Strategies (17), Trading Psychology (16), Risk Management account-level and
  beyond-the-stop (11). All 16 Risk Management topics are now live.
- Done: self-check quizzes at the end of every lesson, scored in the browser, no accounts.
- Done: trading journal template (spreadsheet file and printable sheet) and pre-trade checklist
  (interactive and printable).
- Done: drawdown and risk-of-ruin simulator.
- Done: progress export and import as a file, so learners can move devices without an account.

## Phase 6: Advanced tracks (done, in Production since 2026-12-29)

- Done (2026-12-22): Futures Instruments (13) and Futures Advanced (20), including backtesting and statistical
  validation.
- Done (2026-12-22): Stocks Advanced (13) and Options Advanced (12). All 259 syllabus topics have a lesson.
- Done (2026-12-29): downloadable, synthetic practice data for the backtesting lessons: nine CSV files, a Python
  starter and ten exercises with an answer checker.

## Phase 7: Videos and podcasts library (done, in Production since 2026-12-23)

- Done: 59 free items from eight official publishers (central banks, universities, FINRA, CME Group and the
  Options Industry Council), each checked against its transcript or lesson where one exists.
- Done: official players only, loaded on click; our own summary, listening points and warnings beside each item;
  a "Watch or listen" box in the matching lessons.
- Done: six short explainer videos of our own, drawn from the site's examples and pricing code.
- Later, if wanted: more explainers, and SEC and CFTC videos once their player addresses can be confirmed.

## Phase 8: Public launch on Production (in Production since 2026-12-29)

- Done: terms of use, fuller disclaimer and privacy notice, contact address, license texts of shipped software.
- Done: accessibility audit of every page, fixes, public statement and an automatic check on every push
  (`docs/ACCESSIBILITY.md`).
- Done: page size budget (`npm run check:budget`).
- Done: cookieless page counts with Cloudflare Web Analytics, chosen by the product owner on 2026-12-29.
- Open: a repeat of the name search after 2027-02-25. The product owner decided on 2026-12-29 to settle the legal
  pages without an attorney.
- Production has run at `openfloor.nexwavecapital.net` since 2026-12-21 (first release, owner-approved); this phase
  finishes the checks above before the academy is promoted.

## Phase 9: Global reach

- Translation-ready content structure and right-to-left support.
- First translated tracks, chosen by audience; regional market notes (for example non-US exchanges and
  contract specifications).

## Ongoing

- Media library re-checked monthly by `npm run check:sources` (pages online, videos still playable here); notes and
  `mediaChecked` in `src/data/media/index.ts` updated when an item changes.
- Contract specifications re-checked against exchange pages every quarter (`contractsChecked` date in
  `src/data/futures-contracts.ts`).
- Every lesson shows its published and updated dates; factual changes update the date.
- Dependency updates monthly; CI must stay green.
