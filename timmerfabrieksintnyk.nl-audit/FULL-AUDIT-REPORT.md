# SEO Audit: timmerfabrieksintnyk.nl

Audit date: 2026-11-28. Scope: all 22 URLs in the sitemap, which a link crawl confirmed is complete. Business type: **Local Service** (hybrid, close to a service-area business). The site is for a joinery workshop (timmerfabriek) in Sint Nicolaasga, Friesland.

Data tier: free sources only. There was no Google Search Console, GA4, CrUX, PageSpeed key, DataForSEO, Moz or Bing data, and no drift baseline. Core Web Vitals are estimates, not measurements. Per-category details are in `findings/`.

## Executive summary

**SEO Health Score: 69 / 100**

| Category | Weight | Score | Source |
|---|---|---|---|
| Technical SEO | 22% | 84 | findings/technical.md, sitemap.md |
| Content Quality | 23% | 58 | findings/content.md |
| On-Page SEO | 20% | 66 | findings/content.md |
| Schema / Structured Data | 10% | 52 | findings/schema.md |
| Performance (CWV) | 10% | 88 (estimate) | findings/performance.md |
| AI Search Readiness | 10% | 55 | findings/geo.md (53), agentic.md |
| Images | 5% | 90 | findings/images.md |

Supplementary scores, not part of the weighted total:
- Local SEO: 46/100 (Tier 0).
- SXO page scores: 36 to 57.
- Agent-UX heuristic: 96/100.
- Backlinks: not scored, too little data.

**What this means:** the technical base is strong. The site is static, fast, server-rendered, has clean canonicals and redirects, a correct sitemap and strong security headers. What holds it back is outside the code:
- The brand has no presence yet: no Business Profile, no citations, and no backlinks detected.
- The product pages are thin and share large blocks of copy.
- The only trust signal is an unverified review placeholder.

These gaps are expected for a domain registered in December 2025 under a trade name that started in February 2026.

### Top 5 issues

No issue was verified as Critical, meaning something that blocks indexing or causes a penalty. The most important ones:

1. **The brand doesn't show up in search** (High). Searches for "Timmerfabriek Sint Nyk" and "timmerfabriek sint nicolaasga" found no site, Business Profile or directory entry. A competing timmerfabriek in Sint Nicolaasga ranks for "timmerfabriek friesland". Without Search Console, it's unknown whether the site is indexed at all. Treat this as the first thing to check.
2. **No Google Business Profile, and no Maps or review links** (High). The local pack is the main local surface, and the site isn't in it.
3. **The phone number in the docs disagrees with the live site** (High, owner decision). The live site uses 06 83 41 85 27 everywhere. That was changed on purpose in commit `7c810bc` on 2026-08-25. But `docs/BUSINESS-CONTEXT.md:175` and `CONTENT-STATUS.md` still list 06 10 47 88 36 as definitive. Confirm the right number before filling in a Business Profile or any directory.
4. **The same kozijn FAQ appears on 19 pages** (High). Door, schuifpui, vouwwand and glazing pages answer kozijn questions. About 50% of each product page is shared copy, leaving 160 to 220 words of its own.
5. **AI crawler access doesn't match what robots.txt says** (High). Cloudflare returns 403 for PerplexityBot (and ClaudeBot and GPTBot) even though robots.txt allows PerplexityBot. The Content-Signal line declares no `ai-input`. The Google-Extended block also stops Gemini app grounding, not just training. These were tested with user-agent strings only, so confirm in the Cloudflare dashboard.

### Top 5 quick wins

1. Add `initial-scale=1` to the viewport meta (`src/layouts/BaseLayout.astro:58`).
2. Remove the repeated `User-agent: *` / `Allow: /` group from `public/robots.txt`. Cloudflare's managed block already starts with one.
3. Add `lastmod` to the sitemap through `serialize` in `astro.config.mjs`, using real per-page dates and not the build date.
4. Make the first row of product cards on `/kozijnen/` eager, and add `fetchpriority="high"` to the eager hero images on `/deuren/voordeuren/` and the project pages.
5. Fix the placeholder project dates ("12 Juni, 2024", before the business started) and shorten the project titles and descriptions, which are 68 to 69 and 190 to 193 characters long.

## Technical SEO (84)

**What works:**
- All 22 URLs return 200 over HTTP/2 in 0.13 to 0.8 s.
- Each page has a self-referencing canonical (apex, https, trailing slash), one H1, and a unique title and description.
- Redirects are single-hop: http to https and www to apex are 301; no-slash to slash is 307.
- Unknown URLs return a real 404.
- Security headers include HSTS, a hash-based CSP without `unsafe-inline`, X-Frame-Options DENY, nosniff, Referrer-Policy and Permissions-Policy.
- The sitemap index and child sitemap are valid, with exactly the 22 indexable URLs.

