# Performance audit: timmerfabrieksintnyk.nl (2026-11-28)

## Data quality and method (read first)
- **No field data (CrUX) available.** No Google API key. `crux_history.py` and `lcp_subparts.py` refused to run without a key.
- **PageSpeed Insights keyless quota was exhausted** (rate limit on all 5 URLs, mobile and desktop). Local Lighthouse via `npx -y` was blocked by the permission system. **No Lighthouse lab run exists, so LCP, INP, CLS and TBT are NOT measured.** They appear below only as code-based estimates, labelled "est.".
- Measured (lab, live site via curl from the audit machine, HTTP/2): TTFB, HTML/CSS/font/image transfer sizes, headers, resource hints, render-blocking resources, third-party scripts, markup analysis (`preload_check.py`, `render_page.py`).
- INP is the only interactivity metric used here. It cannot be measured without real interaction data. It is judged from the JS footprint instead.
- Re-run with a PSI key or in Chrome DevTools/Lighthouse before relying on the CWV verdicts.

## Score: 88/100 (estimate, architecture-based)
Static Astro on Cloudflare with brotli, HTTP/2, edge cache hits, tiny JS, local fonts and responsive WebP images. The deductions are for fonts without preload, the oversized JPEG-quality WebP hero and card images, and uncached HTML. This is not a Lighthouse score.

## Metrics per URL
Weights are transfer sizes (brotli) measured on the live site. The mobile image figure is the smallest `srcset` variant that fits a ~390px viewport, counting only eager images.

| URL | TTFB (lab, edge HIT) | HTML br / raw | CSS br (render-blocking) | JS | Fonts (woff2) | Eager image (mobile / desktop) | Third party | LCP element | CWV (est., not measured) |
|---|---|---|---|---|---|---|---|---|---|
| `/` | 0.37 s | 14.0 KB / 78.6 KB | 3 files, 6.5 KB | 4 inline modules, 0 external | 6 declared, ~83 KB total (DM Sans 4 and Space Grotesk 2 weights) | hero 37-60 KB (srcset 384 to 1152 w, default 160 KB) | Cloudflare beacon only | hero `.hero__image`, `fetchpriority=high`, eager | LCP good likely, CLS good likely, INP good likely |
| `/kozijnen/` | 0.18 s | 10.0 KB / 59.3 KB | 1 file, 3.9 KB | 3 inline | same | none eager. All card images are `loading=lazy` | Cloudflare beacon | likely the first product card or the H1. See finding 4 | likely good |
| `/deuren/voordeuren/` | 0.34 s | 9.2 KB / 52.4 KB | 1 file, 3.9 KB | 3 inline | same | Voordeur 34-71 KB (eager, no `fetchpriority`) | Cloudflare beacon | Voordeur image | likely good |
| `/projecten/houten-kozijn-met-dubbele-deur-noordwolde/` | 0.28 s | 7.7 KB / 43.2 KB | 1 file, 3.9 KB | 3 inline | same | project-2 48-140 KB (eager, no `fetchpriority`) | Cloudflare beacon | project-2 image | likely good |
| `/contact/` | 0.37 s | 7.1 KB / 33.0 KB | 2 files, 5.4 KB | 3 inline + web3forms `script.js` (async defer) | same | none | web3forms.com script, hCaptcha (loaded by the Web3Forms script), Cloudflare beacon | H1 or text | likely good |

Measured facts shared by all pages:
- CSS is tiny (about 4 to 6.5 KB brotli) and render-blocking. That is acceptable at this size.
- No external render-blocking JS. Every module script is inline (CSP-hashed).
- No `<link rel=preload>` on any page.
- Hashed assets in `/_astro/` are served `max-age=31556952, immutable`. HTML is `max-age=0, must-revalidate` with `cf-cache-status: HIT`.
- Image dimensions (`width`/`height`) are present on every `<img>`. The CLS risk from images is low.
- DOM size was not measured. The pages have many inline SVG `<img>` arrows (about 19 per page). That is a minor request and DOM cost.

## Page weight (homepage, all images, brotli, measured)
- Eager above-the-fold load, mobile: about 14 KB HTML + 6.5 KB CSS + 37-60 KB hero + fonts (~28-55 KB for the weights used above the fold) + SVGs. Roughly 120-150 KB. That is very light.
- Full homepage, desktop, all lazy images loaded: the default `src` of each card is 120-170 KB. Aannemer-hero is 342 KB and Overons is 187 KB. The estimated total is 1.5-2 MB, mostly lazy.

## Findings

### 1. [Medium] Fonts: 6 woff2 files (~83 KB), no preload, `font-display: swap`
- Evidence: `BaseLayout.*.css` declares DM Sans 400/500/600/700 and Space Grotesk 600/700. Each file is 12.8-14.3 KB. The HTML has zero `<link rel=preload>`. The CSS also lists `.woff` fallbacks. Browsers fetch only the woff2, so that part is harmless.
- Impact: the fonts are discovered only after CSS parse. With `swap` you get a font swap on text, so a CLS risk (likely small) and a delayed text LCP. For a text-based LCP such as `/contact/`, the font swap can be the LCP update.
- Fix: preload the 2 critical fonts (DM Sans 400 and Space Grotesk 700) with `crossorigin`. Drop the unused weights (merge 500 and 600 if the design allows). Consider `size-adjust` fallback metrics to remove the swap shift.

