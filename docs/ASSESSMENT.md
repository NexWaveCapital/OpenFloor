# Step 1: Requirements review and technical assessment

Prepared 2026-12-20. Free-tier figures were checked on that date against each provider's own pages;
they change, so re-check before relying on them for a decision.

## 1. What the requirements imply

The project instructions describe a large, content-first education site with a few interactive tools.
Read as engineering constraints, the non-negotiable principles mean:

| Principle | What it forces in the build |
| --- | --- |
| 100% free, no memberships, no forced accounts | No auth, no user database, no paywall code paths. Anything personal (theme, lesson progress, calculator inputs) stays in the reader's browser (`localStorage`). |
| No paid AI APIs, no paid market data | Core learning must work with zero API keys. Charts use original, simulated or hand-written data. Nothing calls a quote feed. |
| No affiliate links, no sponsored recommendations | No ad or tracking scripts. Outbound links go only to regulators, exchanges and primary sources, cited per lesson. |
| No unauthorized copyrighted content | All lesson text, diagrams, icons and illustrations are original. Fonts are self-hosted under the SIL Open Font License. Every factual claim cites a primary source in the lesson's `sources` list. |
| No misleading profit claims | Examples use hypothetical numbers and say so. Every page carries the education-only notice; risk is shown next to reward in every strategy. |
| Beginner finds any major category within two clicks | Mega menu (desktop) and grouped drawer (mobile) list every section; section hubs list every topic. |

The scale is the main design driver: the curriculum in the instructions is about 260 topics, and every
options strategy needs a 12-point treatment. That favours a static site whose pages are generated from
structured content files, with the syllabus held as data so unwritten topics can be shown honestly as
"In development" rather than as dead links.

## 2. Recommended stack (chosen and built)

| Layer | Choice | Why | Cost |
| --- | --- | --- | --- |
| Site generator | **Astro 7** (static output) | Ships zero JavaScript by default, so lesson pages are pure HTML and fast on any phone. Content collections validate every lesson's front matter at build time. MIT licensed. | Free |
| Lesson format | **MDX** files in `src/content/lessons/` | Plain text in Git: reviewable in pull requests, diffable, no CMS lock-in. Can embed interactive diagrams (`<PayoffChart>`) inside a lesson. | Free |
| Search | **Pagefind** | Builds a static search index at build time; runs entirely in the browser, no server or third-party service. MIT licensed. | Free |
| Interactivity | Small TypeScript modules bundled by Astro | Calculators and menus only; no framework runtime needed. | Free |
| Fonts | Inter and Source Serif 4, self-hosted via Fontsource | OFL licensed; self-hosting avoids sending reader IPs to a font CDN (GDPR). | Free |
| Tests | Vitest, `astro check`, internal link checker | The calculator maths and every internal link are verified on each build. | Free |
| CI | GitHub Actions | Free minutes for public repositories. | Free |
| Hosting | **Cloudflare Pages** (recommended, see section 3) | Global CDN, branch previews for Development, no bandwidth bill. | Free tier |
| Database | **None** | Nothing needs one yet: no accounts, no comments, no server state. | n/a |

Alternatives considered and set aside: Next.js (heavier client runtime and a server model this site does
not need), Docusaurus and Starlight (documentation-shaped; harder to give the academy its own homepage,
hubs and tool pages), a headless CMS (adds a hosted dependency and a free-tier limit; Git-based MDX is
enough for a small editorial team), WordPress on the existing Hostinger plan (database, plugin updates and
attack surface for what is static content).

## 3. Free-tier limits (checked 2026-12-20)

| Host | Free-tier limits that matter here | Fit |
| --- | --- | --- |
| **Cloudflare Pages** | 500 builds a month, 1 build at a time, 20-minute build timeout, 20,000 files per site, 25 MiB per file, 100 custom domains per project. Static requests and bandwidth are not metered. Source: developers.cloudflare.com/pages/platform/limits | **Best fit.** The current build is 29 pages, about 3.8 MB and well under a minute. Even the full ~260-lesson curriculum stays far below the file cap. |
| GitHub Pages | 1 GB site, 100 GB a month soft bandwidth, 10 builds an hour soft limit, 10-minute deploy timeout; not intended for commercial use or SaaS. Source: docs.github.com/pages (GitHub Pages limits) | Works, but one environment per repository and no branch previews. |
| Netlify Free | 300 credits a month; a production deploy costs 15 credits, bandwidth 20 credits per GB. Source: netlify.com/pricing | Credit model makes a traffic spike a hard stop. Not recommended. |
| Hostinger (existing plan) | Already paid for. Can serve the `dist/` folder as plain files. | Usable fallback. No branch previews; deploys would be by upload or a Git hook. |

Cloudflare also offers Workers with static assets, which it now positions as the broader platform; its
docs state that static asset requests on Workers are free and that `_headers` files work there too.
Because this site is plain static files, moving between Pages and Workers later is a configuration change,
not a rebuild.

Cloudflare Zero Trust's free plan covers up to 50 users, so the Development site can be put behind a
sign-in (Cloudflare Access) at no cost if you do not want it publicly reachable. Development builds are
already marked `noindex` and their `robots.txt` blocks all crawlers.

