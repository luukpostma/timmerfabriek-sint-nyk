# GEO / AI Search Readiness: timmerfabrieksintnyk.nl

Audit date: 2026-11-28. Scope: the 22 URLs in `urls.txt`, fetched with `render_page.py --mode never`. Every page is static SSR, so no Playwright render was needed and the browser sandbox question does not apply. Other checks: live robots.txt, edge responses per AI user agent (curl with each bot's UA string), llms.txt and RSL probes, and the sitemap. I also cross-checked repo source (`src/layouts/BaseLayout.astro`, `src/content/projects/*.md`, `public/robots.txt`) and `docs/BUSINESS-CONTEXT.md`.

## GEO Readiness Score: 53 / 100

| Dimension | Weight | Score | Weighted |
|---|---|---|---|
| Citability | 25% | 50 | 12.5 |
| Structural Readability | 20% | 68 | 13.6 |
| Multi-Modal Content | 15% | 40 | 6.0 |
| Authority & Brand Signals | 20% | 30 | 6.0 |
| Technical Accessibility | 20% | 72 | 14.4 |
| **Total** | | | **52.5 → 53** |

Platform estimates (directional only, not measured citation data):

| Platform | Score | Main driver |
|---|---|---|
| Google AI Overviews / AI Mode | 55 | Googlebot allowed, SSR HTML. Weak entity and local signals; GBP and reviews not linked. |
| ChatGPT Search | 50 | OAI-SearchBot and ChatGPT-User get 200. Thin passages, no third-party mentions. |
| Bing Copilot | 55 | Bingbot gets 200. Same entity weaknesses. |
| Perplexity | 25 | PerplexityBot gets **403 at the Cloudflare edge** even though robots.txt allows it. |
| Claude search | 50 | Claude-SearchBot and Claude-User get 200. ClaudeBot (training) is blocked, which is fine. |
| Gemini app / Vertex grounding | 35 | Google-Extended is disallowed, which also opts out of Gemini grounding (see C2). |

---

## 1. AI crawler access (robots.txt plus actual edge behaviour)

Live robots.txt is a Cloudflare-managed block followed by the repo's `public/robots.txt` (`User-agent: * / Allow: /` + Sitemap). The `*` group carries `Content-Signal: search=yes,ai-train=no,use=reference`. `ai-input` is **not set**.

Edge test: GET `/kozijnen/` with each bot's official UA string from a non-bot IP. A 403 here means a Cloudflare WAF/AI-bot rule matches the UA. The test cannot prove how verified bot IPs are treated, so confirm in Cloudflare > AI Crawl Control.

| Crawler | Governs | robots.txt | Edge (UA test) | Effect |
|---|---|---|---|---|
| OAI-SearchBot | ChatGPT Search index/citations | allowed (`*`) | 200 | Can be cited |
| ChatGPT-User | User-triggered fetches in ChatGPT | allowed | 200 | Can be cited |
| GPTBot | OpenAI **training** only | Disallow | 403 | Training opt-out; no effect on ChatGPT Search |
| Claude-SearchBot | Claude search citability | allowed | 200 | Can be cited |
| Claude-User | User-triggered fetches in Claude | allowed | 200 | Can be cited |
| ClaudeBot | Anthropic **training** | Disallow | 403 | Training opt-out; no effect on Claude search |
| anthropic-ai, Claude-Web | Legacy Anthropic UAs | Disallow | n/t | Harmless |
| PerplexityBot | Perplexity search index | allowed | **403** | **Blocked in practice; conflicts with intent** |
| Perplexity-User | User-triggered fetches | allowed | 200 | Live fetch works, but no index presence |
| Googlebot | Google Search **and** AI Overviews / AI Mode | allowed | 200 | AIO inclusion unaffected by Google-Extended |
| Google-Extended | Gemini/Vertex training **and grounding**, plus training of models behind Search gen-AI | Disallow | (token, not a UA) | Training opt-out, **and** no Gemini-app grounding citations |
| Google-CloudVertexBot | Vertex AI Agent crawls requested by site owners | Disallow | n/t | Harmless |
| GoogleOther | Google R&D / one-off crawls, not Search | Disallow | 200 (UA test) | Harmless |
| Bingbot | Bing index, Copilot, and part of ChatGPT's web results | allowed | 200 | Can be cited |
| Applebot | Siri / Spotlight / Safari suggestions | allowed | 200 | Discoverable |
| Applebot-Extended | Apple Intelligence **training** only | Disallow | (token) | Training opt-out; Siri/Spotlight unaffected |
| CCBot | Common Crawl (training corpora) | Disallow | n/t | Training opt-out |
| cohere-ai, MistralAI-Training, Bytespider, Diffbot, omgili | Training / data | Disallow | n/t | Consistent with ai-train=no |
| MistralAI-User | Le Chat user fetches | allowed | 200 | Can be cited |
| DuckAssistBot | DuckDuckGo AI answers | allowed | 200 | Can be cited |
| meta-externalagent | Meta training/indexing | Disallow | n/t | Opt-out; may reduce Meta AI answers |
| meta-externalfetcher | Meta user fetches | allowed | 200 | Can be cited |
| Amazonbot | Amazon training plus Alexa answers | Disallow | 403 | Opt-out; may reduce Alexa answers (low relevance) |
| Baiduspider, PetalBot | Baidu / Huawei Petal search | Disallow | n/t | Negligible for a Dutch local business |

### Does the policy match "be cited, not trained on"?

Mostly yes, with three gaps:

1. **PerplexityBot is 403'd at the edge** (finding C1). Robots.txt says yes, but Cloudflare says no.
2. **`ai-input` is not declared** (finding H1). Under the Content Signals definitions in the file itself, `search=yes` explicitly *excludes* AI-generated summaries. So the declared signals neither grant nor restrict use in AI answers, which is the one use the owner wants.
3. **Google-Extended blocks grounding as well as training** (finding C2). AI Overviews and AI Mode are unaffected because they follow Googlebot. But citations in the Gemini app and Vertex grounding are opted out. That trade-off is defensible, but it should be a deliberate choice.

---

## 2. llms.txt and RSL

| File | Status |
|---|---|
| `/llms.txt` | 404 (missing) |
| `/llms-full.txt` | 404 |
| `/license.xml`, `/.well-known/rsl.xml` (RSL 1.0) | 404 |

llms.txt is optional and has low impact. Google has said it does not use it, and no major AI search engine has confirmed it as a ranking or citation input. A short file is cheap and harmless (finding L1). RSL licensing is unnecessary for this site because the Content-Signal line already expresses the training reservation.

---

## 3. Findings

### Critical

**C1. PerplexityBot receives HTTP 403 despite robots.txt allowing it**
- Evidence: `curl -A "...PerplexityBot/1.0; +https://perplexity.ai/perplexitybot"` returns `403 text/plain, server: cloudflare` on `/` and `/kozijnen/`. Perplexity-User, OAI-SearchBot, Claude-SearchBot, Bingbot and Googlebot all get 200 with the same method. The block comes from a Cloudflare bot/WAF rule (AI Crawl Control or "Block AI bots"), not from robots.txt.
- Impact: Perplexity cannot build an index entry for the site, so Perplexity answers will rarely cite it. This contradicts the "be cited" intent.
- Fix: In Cloudflare dashboard > AI Crawl Control (or Security > Bots), set PerplexityBot to Allow, or turn off "Block AI bots" and rely on the managed robots.txt. Then re-test with the PerplexityBot UA. Also check Security > Events for 403s on Perplexity IP ranges. Effort: 10 minutes, no code.

**C2. Decide on Google-Extended deliberately (grounding vs training)**
- Evidence: `User-agent: Google-Extended / Disallow: /`.
- Impact: This does **not** affect Google Search, AI Overviews or AI Mode, which follow Googlebot. It **does** opt the site out of Gemini app and Vertex AI grounding, and out of training for the models behind Search gen-AI features. If being cited in the Gemini app matters, this works against the stated intent. If no training of any kind is the priority, keep it.
- Fix: Owner decision. Either keep it and document the trade-off, or remove the Google-Extended line in Cloudflare's managed robots settings. Severity is Critical only because it is a policy-intent mismatch, not a bug. Effort: 5 minutes.

### High

**H1. Content-Signal lacks `ai-input=yes`**
- Evidence: `Content-Signal: search=yes,ai-train=no,use=reference`. The file's own legend says `search` "does not include providing AI-generated search summaries" and defines `ai-input` as RAG/grounding for AI answers.
- Fix: Use `search=yes,ai-input=yes,ai-train=no` (keep `use=reference` if Cloudflare offers it), set via Cloudflare's managed robots.txt / Content Signals setting. This states "cite me, don't train on me" explicitly. Effort: 5 minutes.

**H2. Entity data is minimal: Carpenter schema has no sameAs, geo, areaServed, logo or identifier**
- Evidence: The only JSON-LD on every page is `{"@type":"Carpenter","name","url","telephone":"+31683418527","email","address"}`. There are no `og:*` / `twitter:*` meta tags on any page. The only outbound links are `wa.me`, `tel:` and `mailto:`: no Google Business Profile, LinkedIn, Facebook or Instagram profile.
- Impact: AI systems resolve local businesses by matching an entity across sources. A brand that started in February 2026, with no sameAs links and no profiles, is hard to disambiguate (for example from VDW Kozijnen, or other "Sint Nyk" businesses).
- Fix (confirmed facts only): extend the schema in `BaseLayout.astro` with `logo`, `image`, `geo` (coordinates of Bovenkuier 38), `areaServed` (Friesland, Groningen, Drenthe, Flevoland, which BUSINESS-CONTEXT confirms), and an `identifier` PropertyValue for KvK 81150148. Add `sameAs` **only** for profiles that actually exist (GBP/Maps URL, LinkedIn company page). Add `og:title`/`og:description`/`og:image`. Do **not** add `aggregateRating`, because the hero review data is unverified. Effort: 1-2 hours.

**H3. No third-party brand presence detected**
- Evidence: nl.wikipedia API search for "Timmerfabriek Sint Nyk" returned 0 hits. Bing and DuckDuckGo queries for the exact brand returned no relevant results through this tooling, so this is inconclusive and needs a manual check. No YouTube, Reddit or LinkedIn links on the site.
- Impact: Third-party mentions (YouTube correlates most strongly, followed by Reddit and directories) drive AI citation far more than backlinks. A new trading name with zero mentions will rarely be named in AI answers for queries like "timmerfabriek Friesland".
- Fix: Claim and complete the Google Business Profile with the same NAP. Create a LinkedIn company page. List the business in Dutch directories (Werkspot is optional; KvK listing, Bedrijvenpagina, local Sint Nicolaasga / De Fryske Marren business directories). Short YouTube workshop videos (production, spray shop, vouwwand with loopdeur) are the strongest mention signal and fit the confirmed facts. Do not write Wikipedia content about the business; it would not meet notability. Effort: ongoing, about 1 day of setup.

**H4. Shared FAQ block is duplicated on 19 of 22 pages and is kozijn-centric**
- Evidence: The same six FAQ items ("Maken jullie houten kozijnen volledig op maat?", "Plaatsen jullie de kozijnen ook?", and so on) appear on every product page, including `/deuren/voordeuren/`, `/beglazing/` and `/vouwwanden/`. The levertijd answer is a non-answer ("verschilt per project").
- Impact: The same passages on 19 URLs dilute which page owns the answer, and door and glazing pages have no page-specific Q&A to be cited for.
- Fix: Use `FaqSection` props (already supported per AGENTS.md) to give each product page 3-4 page-specific questions answered from **confirmed** facts. Examples: beglazing ("Kan ik alleen nieuw glas laten plaatsen in mijn bestaande kozijn?" Yes, standalone glazing is confirmed, glass is ordered to size from a supplier, placement in consultation). Vouwwanden ("Kan een vouwwand een loopdeur hebben?" Yes, confirmed). Deuren ("Worden deuren afgewerkt geleverd?" Spray finishing in the own spray shop is confirmed). Keep the generic block on the homepage only. Effort: half a day of copy, owner check.

### Medium

**M1. Product passages are too thin to be quoted on their own**
- Evidence: Extracted main text is 200-280 words per product page, mostly 15-30 word cards ("Isolatie: Houten kozijnen isoleren van nature goed..."). H2s are generic ("Afgestemd op uw gevel", "Waarom een draairaam?"). There are no definitional opening answers.
- Fix: Add one direct-answer paragraph of 40-60 words under the H1/first H2 of each product page, answering "Wat is een draaikiepraam / wanneer kiest u ...". Use general product knowledge only, without invented specifications, U-values or lead times. Consider rewording one H2 as a question ("Wanneer kiest u een vast glas kozijn?"). Effort: 1 day for 14 pages.

**M2. Project pages are thin and carry an unverified 2024 date**
- Evidence: Both project pages have about 40 words of unique text. The frontmatter `date: 2024-06-12` is rendered as "12 Juni, 2024" on the homepage and `/projecten/`. The trading name started in February 2026, and `docs/CONTENT-STATUS.md` marks the project content as not yet approved.
- Impact: Projects are the best first-party evidence source for local AI answers ("houten kozijn Noordwolde"), but they currently carry almost no extractable facts. The 2024 date may also read as a contradiction to readers and models.
- Fix: Once the owner supplies real facts (product type, wood or finish if confirmed, delivery only vs placement, region), expand each to 150-250 words. Verify or remove the date. Never invent project details. Effort: depends on the owner.

**M3. NAP drift between the docs and the live site**
- Evidence: The live site (Footer, ContactSection, privacyverklaring, WhatsApp link, JSON-LD) consistently uses **06 83 41 85 27 / +31683418527**, set in commit `7c810bc "Update phone number to 06 83 41 85 27"`. `docs/BUSINESS-CONTEXT.md` still lists **06 10 47 88 36** as "definitive".
- Impact: On-site NAP is consistent, which is good. The risk is that someone uses the stale doc to fill in GBP or directory listings, which would create a cross-web NAP conflict that hurts entity resolution.
- Fix: Have the owner confirm the current number, then update BUSINESS-CONTEXT.md and make sure GBP and all directories use the exact same NAP. Effort: 15 minutes.

**M4. No freshness signals**
- Evidence: The sitemap has no `<lastmod>`. Pages have no visible or machine-readable modified dates. The only dates are the 2024 project dates. (`render_page.py` reports `publication_date: 2026-01-01` for most pages; that looks like a heuristic fallback, since no such date is present in the HTML.)
- Fix: Enable `lastmod` in `@astrojs/sitemap` (serialize with the build date or git date). This is low effort and helps Bing/Copilot and IndexNow. Effort: 30 minutes.

### Low

**L1. No llms.txt.** This is optional. If added, keep it to about 20 lines: business summary in confirmed wording, NAP, the main product URLs, `/voor-aannemers/`, `/over-ons/`. Effort: 20 minutes. Expect little or no measurable impact.

**L2. Multi-modal: no video, tables or og:image.** Images have descriptive Dutch alt text, but there are 20 decorative empty-alt images per page (icons, which is correct). A simple comparison table on `/kozijnen/` (vast glas / draairaam / draaikiepraam / deurkozijn: opening, ventilation, typical use) would be highly extractable without needing new claims. Effort: 2 hours.

**L3. Duplicate `User-agent: *` groups** (Cloudflare block plus repo `public/robots.txt`). RFC 9309 merges them, so this is harmless, but it is untidy. Leave as is or drop the repo duplicate once Cloudflare manages the file.

**L4. Absolute production wording.** The shared AboutSection says "houden we het hele proces in eigen hand", and the homepage says "maken we ieder kozijn, iedere deur en schuifpui". BUSINESS-CONTEXT warns against 100%-in-house claims because components are sometimes sourced from other timmerfabrieken. AI systems quote such lines verbatim. Consider "een groot deel van het productieproces vindt plaats in onze eigen werkplaats". This is a copy and accuracy note, not a ranking factor.

---

## 4. Strengths
- Fully static SSR (Astro). All content is in the raw HTML with no JS dependency, so every allowed AI fetcher sees the full page.
- Clean H1 > H2 > H3 hierarchy, FAQ questions as H3 headings with direct "Ja. ..." answers, and HTML lists for process steps.
- Consistent on-site NAP across footer, contact, privacy page and schema.
- Training opt-out is implemented correctly per bot token (GPTBot, ClaudeBot, CCBot, Applebot-Extended, Google-Extended, and others), while search and user fetchers for OpenAI, Anthropic, Bing, Google, Apple, DuckDuckGo and Mistral remain open.
- Copy is factual and avoids invented claims, which helps trust when quoted.

## 5. Top 5 highest-impact changes

| # | Change | Impact | Effort |
|---|---|---|---|
| 1 | Unblock PerplexityBot in Cloudflare AI Crawl Control (C1) | High (Perplexity goes from no index access to indexable) | 10 min |
| 2 | Add `ai-input=yes` to Content-Signal; decide on Google-Extended (H1, C2) | High (policy matches intent) | 15 min |
| 3 | Claim/complete GBP, LinkedIn page, directories with identical NAP; fix doc NAP drift (H3, M3) | High (entity resolution, local AI answers) | 1 day |
| 4 | Enrich Carpenter schema (logo, geo, areaServed, KvK identifier, real sameAs) + OG tags (H2) | Medium-High | 1-2 h |
| 5 | Page-specific FAQs and 40-60 word direct-answer intros on product pages, from confirmed facts only (H4, M1) | Medium-High (citable passages) | 1-1.5 days |

## 6. Structured findings (audit-data.json, category "AI Search Readiness")

```json
{
  "category": "AI Search Readiness",
  "score": 53,
  "dimensions": {"citability": 50, "structural_readability": 68, "multi_modal": 40, "authority_brand": 30, "technical_accessibility": 72},
  "platform_scores": {"google_aio": 55, "chatgpt_search": 50, "bing_copilot": 55, "perplexity": 25, "claude_search": 50, "gemini_app": 35},
  "llms_txt": "missing",
  "rsl": "missing",
  "findings": [
    {"id": "GEO-C1", "severity": "critical", "title": "PerplexityBot 403 at Cloudflare edge despite robots.txt allow", "evidence": "PerplexityBot UA -> 403 text/plain server: cloudflare; OAI-SearchBot/Claude-SearchBot/Bingbot -> 200", "fix": "Allow PerplexityBot in Cloudflare AI Crawl Control / disable Block AI bots rule"},
    {"id": "GEO-C2", "severity": "critical", "title": "Google-Extended disallow also opts out of Gemini grounding", "evidence": "User-agent: Google-Extended Disallow: /", "fix": "Owner decision: keep (training priority) or allow (Gemini citations); AIO unaffected"},
    {"id": "GEO-H1", "severity": "high", "title": "Content-Signal missing ai-input=yes", "evidence": "Content-Signal: search=yes,ai-train=no,use=reference", "fix": "search=yes,ai-input=yes,ai-train=no"},
    {"id": "GEO-H2", "severity": "high", "title": "Minimal entity schema, no sameAs/OG tags", "evidence": "Carpenter JSON-LD with name/url/telephone/email/address only; no og:* meta", "fix": "Add logo, image, geo, areaServed, KvK identifier, real sameAs, OG tags; no aggregateRating"},
    {"id": "GEO-H3", "severity": "high", "title": "No third-party brand mentions detected", "evidence": "Wikipedia 0 hits; no social/GBP links on site", "fix": "GBP, LinkedIn, directories, YouTube workshop videos with consistent NAP"},
    {"id": "GEO-H4", "severity": "high", "title": "Same 6 kozijn FAQ items on 19 pages", "evidence": "Identical FAQ H3s on all product pages incl. deuren/beglazing/vouwwanden", "fix": "Page-specific FAQ via FaqSection props using confirmed facts"},
    {"id": "GEO-M1", "severity": "medium", "title": "Thin product passages, no direct-answer intros", "evidence": "200-280 extracted words per product page", "fix": "40-60 word definitional intro per page, optional question H2"},
    {"id": "GEO-M2", "severity": "medium", "title": "Project pages thin, unverified 2024-06-12 date", "evidence": "~40 unique words; date predates Feb 2026 trading name", "fix": "Expand with owner-supplied facts; verify or remove date"},
    {"id": "GEO-M3", "severity": "medium", "title": "Phone in BUSINESS-CONTEXT.md differs from live site", "evidence": "Site +31683418527 (commit 7c810bc) vs doc +31610478836", "fix": "Confirm with owner, update doc, align GBP/directories"},
    {"id": "GEO-M4", "severity": "medium", "title": "No lastmod / freshness signals", "evidence": "sitemap-0.xml has no lastmod", "fix": "Enable lastmod in @astrojs/sitemap"},
    {"id": "GEO-L1", "severity": "low", "title": "llms.txt missing", "evidence": "/llms.txt 404", "fix": "Optional short llms.txt; Google ignores it"},
    {"id": "GEO-L2", "severity": "low", "title": "No video/tables/og:image", "evidence": "0 video, 0 table elements", "fix": "Comparison table on /kozijnen/, workshop video"},
    {"id": "GEO-L3", "severity": "low", "title": "Duplicate User-agent: * groups", "evidence": "Cloudflare block + public/robots.txt", "fix": "Optional cleanup"},
    {"id": "GEO-L4", "severity": "low", "title": "Absolute in-house production wording", "evidence": "'houden we het hele proces in eigen hand'", "fix": "Soften per BUSINESS-CONTEXT nuance"}
  ]
}
```
