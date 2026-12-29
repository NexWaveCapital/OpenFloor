# Lesson quality checklist

Every lesson on OpenFloor Academy is original teaching material backed by public primary sources.
Use this checklist before removing `draft: true` from a lesson. Items marked **(automated)** fail
`npm run qa` or CI if they are broken; the rest are checked by the writer and the reviewer.

## Start a lesson

```sh
npm run new-lesson -- <section> "<topic title or slug>"
# for example
npm run new-lesson -- options "Delta"
```

The topic must already be in `src/data/curriculum.ts`. The script creates
`src/content/lessons/<section>/<slug>.mdx` as a draft with the standard front matter and outline.
Drafts are never published.

## Front matter

- [ ] The file path matches a curriculum topic, and `section` matches the folder. **(automated)**
- [ ] `description` is at most 220 characters. Avoid `: ` (colon and space) in it and in objectives,
      or wrap the text in quotes, because YAML misreads it. **(automated: the build fails)**
- [ ] Each objective is something the reader can do afterwards.
- [ ] `keyTerms` are glossary ids, `related` are published lesson ids and `tools` are real tool
      pages. **(automated: the build fails otherwise)**
- [ ] New terms the lesson introduces are added to `src/data/glossary.ts`, with `lesson` pointing
      to this lesson. Glossary ids are unique and point only to published lessons. **(automated)**

## Sources and accuracy

- [ ] At least one source, using https, and no placeholder URLs. **(automated)**
- [ ] Sources are primary wherever possible: regulators (SEC, CFTC, FINRA, Federal Reserve, BLS,
      BEA, IRS), exchanges and clearing houses (CME Group, Cboe, OCC, NYSE, Nasdaq), central banks,
      or official index providers.
- [ ] Every fact, date, rule and contract term was checked against a source on the day of writing.
- [ ] Look for a source in this order: (1) U.S. government publications, which are generally in the public
      domain; (2) openly licensed material, such as MIT OpenCourseWare and Open Yale Courses; (3) everything
      else, for facts only. Free to read is not the same as free to copy.
- [ ] Facts only: no text, tables, diagrams or images copied from a source. Quotes are short,
      exact, in quotation marks and attributed.
- [ ] No near-copies: a source's sentence with a few words changed is still its sentence. Close the source, write
      the point from memory, then compare the two.
- [ ] Trademarked names (Footprint, CBOT Market Profile, Bollinger Bands, VIX and others) identify the thing
      discussed and carry a short note in the main lesson about it. The list is on `/licensing/`.
- [ ] Figures that go stale (policy rates, margin requirements, prices) are not quoted as current.
      Point to the official source instead.
- [ ] Rules that recently changed are described as they stand now, with the effective date.

## Numbers and examples

- [ ] Every worked example shows its arithmetic step by step, and every result was recalculated.
- [ ] Invented prices, margins, costs and account sizes are labeled hypothetical or illustrative.
- [ ] Examples include losing outcomes and costs, not only winners.

## Quiz

- [ ] At least three questions in `src/data/quizzes/<section>.ts`, each with three or four different
      options and an explanation. **(automated)**
- [ ] Every question can be answered from the lesson, and only one option is right.
- [ ] Wrong options are mistakes a reader could really make. At least one question asks for a
      calculation or a decision, when the topic allows it.

## Language and principles

- [ ] Plain English, short paragraphs, one idea per section, and a "Key takeaways" list.
- [ ] No profit promises, no "easy money" framing, and no implication that a strategy is safe.
- [ ] No recommendations to buy or sell any security, and no named brokers, affiliate links or
      sponsored content.
- [ ] Tax and legal points carry a "not tax advice" note and describe general rules only.
- [ ] U.S.-specific rules are labeled as such.

## Accessibility

- [ ] Headings in order (the page title is the only `h1`; sections use `##`, sub-sections `###`).
- [ ] Every table has a non-empty header in every column. **(automated)**
- [ ] Every payoff chart has a unique `id`, a `title` and a `caption` that states the result in
      words. **(ids automated)**
- [ ] Links have descriptive text (never "click here").
- [ ] No chart label sits on top of candles or lines, in either theme.
- [ ] `npm run check:a11y -- /<section>/<slug>/` reports nothing. **(automated on GitHub)**

## Options strategies

Every strategy lesson covers the 12 points from the project brief as `##` sections, in this order:
Market outlook, Construction, Maximum profit, Maximum loss, Breakeven, Risk profile, Greeks
exposure, Volatility sensitivity, Time decay, Expiration scenarios, Early assignment, Worked
example. **(automated: `src/data/strategy-template.ts` and the content tests)**

- [ ] The lesson opens with a `<StrategySummary>` block. It builds the construction table, the
      payoff chart, maximum profit, maximum loss and breakevens from the legs, so the numbers in the
      text must match it. **(presence automated)**
- [ ] Pass `greeks={{ spot, days, vol, rate }}` so the block shows position Greeks at entry, and
      describe the same signs in "Greeks exposure".
- [ ] "Worked example" walks through at least three expiration prices, including a loss, with
      commissions noted where they matter.
- [ ] "Early assignment" covers dividends and deep in-the-money short legs where they apply, and
      says plainly when the risk does not apply (for example, a position with no short options).

## Before publishing

```sh
npm run qa              # type check, unit and content tests, build, internal links
npm run check:sources   # optional locally; runs monthly in CI
```

Then remove `draft: true`, add the lesson to `PROJECT_STATUS.md`, and push to `develop`.