## 4. Technical concerns

1. **Custom domain on Cloudflare means Cloudflare DNS.** To serve `nexwavecapital.net` (the apex) from
   Cloudflare, the domain's nameservers must move from Hostinger to Cloudflare (free). Every existing DNS
   record (email MX, verification TXT records, anything else on the domain) must be copied first. This is
   a one-time step that needs your go-ahead; see `PROJECT_STATUS.md`.
2. **Build-time environment.** Each environment builds with its own `SITE_URL` (canonical links, sitemap)
   and `DEPLOY_ENV` (`production` is the only indexable build). These are set in the host's dashboard,
   not committed.
3. **Content scale.** ~260 topics plus 19 strategy pages with 12 sections each is the real workload. The
   content schema, curriculum data and link checker are built so that adding a lesson is one MDX file and
   nothing else.
4. **Search index size.** Pagefind loads index fragments on demand, so search stays fast as content grows.
5. **No live data by design.** Any future "market today" feature must be optional and must not become a
   dependency of a lesson.

## 5. Legal and licensing concerns (not legal advice)

These are the points I would want a securities or media lawyer to confirm before the public launch.

1. **Education, not advice.** The site gives general education, never personalised recommendations, and
   does not sell anything. Keeping it that way (no signals, no "trade of the day", no paid tier) is what
   keeps it on the publisher side of the line in US rules on investment and commodity trading advice. The
   site carries an education-only notice on every page and a full disclaimer page.
2. **Futures and options content.** CFTC and NFA rules on commodity trading advice turn on personalised
   advice and compensation; neither exists here. The options pages link to the OCC's *Characteristics and
   Risks of Standardized Options* as the official risk document.
3. **No performance claims.** All examples use hypothetical numbers and are labelled as such.
4. **Trademarks.** Index and contract names (S&P 500, Nasdaq-100, E-mini, Micro E-mini and similar) are
   trademarks of their owners. The site uses them only to identify the products being taught (nominative
   use) and must never imply endorsement. A trademark notice belongs on the licensing page; one is there.
5. **Market data.** No exchange data is redistributed. Contract specifications are facts taken from the
   exchange's public pages, cited with the date they were checked.
6. **Third-party media.** Videos and podcasts will be embedded only through the publisher's official player
   (for example YouTube's embed), never re-hosted, and only from sources that allow embedding. Embeds will load
   on click, so no third-party request happens until the reader asks for it.
7. **Privacy.** No cookies, no analytics, no accounts, no external requests. The privacy page says so. If
   analytics are ever added, prefer a cookieless, self-hostable tool and update the page first.
8. **Content license (decision needed).** Original lessons are currently "All rights reserved". An open
   license such as CC BY-SA 4.0 or CC BY-NC-SA 4.0 would fit the "free university" mission and let teachers
   reuse material, but it cannot be withdrawn once granted. See the decision list in `PROJECT_STATUS.md`.
9. **Code license.** The repository is public with no license file, which legally means "all rights
   reserved" for the code too. Adding MIT would let others reuse the code; keeping it closed is also fine.
10. **Brand name.** Name searches below are not a trademark clearance. A USPTO search (and in other markets
    you care about) is worth doing before printing anything.

## 6. Three name and branding options

Names were checked on 2026-12-20 with web searches for existing trading or education brands. None of the
three showed a direct conflict; that is not a legal clearance.

### Option A: OpenFloor Academy (recommended; chosen by the product owner on 2026-12-20)

- **Idea:** the trading floor, opened to everyone. "Open" signals free and open; "Floor" is unmistakably
  markets without sounding like a broker.
- **Mark:** a rounded square with three rising bars and a floor line (built, see the header).
- **Palette:** cobalt blue for trust and structure, marigold as the single accent for calls to action;
  gains and losses keep their own green and red and are never used for branding.
- **Type:** Source Serif 4 for headings (the "university" voice), Inter for interface and numbers.
- **Voice:** a patient lecturer. Plain English, numbers first, never hype.

### Option B: OpenBell Academy

- **Idea:** the opening bell as the start of every learner's day.
- **Mark:** a bell drawn from a single stroke that doubles as a price line.
- **Palette:** deep green and brass.
- **Voice:** brisk and practical, morning-routine framing.
- **Watch-out:** "bell" imagery is heavily used by exchanges and financial media.

### Option C: Market Commons

- **Idea:** markets knowledge as a commons, shared and maintained by the community.
- **Mark:** an interlocking grid of squares (a commons, also a chart grid).
- **Palette:** slate and teal.
- **Voice:** civic, open-source, library-like. Fits best if lessons get an open license.

### About "NexWave Academy"

It would match the domain you own (`nexwavecapital.net`), but two problems: it is close to "NxtWave", an
established Indian ed-tech academy, and the word "Capital" in the domain can read as an investment firm,
which is the opposite of the independent, education-only positioning. If the academy keeps a different
name, it can still live on `nexwavecapital.net` as "an education project of NexWave Capital LLC", or on a
dedicated domain later.
