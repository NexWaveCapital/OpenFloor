# OpenFloor Academy

A free, independent trading university for stocks, options and futures. Structured lessons from first
principles to advanced market structure, interactive tools, and honest risk education.

No sign-up, no paywalls, no subscriptions, no trade signals, no affiliate links, no advertising, no
cookies; visits are counted without identifying anyone. Everything works without an account or an API key.

> The site is published by NexWave Capital LLC.

## Run it locally

Requires Node.js 22.23.4 or newer (`.nvmrc` pins the version).

```sh
npm install
npm run dev        # http://localhost:4321
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Static build into `dist/`, then the Pagefind search index |
| `npm run preview` | Serves `dist/` locally (search works here, not in `dev`) |
| `npm run check` | Type and template check |
| `npm test` | Unit tests for the calculator maths, plus content checks on every lesson and the glossary |
| `npm run check:links` | Verifies every internal link and anchor in `dist/` |
| `npm run check:budget` | Fails if a page makes browsers download more than its size budget |
| `npm run qa` | All of the above, in order. Run before every pull request. |
| `npm run check:a11y` | Accessibility check of every built page (needs Playwright, see `docs/ACCESSIBILITY.md`) |
| `npm run new-lesson -- <section> "<topic>"` | Creates a draft lesson for a syllabus topic |
| `npm run check:sources` | Checks that every source cited by a lesson and every item in the media library is still online (runs monthly in CI) |

## Environments

| | Development | Production |
| --- | --- | --- |
| Branch | `develop` | `main` |
| Address | `dev.openfloor.nexwavecapital.net` | `openfloor.nexwavecapital.net` |
| `DEPLOY_ENV` | `development` | `production` |

Features go to `develop` through pull requests. `main` changes only by a pull request from `develop` that the
product owner approves. Only `DEPLOY_ENV=production` builds are indexable by search engines; every other
build is marked `noindex`, blocks crawlers in `robots.txt` and shows a preview banner. Copy `.env.example`
to `.env` to set `SITE_URL` and `DEPLOY_ENV` locally. `ANALYTICS_TOKEN` turns on page counts; leave it empty locally.

## Adding a lesson

1. Find the topic in `src/data/curriculum.ts`.
2. Run `npm run new-lesson -- <section> "<topic>"` to create a draft at `src/content/lessons/<section>/<topic-slug>.mdx`.
3. Write original text and list every source you relied on.
4. Check it against `docs/LESSON_QUALITY.md`, remove `draft: true`, and run `npm run qa`.

The topic then links from its hub, learning paths, search and the homepage's "Recently added". Details in
`docs/ARCHITECTURE.md`.

## Content rules

- Original writing, diagrams and illustrations only. Facts are cited to primary sources (regulators,
  exchanges, the OCC); text is never copied.
- Examples use hypothetical numbers and say so. No profit claims, no recommendations.
- Unwritten topics appear as "In development", never as links.

## Documentation

- `PROJECT_STATUS.md`: milestone reports and open decisions
- `DEVELOPMENT_ROADMAP.md`: phases and what comes next
- `docs/ACCESSIBILITY.md`: target, automatic checks, checks by hand and the last audit
- `docs/ASSESSMENT.md`: stack, free-tier limits, legal and licensing notes, name options
- `docs/ARCHITECTURE.md`: sitemap, navigation, design system, folders, content model, deployment
- `docs/LESSON_QUALITY.md`: the checklist every lesson passes before it is published

## Licensing

- **Code:** MIT License (`LICENSE`).
- **Educational content** (lessons in `src/content/`, glossary definitions, page text, diagrams):
  [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) (`LICENSE-CONTENT.md`). Free to share
  and adapt for non-commercial use with credit, under the same license.
- **Not licensed:** the OpenFloor Academy name and logo, and third-party trademarks.
- **Fonts:** Inter and Source Serif 4 under the SIL Open Font License 1.1.