### 2. [Medium] Hero and card images are heavy for their render size
- Evidence: the homepage hero default `src` (1448 px) is 160 KB. The `srcset` tops out at 1152 w (108 KB). Card default `src` sizes: Voordeur 168 KB, Kozijnen 168 KB, Vastglaskozijn 160 KB. Project-2 is 140-177 KB. Aannemer-hero is 342 KB and the Overons background 187 KB (both lazy, in the lower part of the page).
- Impact: on mobile the browser should pick the 384-576 w variants (18-37 KB), which is good. The weak spot is desktop LCP and bandwidth on lower-end networks, and the full-bleed lazy backgrounds (170-340 KB, decorative, `alt=""`).
- Fix: lower the WebP quality (around 70-75), consider AVIF through Astro `format` options, and cap the 100vw background widths at 1024-1440 with a lower quality. Re-check the `sizes` values against the real layouts. The hero `sizes` already looks well tuned.

### 3. [Low-Medium] HTML is not browser-cached (`max-age=0, must-revalidate`)
- Evidence: all pages. The Cloudflare HIT and TTFB of 0.18-0.37 s are good (under the 0.8 s guideline).
- Impact: each repeat visit costs a revalidation round trip. This is acceptable for a static site with frequent deploys.
- Fix (optional): `s-maxage` on the Cloudflare edge for HTML with deploy-time purge, or leave as is. Do not give HTML a long browser TTL.

### 4. [Medium] `/kozijnen/` has no eager or prioritised image (all cards lazy)
- Evidence: the first product card `Vastglaskozijn` has `loading="lazy"` and no `fetchpriority`. The page has no eager images at all.
- Impact: if the first card is above the fold, as on desktop, the LCP element is lazy-loaded. That adds resource load delay. Verify with a real Lighthouse run.
- Fix: for a grid whose first row is visible on load, render the first card images with `loading="eager"` (the first 2-3 on desktop, the first 1 on mobile). Add `fetchpriority="high"` only to the most likely LCP image.

### 5. [Low] Detail page hero images lack `fetchpriority="high"`
- Evidence: `/deuren/voordeuren/` (Voordeur) and `/projecten/.../noordwolde/` (project-2) are `loading="eager"` but have no `fetchpriority`. The homepage hero does have `fetchpriority="high"`. `preload_check.py` scored the homepage 100/100.
- Impact: small. These images are discovered in the HTML early. The priority hint only helps when other resources compete.
- Fix: add `fetchpriority="high"` to the LCP image on each template.

### 6. [Low] Third parties and the contact page
- Evidence: `/contact/` loads `https://web3forms.com/client/script.js` (async defer), which brings in hCaptcha. A Cloudflare Web Analytics beacon (`static.cloudflareinsights.com`) appears inline on every page. The CSP allows both.
- Impact: not render-blocking. On the contact page hCaptcha adds frames and main-thread work, so INP and TBT can get worse after interaction. Not measured.
- Fix: load the Web3Forms and hCaptcha scripts only on first form interaction (focus or scroll into view), or add the `data-hcaptcha` render only when the form is near the viewport. Keep the CSP intact. Measure INP of the form submit with the Chrome DevTools Performance panel.

### 7. [Low] Many tiny SVG `<img>` icons (about 19 repeated `arrow-right-small.svg` per page)
- Evidence: the same 16 px SVG is repeated as `<img>`. The browser fetches it once. It adds markup weight and DOM nodes.
- Fix: inline it as an Astro SVG component with `currentColor`, which `AGENTS.md` already recommends.

### 8. [Info] Positive
- JS is limited to three small inline modules (menu, carousel, FAQ). That is low risk for INP and TBT.
- Brotli on all text assets, HTTP/2, `immutable` caching for hashed assets, `width`/`height` on all images, responsive `srcset` and `sizes`, `decoding=async`, local fonts (no Google Fonts requests).
- CSS split per route (3 files on `/`, 1 file elsewhere) and small.

## Core Web Vitals status
| Metric | Status |
|---|---|
| LCP | Not measured. Likely good on mobile (small hero variants, TTFB 0.18-0.37 s). Verify `/kozijnen/` (finding 4). |
| INP | Not measured (needs interaction or field data). Likely good: minimal JS. Check the contact form with hCaptcha. |
| CLS | Not measured. Likely good: image dimensions are set. The font swap is the remaining risk (finding 1). |
| TBT | Not measured. Likely very low (no external JS on content pages). |

## Prioritised recommendations
1. Run a real Lighthouse or PSI measurement with an API key to replace the estimates above (mobile and desktop, all 5 URLs).
2. Fix the `/kozijnen/` lazy first row (finding 4).
3. Preload the two key fonts and trim weights (finding 1).
4. Recompress the hero, card and background images, and consider AVIF (finding 2).
5. Defer hCaptcha and Web3Forms until the form is used (finding 6).
6. Add `fetchpriority="high"` to LCP images on the detail templates (finding 5).

## Structured findings (audit-data.json, Performance)
```json
{
  "category": "Performance",
  "score": 88,
  "score_basis": "estimate from live-site static analysis; no Lighthouse/PSI/CrUX data",
  "data_type": "lab (curl) plus code analysis; no field data",
  "findings": [
    {"id": "perf-fonts", "severity": "medium", "title": "6 woff2 fonts, no preload"},
    {"id": "perf-images", "severity": "medium", "title": "Heavy hero/card/background images"},
    {"id": "perf-kozijnen-lazy-lcp", "severity": "medium", "title": "/kozijnen/ first row lazy-loaded"},
    {"id": "perf-html-cache", "severity": "low", "title": "HTML max-age=0"},
    {"id": "perf-fetchpriority", "severity": "low", "title": "Missing fetchpriority on detail LCP images"},
    {"id": "perf-thirdparty-contact", "severity": "low", "title": "Web3Forms and hCaptcha on /contact/"},
    {"id": "perf-svg-icons", "severity": "low", "title": "Repeated SVG img icons"}
  ]
}
```
Browser sandbox: no page was rendered with a browser sandbox warning. `render_page.py` returned normally.
