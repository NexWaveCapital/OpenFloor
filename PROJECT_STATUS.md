# Project status

Last updated: 2026-12-21 · Phase 2 beginner content complete; Phase 3 next · Name: OpenFloor Academy (decided 2026-12-20)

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
| 2 | Lesson content license | Keep "All rights reserved"; CC BY-NC-SA 4.0; CC BY-SA 4.0 | **CC BY-NC-SA 4.0**: teachers and non-profits can reuse and adapt with credit, but nobody can resell the lessons as a paid course. An open license cannot be withdrawn later, so it needs your yes. |
| 3 | Code license | None (all rights reserved); MIT | **MIT** (the repository is public already). |
| 4 | Hosting and DNS | Cloudflare Pages with DNS moved to Cloudflare; Hostinger upload | **Cloudflare Pages**: free, global, separate Development and Production. Needs the domain's nameservers moved to Cloudflare, after copying any existing records (email especially). |
| 5 | What lives at `nexwavecapital.net` today | Academy replaces it; academy on a subdomain such as `academy.nexwavecapital.net` | Depends on what is there now; if anything, the subdomain avoids replacing it. |
| 6 | Development access | Public but hidden from search; behind Cloudflare Access sign-in | Cloudflare Access (free up to 50 users) if you want reviewers only. |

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
