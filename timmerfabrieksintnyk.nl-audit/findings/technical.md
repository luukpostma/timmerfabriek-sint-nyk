# Technical SEO findings: timmerfabrieksintnyk.nl (2026-11-28)

**Technical score: 84/100**

| Category | Status |
|---|---|
| Crawlability | Pass, with notes |
| Indexability | Pass |
| Security | Pass (HSTS and CSP are strong; two small gaps) |
| URL structure and redirects | Pass |
| Mobile | Pass (viewport tag is minimal) |
| Core Web Vitals (source inspection) | Pass, one low-risk note |
| Structured data | Minimal |
| Rendering | Pass (static HTML, no JS needed) |
| IndexNow | Not implemented |

## What works
- All 22 URLs in urls.txt return 200 over HTTP/2. Response times are 0.13 to 0.8 s and pages are 33 to 79 KB. Content is static HTML, so there is no CSR/SPA risk.
- Every page has a self-referencing canonical with a trailing slash. It points to the apex https host. Each page has one H1 and a unique title and meta description. None carries a robots meta tag, so all are indexable.
- The sitemap is valid: `/sitemap-index.xml` returns 200, is declared in robots.txt, and links `sitemap-0.xml` with 22 URLs. The 404 page is excluded.
- Redirects are single-hop and correct:
  - http to https: 301
  - www to apex: 301
  - no trailing slash to slash: 307
  - `//path` to `/path`: 307
  - `/index.html` to `/`: 307
- Unknown URLs return a real 404 status with a custom Dutch 404 page, so there are no soft 404s. Case-variant URLs such as `/Over-Ons/` also return 404.
- Security headers are present:
  - HSTS: max-age 1 year, includeSubDomains
  - CSP: hash-based, with no unsafe-inline, plus frame-ancestors 'none', object-src 'none', and upgrade-insecure-requests
  - X-Frame-Options: DENY
  - X-Content-Type-Options: nosniff
  - Referrer-Policy: strict-origin-when-cross-origin
  - Permissions-Policy
- `/_astro/*` assets are served with immutable, 1-year cache headers.
- Decorative images use `alt=""` with `aria-hidden`. Below-the-fold images use lazy loading, and `width` and `height` are set, which keeps CLS low.

## Findings

### Medium
1. **Crawlability: robots.txt has two `User-agent: *` groups, and the first carries a Content-Signal.**
   - Evidence: the Cloudflare managed block has `User-agent: *` with `Content-Signal: search=yes,ai-train=no,use=reference` and `Allow: /`. After the managed block, the repo's own `User-agent: *` / `Allow: /` appears again.
   - Effect: Google merges same-agent groups, and both say Allow, so there is no crawl conflict. The duplicate group is untidy, and the `Content-Signal` line can trip strict parsers.
   - The managed block disallows the training bots, including GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended, Bytespider, Amazonbot, meta-externalagent, anthropic-ai, Claude-Web and cohere-ai. It also disallows Baiduspider, PetalBot, GoogleOther and SemrushBot-SWA.
   - Not blocked: Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot and Claude-SearchBot. Google, Bing and AI-search visibility are therefore intact.
   - Fix: this is a policy decision, not a bug.
     - The block is injected by Cloudflare, not by `public/robots.txt`. Turn it off under Cloudflare dashboard > Security > Bots > "Manage robots.txt" if you do not want it.
     - If you keep it, delete the redundant `User-agent: *` / `Allow: /` pair from `public/robots.txt`. Keep only the Sitemap line, or leave it as is.
     - Blocking Google-Extended and Applebot-Extended opts out of Gemini and Apple AI training only. It does not affect Search rankings.
     - Baiduspider and PetalBot are irrelevant for a Dutch local site, so blocking them is harmless.
2. **Deployed CSP hashes differ from the repo's `public/_headers`.**
   - Evidence: the live `style-src-elem` and `script-src` hash lists differ from `public/_headers` line 2. The live site is serving an older build than HEAD ("Verbeter contrast en tokens na Impeccable-audit"), or the other way round.
   - Effect: the current commit has not been deployed. If the repo's hashes do not match the new build output, inline styles could be blocked after deploy.
   - Fix: run `npm run validate` before `npm run deploy`, then re-check the live headers. The user must approve any deploy.
