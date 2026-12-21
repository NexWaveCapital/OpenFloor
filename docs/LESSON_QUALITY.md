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
- [ ] Facts only: no text, tables, diagrams or images copied from a source. Quotes are short,
      exact and attributed.
- [ ] Figures that go stale (policy rates, margin requirements, prices) are not quoted as current.
      Point to the official source instead.
- [ ] Rules that recently changed are described as they stand now, with the effective date.

## Numbers and examples

- [ ] Every worked example shows its arithmetic step by step, and every result was recalculated.
- [ ] Invented prices, margins, costs and account sizes are labeled hypothetical or illustrative.
- [ ] Examples include losing outcomes and costs, not only winners.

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
- [ ] Run the accessibility check (axe) on the page in light and dark themes: no violations.

## Options strategies (Phase 3)

Every strategy lesson must cover all 12 points from the project brief: market outlook,
construction, maximum profit, maximum loss, breakeven, risk profile, Greeks exposure, volatility
sensitivity, time decay, expiration scenarios, early assignment, and practical numerical examples,
with an original payoff diagram.

## Before publishing

```sh
npm run qa              # type check, unit and content tests, build, internal links
npm run check:sources   # optional locally; runs monthly in CI
```

Then remove `draft: true`, add the lesson to `PROJECT_STATUS.md`, and push to `develop`.