**Findings:**
- **Medium: robots.txt.** The live file combines Cloudflare's managed AI-bot block with the repo's `public/robots.txt`. That leaves two `User-agent: *` groups. Both are Allow, so there is no conflict, but it's untidy.
- **Medium: the live build is older than HEAD.** The live CSP `style-src-elem` hashes differ from `public/_headers` on HEAD (`28a2a73`, 2026-11-28). The latest commit isn't deployed. That's expected if you haven't deployed yet. After the next deploy, check that the live headers match.
- **Medium: no Open Graph or Twitter Card tags.** WhatsApp, Facebook and LinkedIn shares show no preview. Adding them changes `BaseLayout.astro` metadata, which needs your explicit scope under AGENTS.md.
- **Low: smaller issues.**
  - The viewport meta has no `initial-scale=1`.
  - The 404 page carries a `/404/` canonical and the business JSON-LD.
  - The slash redirects are 307 rather than 301.
- **Info: optional extras.** IndexNow, `security.txt` and `llms.txt` are absent. All are optional.

## Content Quality (58) and On-Page SEO (66)

**What works:**
- Claims stay within `BUSINESS-CONTEXT.md`:
  - Placement is always "in overleg".
  - Noord-Nederland is the primary area without being a hard limit.
  - "ruim 20 jaar vakervaring" is kept separate from the February 2026 start.
- The copy uses "u/uw" and has no em or en dashes.
- No filler or AI-pattern phrasing was found, and no Lorem ipsum remains.
- Titles and descriptions aren't templated (`templated_ratio 0.0`).
- `/voor-aannemers/` is the strongest page, with 536 words of its own copy.

**Findings (High):**
- **Review placeholder.** It's the only third-party trust signal on the site and is unverified. Keep it per the project rule, but don't reuse it or add rating schema. Link it to the real profile once one exists.
- **Thin project pages.** Each has 36 to 40 words of its own, with no breadcrumb and no link to the overview or the related product. `CONTENT-STATUS.md` still says they contain Lorem ipsum, which is out of date.
- **Shared FAQ and thin product pages.** See Top issue 4.
- **Weak internal linking.** Product pages link only to Home, their parent category and `/contact/`. There are no cross-links between related products (draairaam and draaikiepraam, deurkozijn and voordeur, binnendeurkozijn and binnendeur, schuifpui and vouwwand), none to `/beglazing/`, and none to the projects.

**Findings (Medium):**
- **Absolute production claims.** Lines like "het hele proces in eigen hand" and "Elk kozijn ... in onze werkplaats" go beyond the confirmed facts, since glass and some parts come from suppliers.
- **Glazing placement is unclear.** `/beglazing/` doesn't say who fits new glass into an existing frame, so it could read as standard placement. The owner needs to confirm how that works.
- **Generic H1s.** Product H1s are bare nouns ("Kozijnen", "Draaikiepraam") rather than the mapped keywords.
- **Thin overview page.** `/projecten/` has 27 words and uses "Projecten" as both H1 and H2.

**Cannibalisation:**
- No direct conflict on the main keywords.
- Some pages share H2s: deurkozijnen and voordeuren share "Afgestemd op uw entree".
- "houten kozijnen friesland" is mapped to `/houten-kozijnen-friesland/`, a page that doesn't exist. That needs an explicit decision.

## Schema (52)

**Current state:**
- Every page carries the same minimal `Carpenter` node with name, url, telephone, email and address. It is valid JSON-LD, and the NAP matches the visible content.
- There is no `@id`, BreadcrumbList or WebSite node.
- There is correctly no FAQPage, HowTo or AggregateRating markup.

**Recommended additions:**
- Add a sitewide `@graph` (Carpenter with `@id` plus WebSite) using confirmed facts only:
  - `identifier` with KvK 81150148
  - `areaServed` for the provinces listed in BUSINESS-CONTEXT
  - `description`
  - `addressRegion`
  - `logo`, once a stable, unhashed file exists
- Add BreadcrumbList on nested pages, which already show visible breadcrumbs.

The paste-ready JSON-LD is in `findings/schema.md`. Leave out openingHours, geo, priceRange, sameAs and ratings until each is confirmed.

## Performance (88, estimate)

No lab or field CWV run was possible:
- There is no CrUX or Google API key.
- Keyless PageSpeed hit its rate limit.
- The permission classifier blocked a local Lighthouse run.

**Measured with curl:**
- TTFB is 0.18 to 0.37 s, served from Cloudflare cache.
- HTML is 7 to 14 KB with brotli.
- CSS is 4 to 6.5 KB, and the JS is minimal.
- Hashed assets are cached with `immutable`.
- Every image has width and height.
- Visual testing measured CLS at 0.002 or less.

**Findings (Medium):**
- **Fonts.** Six woff2 files (about 83 KB) load with no preload. Preload the two critical fonts and trim the weights.
- **Large images.** The lazy full-bleed background images are 187 KB and 342 KB.
- **Possible lazy LCP image.** On `/kozijnen/` every product card is lazy, so the LCP image may be one of them.

**Findings (Low):**
- Web3Forms and hCaptcha could load when the form is first used instead of on page load.
- About 19 tiny SVG arrow `<img>` tags per page could be inlined.

**Verdict:** LCP, INP and CLS are likely Good but unverified. Re-run `pagespeed_check.py` with a PageSpeed API key.

## Images (90)