3. **No Open Graph or Twitter Card tags on any page.**
   - Evidence: no `og:*` or `twitter:*` meta tags on `/`, `/over-ons/`, `/deuren/voordeuren/` or the 404 page. `src/layouts/BaseLayout.astro` (around lines 58 to 70) emits only the viewport, canonical, title, description and JSON-LD.
   - Effect: poor link previews on WhatsApp, Facebook and LinkedIn. This matters for a local business where links are shared. It does not affect rankings.
   - Fix: add `og:title`, `og:description`, `og:url`, `og:type`, `og:locale=nl_NL`, `og:image` (1200x630) and `twitter:card`. Source them from the existing props. This is a new-metadata change, so it needs explicit approval under AGENTS.md.

### Low
4. **Redirects are 307 (temporary) for slash normalisation and `/index.html`.**
   - Evidence: `curl -I /over-ons` returns 307. Google treats this as a temporary redirect, but it is rare in practice because internal links already use trailing slashes.
   - Fix: optional. Cloudflare Workers Static Assets issues 307 by default. Keep internal links on the slashed form. No action is required.
5. **Viewport meta is `width=device-width` only (`BaseLayout.astro:58`).**
   - Fix: use `width=device-width, initial-scale=1`. This is harmless and the usual standard.
6. **404 page canonical and structured data.**
   - Evidence: `/nope/` returns 404 but carries `<link rel="canonical" href=".../404/">`, the Carpenter JSON-LD and a description. There is no noindex, and none is needed because of the 404 status.
   - Fix: optional. Skip the canonical on the 404 template, or add `noindex`.
7. **Structured data is minimal.**
   - Evidence: the same Carpenter/PostalAddress block (name, url, telephone, email, address) is on every page.
   - Missing: BreadcrumbList on nested pages, FAQPage/Product/Service on product pages, and geo/openingHours/areaServed. Do not add unverified review or rating data.
   - The homepage shows placeholder review data, so keep AggregateRating out of schema until it is verified.
   - Fix: add BreadcrumbList on nested routes. Add `@id` and `logo`, and make `sameAs` and `areaServed` consistent with BUSINESS-CONTEXT facts. This needs explicit approval.
8. **Homepage LCP hint.**
   - Evidence: the homepage has one `fetchpriority` and no `<link rel=preload>`. Hero lazy-loading looks correct, because only below-fold images are lazy. The homepage ships 3 CSS files and 6 scripts, with most CSS inlined.
   - Risk: low. Confirm with PageSpeed Insights or CrUX, since no field data was gathered here.

### Info
9. **IndexNow is not implemented.** `/<key>.txt` is absent. This is optional for a 22-page site. Google ignores IndexNow, and Bing, Yandex and Naver are minor for Dutch local search. Cloudflare offers a "Crawler Hints" toggle that does this for you.
10. `/llms.txt` and `/.well-known/security.txt` return 404. Both are optional.
11. The sitemap has no `<lastmod>`. The `@astrojs/sitemap` integration in `astro.config.mjs` can be given a `lastmod`. Google ignores priority and changefreq anyway.
12. Hreflang is not needed, because the site is single-language Dutch (`<html lang="nl">`).
13. No HSTS `preload` directive. It is optional, and only worth adding after the domain is submitted to hstspreload.org.
14. Cache-Control on HTML is `max-age=0, must-revalidate` (Cloudflare edge HIT). That is acceptable.

## Per-URL status (all 22)
All return 200, have a self canonical, one H1, and one JSON-LD block, and carry no noindex. The set is `/`, `/beglazing/`, `/contact/`, `/deuren/` (and 4 child pages), `/kozijnen/` (and 5 child pages), `/over-ons/`, `/privacyverklaring/`, `/projecten/` (and 2 project pages), `/schuifpuien/`, `/voor-aannemers/` and `/vouwwanden/`.
Titles are unique. The homepage title reads "Timmerfabriek Friesland voor houten maatwerk | Sint Nyk". Meta descriptions run from 115 to 159 characters.

Browser sandbox: the page was fetched with curl and not rendered, so there is no sandbox warning to report.
