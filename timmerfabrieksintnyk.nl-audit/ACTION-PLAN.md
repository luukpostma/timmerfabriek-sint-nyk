# Action plan: timmerfabrieksintnyk.nl

Each item lists what it depends on, how to tell it failed, and a leading indicator to watch. Items marked **[owner]** need a fact or decision from the business. Items marked **[scope]** change code or routes, so under AGENTS.md they need your explicit go-ahead.

## Phase 1: Foundations (week 1)

| # | Action | Depends on / unblocks | Failure check | Leading indicator |
|---|---|---|---|---|
| 1 | Verify Google Search Console (Domain property) and Bing Webmaster Tools, submit `sitemap-index.xml`, and inspect the homepage and 3 product URLs | Unblocks all measurement: indexation, queries, links, CWV field data | After 14 days, GSC shows fewer than 20 of 22 URLs indexed, or the inspected URLs say "Discovered, not indexed" | GSC Pages report, indexed count |
| 2 | **[owner]** Confirm the phone number. The live site uses 06 83 41 85 27 (commit `7c810bc`), but `docs/BUSINESS-CONTEXT.md:175` says 06 10 47 88 36. Update the docs to match. | Blocks items 3 and 11 | Any listing ends up with a different number from the site | n/a |
| 3 | **[owner]** Create or claim a Google Business Profile with identical NAP. Choose the address or service-area setup and the primary category, using facts only. Then do the same in Bing Places and Apple Business Connect. | Depends on 2. Unblocks review links, `sameAs`, and replacing the review placeholder. | After 4 weeks, a branded search shows no knowledge panel or map result | Branded impressions in GSC, GBP views |
| 4 | **[owner]** In Cloudflare AI Crawl Control and WAF, decide on PerplexityBot (it currently gets 403) and Google-Extended (blocking it stops Gemini grounding). Make the WAF behaviour match robots.txt. | Affects AI search visibility | A PerplexityBot request still gets 403 after the change, or Cloudflare's bot analytics shows it blocked | Cloudflare AI Crawl Control dashboard |
| 5 | Clean up robots.txt: remove the repeated `User-agent: *` group from `public/robots.txt`. If item 4 allows it, set `Content-Signal: search=yes,ai-input=yes,ai-train=no` in the Cloudflare-managed block. | Depends on 4 | GSC robots.txt report shows errors | GSC robots.txt report |

## Phase 2: High-impact on-site fixes (weeks 2 to 3)

| # | Action | Depends on / unblocks | Failure check | Leading indicator |
|---|---|---|---|---|
| 6 | Give each product page its own FAQ items through `FaqSection` props, answered with confirmed facts only. **[owner]** Collect the real customer questions. | Raises each page's unique copy above about 50% | Pages still share more than 40% of their copy, or the FAQ is still off-topic | Per-page impressions in GSC |
| 7 | Internal links: add cross-links between related products (draairaam and draaikiepraam, deurkozijn and voordeur, binnendeurkozijn and binnendeur, schuifpui and vouwwand), links to `/beglazing/`, and links from products to the matching projects. Add breadcrumbs plus overview and product links to the project pages. | Helps 6 and 12 | The GSC Links report shows product pages with 3 or fewer internal links | GSC internal links |
| 8 | **[scope]** Schema: a sitewide `@graph` (Carpenter with `@id`, KvK `identifier`, confirmed `areaServed`, `description`, plus WebSite), and BreadcrumbList on nested pages. Paste-ready JSON-LD is in `findings/schema.md`. | `sameAs` waits for 3 | The Rich Results Test shows errors, or Search Console's breadcrumb report is empty after 4 weeks | GSC Enhancements: Breadcrumbs |
| 9 | **[scope]** Add Open Graph and Twitter Card tags in `BaseLayout.astro` (title, description, url, and an OG image that already exists) | none | The WhatsApp or LinkedIn link preview is still empty | Manual share test |
| 10 | **[owner]** Project pages: confirm or remove the "12 Juni, 2024" dates. Write them in Dutch format ("12 juni 2024"). Shorten the titles to about 60 characters and the descriptions to about 155. Update `CONTENT-STATUS.md`, which still mentions Lorem ipsum. | none | GSC shows rewritten titles or snippets | CTR on the project URLs |
| 11 | Quick technical wins: add `initial-scale=1` to the viewport, make the first card row on `/kozijnen/` eager, add `fetchpriority="high"` to eager hero images, add a sitemap `lastmod` with real dates, and preload the 2 critical fonts | none | A PageSpeed run with a key shows LCP above 2.5 s, or CLS above 0.1 on mobile | PageSpeed field and lab data once a key is available |
| 12 | Tone down the absolute production claims ("hele proces in eigen hand", "Elk kozijn ... in onze werkplaats") so they fit the confirmed fact that glass and parts are bought in. **[owner]** Clarify how glass is fitted on `/beglazing/`. | Lowers trust risk | n/a | n/a |
| 13 | **[scope]** Mobile CTA: make "Offerte aanvragen" reachable above the fold on category and contact pages, or with a sticky header. This needs a design decision, because AGENTS.md says not to invent UI. | none | n/a | Conversion events, once analytics exist |

## Phase 3: Content and authority (month 2)

| # | Action | Depends on / unblocks | Failure check | Leading indicator |
|---|---|---|---|---|
| 14 | **[owner]** Decide who owns "houten kozijnen friesland": build the planned page with genuinely unique content, or let the homepage own the term and update `KEYWORD-RESEARCH.md`. | Depends on 1 for query data | After 8 weeks the site has no impressions for the term | GSC query impressions |
| 15 | Expand the product pages with confirmed facts: what to send for a quote, what drives the price (no amounts), and that production and delivery is the normal route. Reposition `/schuifpuien/` around "op maat" + Friesland. Make the H1s carry the mapped keyword. | Depends on 6 and the owner's facts | Average position stays above 20 on the mapped terms after 8 weeks | GSC average position per page |
| 16 | **[owner]** Add more real project pages, each with a place, a product and its own photos | Local proof and internal links | n/a | Project page impressions |
| 17 | **[owner]** Collect citations and links: KvK, Telefoonboek, Gouden Gids, Cylex, Facebook, Instagram, LinkedIn, plus supplier and aannemer partner links and regional associations. Add `sameAs` once the profiles exist. | Depends on 2 and 3 | The GSC Links report shows no new referring domains after 8 weeks | Referring domains in the GSC Links report |
| 18 | **[owner]** Replace the hero review placeholder with real, linked Google reviews once the Business Profile has them. Add no rating schema until then. | Depends on 3 | n/a | GBP review count |

## Phase 4: Monitoring (ongoing)

- Run `/seo drift baseline https://timmerfabrieksintnyk.nl/` now, and `/seo drift compare` after each deploy.
- Add a PageSpeed API key to `~/.config/claude-seo/google-api.json` and re-run the performance checks to get measured CWV numbers.
- Review GSC indexed pages, branded impressions and top queries every month.
- Re-test AI crawler access after any change to the Cloudflare bot settings.