- All images are WebP with `srcset` and `sizes`. No raster image lacks dimensions.
- The homepage hero uses `fetchpriority="high"`.
- Alt text is descriptive Dutch on all content images.
- Decorative backgrounds and icons correctly have an empty alt plus `aria-hidden`.

**Findings (Low):**
- The largest fallback `src` files are 215 to 334 KB. Consider AVIF or a lower WebP quality.

**Findings (Info):**
- The `Achtedeuren` filename is a typo.
- `projecten-placeholder` is still a placeholder image.
- The alt text "Glazen vouwwand" uses a term the keyword research deliberately avoids.

## AI Search Readiness (55)

**Crawler access** (user-agent probes):
- **Can retrieve and cite:** Googlebot (which feeds AI Overviews and AI Mode), Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot and Claude-User all get through.
- **Training crawlers:** GPTBot, ClaudeBot, CCBot, Applebot-Extended and others are disallowed in robots.txt, which fits "be cited, not trained on".

**Gaps:**
- **High: PerplexityBot gets 403 from Cloudflare.** The responses also varied between probes. This is probably Cloudflare AI Crawl Control. Decide what you want, then align the WAF rules with robots.txt.
- **High: no `ai-input` in Content-Signal.** The file's own legend says `search=yes` excludes AI summaries. Consider `search=yes,ai-input=yes,ai-train=no`.
- **Owner decision: Google-Extended.** Blocking it also stops Gemini app and Vertex grounding, not just training.
- **High: thin entity data.** There is no `sameAs`, no Open Graph tags and no third-party brand mentions.
- **Medium: weak citable passages.** Product pages have no direct-answer opening paragraph.

**Agent readiness:**
- The accessibility tree is clean, with no unnamed interactive nodes.
- One contact form input may be missing a real `<label>`. Check it.
- llms.txt, Markdown delivery and WebMCP are absent. These are low-value opportunities for a brochure site.

## Local SEO (46, Tier 0)

**What works:**
- NAP is consistent across all 22 pages and the schema, and the KvK number is in the footer.
- The two project pages (Heerenveen and Noordwolde) are genuine local proof.
- No doorway or city pages exist, and none are recommended.

**Gaps:**
- No Google Business Profile, Bing Places or Apple Business Connect listing, and no Maps or review link anywhere.
- Opening hours or "op afspraak" wording is missing.
- Only two projects exist.

**Citation plan:**
- KvK
- Google Business Profile, Bing Places, Apple Business Connect
- Telefoonboek, Gouden Gids, Cylex, Foursquare
- Facebook, Instagram, LinkedIn
- Werkspot, only if you want leads from it

Before entering anything, confirm the phone number (Top issue 3).

## Backlinks (not scored)

- The domain isn't in the Common Crawl host graph (cc-main-2026-sep-oct-nov). That doesn't prove there are no backlinks, since Common Crawl is a sample.
- WHOIS shows the domain was created on 2025-12-10.
- **Next step:** use the Search Console Links report and Bing Webmaster Tools.
- **Realistic sources:**
  - Suppliers (timber, glass, hardware, coatings)
  - Aannemer and architect partners
  - Regional business associations
  - Local or trade press about the business launch or a notable project
- **Avoid:** bought links, PBNs and mass directory submissions.

## Search experience (SXO)

| Keyword | What ranks | Page type match |
|---|---|---|
| houten kozijnen friesland | 67% local pages with "Friesland" in the URL or title. The mapped page doesn't exist. | **High mismatch** |
| houten schuifpui | 89% webshops with configurators | **High mismatch** for the head term. Target "op maat" + Friesland instead, where no manufacturer ranks. |
| houten voordeur op maat, houten kozijnen op maat | A mix of webshops and deep manufacturer pages | Medium |
| timmerfabriek friesland, houten vouwwand, houten kozijnen voor aannemers | Same type as the site's pages | Aligned, but thin |

**Personas:**
- Weakest: the price-checking schuifpui buyer (47) and the self-builder who only wants delivery (52).
- Best served: the aannemer doing project work (71).
- Trust is the lowest sub-score for every persona.

## Visual / mobile

**What works:**
- No horizontal overflow at 375 or 1440 px.
- The H1 is visible above the fold.
- The mobile menu works.
- The homepage hero shows the value proposition and both CTAs above the fold.

**Findings:**
- **Medium:** on mobile, `/kozijnen/` and `/contact/` have no visible "Offerte aanvragen" above the fold. The first in-page CTA on `/kozijnen/` is at y=6700.
- **Medium:** the header isn't sticky.
- **Medium:** several tap targets are 18 to 28 px. They pass WCAG AA (24 px) but fall short of the 44 to 48 px guidance.
- **Low:** the WhatsApp button overlaps content.

Screenshots are in `screenshots/`. Chromium ran with its sandbox on.

## Limitations

- There is no Search Console data, so indexation, queries and links are unknown.
- Core Web Vitals are unmeasured.
- SERP checks used WebSearch, not a Frisian location, and saw no local pack or ranking positions.
- Bot access was tested by spoofing user-agent strings. Real crawler IPs may be treated differently.
