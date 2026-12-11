# Football guides for South Africans — 11 December 2026

## Purpose and scope

The new /en-za/football section helps a South African supporter find a
local broadcaster, identify a competition, understand a DStv account issue,
and plan a match. Its target is a useful viewing decision and a specific
support enquiry.

The release contains 100 original English guides and one navigable hub.
The three content collections are 25 country guides, 30 DStv guides, and
45 competition, club and match-day guides. These are new editorial
articles, not 100 additional languages or city-name substitutions.

## Keyword research and its limits

The accompanying football-keyword-map.csv maps each article to one
candidate primary query, its category and its official sources.
Queries are editorial candidates based on the observed search results,
official support questions and the site's existing subject coverage.
They must not be described as measured high-volume or low-difficulty
keywords.

Ahrefs keyword-volume and difficulty data could not be retrieved with the
available account allowance. No search-volume, difficulty, traffic
forecast or conversion estimate has been invented. The Windsor Search
Console connector was also unavailable under its account limit; Search
Console was inspected directly through the signed-in interface.

Country priorities combine the site's actual audience observations and
the South African diaspora's relevance to the subject. Historical
migration data are background, not a 2026 audience estimate.

## Editorial decisions

- Each guide answers a different viewing or troubleshooting question.
- Country guides distinguish Premier League, Champions League and local
  football rights rather than claiming that a single subscription covers
  every match.
- DStv availability is tied to the viewing country and subscription.
  Overseas guides link to official local broadcaster information.
- Current DStv material is used for the 2026 package changes and Showmax
  closure. Conflicting older device/stream FAQ answers are not treated
  as universal limits.
- No invented schedule, price, review, rating, licence or broadcast
  availability is presented.
- Official sources are linked visibly on every article. The date shown is
  the editorial source-review date, not an automatically refreshed date.
- The new section's support link asks for country, device, competition,
  teams, match date and a question. It does not collect credentials.
- This section uses an editorial shell without the trial checkout
  overlay. Existing commercial pages retain their existing behaviour.

## Technical implementation

- Static Next.js articles, one canonical English URL per guide.
- Other supported locale routes permanently redirect to the canonical
  English article. They do not claim to be translations.
- Unique titles and descriptions; visible answer, sections, checklist,
  sources and related links.
- Article and BreadcrumbList structured data reflect the visible page.
  The hub provides a CollectionPage and an ItemList.
- The main sitemap includes all 100 canonical articles and the hub.
  /football-sitemap.xml provides the same 101 URLs as a separately
  measurable submission.
- robots.txt declares both sitemaps. There is no global crawler-policy
  relaxation.
- Links from the blog, diaspora hub and shared footer make the section
  discoverable without search or JavaScript.
- The hub search is an enhancement; its article links are rendered in
  the initial HTML.
- The kickoff calculator interprets its input explicitly as South
  African time and uses the destination's date-specific time-zone rules.
  It does not invent a fixture.

## Verification commands

The package scripts resolve to the installed TypeScript, Next.js and
ESLint executables:

1. tsc --noEmit
2. next lint
3. next build
4. node scripts/check-football.mjs --built

The content check validates the exact article count, unique slugs,
titles, descriptions and primary queries, required sections and sources,
table structure, and meaningful article length. The built check inspects
the 101 prerendered pages, one H1 and canonical per page, indexability,
structured-data presence, page-attributed WhatsApp links and the
dedicated sitemap.

Publication checks must confirm the deployed commit, HTTP responses,
canonical metadata and sitemap before submitting to a search engine.

## Indexing language

A successful sitemap submission means the engine received the sitemap.
It is not proof that 100 pages have been crawled or indexed. Individual
URL inspection is used on a small sample; repeated submissions do not
force faster indexing. IndexNow acknowledgements are recorded separately
from Google Search Console.

## Primary reference points

- Google: https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
- Google: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Google: https://developers.google.com/search/docs/essentials/spam-policies
- DStv territories: https://www.dstv.com/en-za/help/faqs/services/dstv-app/which-countries-is-the-dstv-stream-app-available-in/
- Premier League rights: https://www.premierleague.com/en/news/3703577/premier-league-broadcast-deals-for-2025-2028/
- UEFA Champions League: https://www.uefa.com/uefachampionsleague/news/0253-0d82037aaedd-f371c464f919-1000--where-to-watch-the-uefa-champions-league-tv-broadcast-partners-streams/
- Statistics South Africa historical migration report: https://www.statssa.gov.za/publications/03-09-17/03-09-172023.pdf

The article JSON contains the specific source links used for each topic.
