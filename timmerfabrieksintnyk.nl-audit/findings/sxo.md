# SXO Findings: timmerfabrieksintnyk.nl

Audit date: 2026-11-28
Scope: `/`, `/kozijnen/`, `/deuren/`, `/deuren/voordeuren/`, `/schuifpuien/`, `/vouwwanden/`, `/voor-aannemers/`
Method: Playwright render (`render_page.py --mode always`, Chromium sandbox active, all pages HTTP 200, no SPA shell) + `parse_html.py`; SERP backwards analysis via WebSearch (NL results) plus WebFetch spot checks of 4 ranking competitor pages. Keyword ownership from `docs/KEYWORD-RESEARCH.md` §11 and `docs/site-structure.md`. Claims checked against `docs/BUSINESS-CONTEXT.md`.

> The score in this file is the **SXO Gap Score** (search experience fit against the SERP). It is separate from, and not comparable to, the SEO Health Score.

---

## 1. Headline finding (lead)

**The site's page types are mostly right, but it is missing two things the SERP demands: a Friesland-local page format for the local money terms, and depth and proof on the product pages. Its own brand does not show up in search yet.**

| Keyword (owner URL) | SERP dominant type (confidence) | Target page type | Mismatch |
|---|---|---|---|
| houten kozijnen friesland (mapped to non-existent `/houten-kozijnen-friesland/`; in practice `/` and `/kozijnen/`) | Local landing page "[product] Friesland" or local-manufacturer homepage (6/9, 67%) | Homepage (generic Friesland) / category hub without local signal | **HIGH** |
| houten schuifpui (`/schuifpuien/`) | E-commerce category with configurator + "vanaf" prices (8/9, 89%) | Short made-to-measure product page, 1 image | **HIGH** (head term); MEDIUM for "op maat" longtail |
| houten voordeur op maat (`/deuren/voordeuren/`) | Mixed: webshop/retail category with prices (5/9, 55%) + deep manufacturer product pages (specs, gallery, FAQ, reviews) | Short product page, 1 image, no specs | **MEDIUM** |
| houten kozijnen op maat (`/kozijnen/`) | Split: configurator webshops (5/10) vs manufacturer category pages (5/10) | Category hub, H1 "Kozijnen" | **MEDIUM** |
| timmerfabriek friesland (`/`) | Local timmerfabriek homepage or service page (6/9, 67%), directories (2/9) | Local manufacturer homepage | **ALIGNED** (type), but authority/entity gap |
| houten vouwwand (op maat) (`/vouwwanden/`) | Manufacturer product/service pages with specs and price ranges (8/9, 89%) | Manufacturer product page | **ALIGNED** (type), depth gap |
| houten kozijnen voor aannemers (`/voor-aannemers/`) | B2B timmerfabriek homepage or service page (10/10) | B2B landing page | **ALIGNED** (type), proof gap |

**Brand/entity signal:** searches for `"Timmerfabriek Sint Nyk"` and `timmerfabriek sint nicolaasga` returned **no result from the site, a directory or a Google Business Profile**. For the local query, the SERP shows directories (Werkspot, Trustoo, D&B) and another Sint Nicolaasga timmerfabriek (Dijemago, Molenkap 3, active since 1997) ranks for "timmerfabriek friesland". The trading name has existed only since February 2026, so this is expected. Still, it is the single biggest reason the aligned pages do not rank: Google has no entity to connect them to.

---

## 2. SERP backwards analysis per keyword

Classification follows `page-type-taxonomy.md`. "Mfr" = manufacturer or timmerfabriek.

### 2.1 houten kozijnen friesland
| # | Result | Type | Notes |
|---|---|---|---|
| 1 | houkesloot.nl/houten-kozijnen | Service (mfr category) | Factory in Sneek, about 200 words, KOMO/NBVT/Hout100% logos, no photos |
| 2 | koopmanskozijnenfriesland.nl | Local (B2B wholesaler homepage) | Region in brand name |
| 3 | doehetzelfzuiderveld.nl/houten-kozijnen-friesland/ | **Local landing page** | Region in URL and title |
| 4 | deluxkozijnen.nl/houten-kozijnen-de-fryske-marren/ | **Local landing page** (municipality level) | Targets De Fryske Marren, the municipality of Sint Nicolaasga |
| 5 | kampmanbv.nl/kozijnen-friesland/ | **Local landing page** | Price per m2 cited in SERP |
| 6 | vanderwalkozijnen.nl | Local mfr homepage | Title "de timmerfabriek in Friesland", "seriematig als enkele stuks" |
| 7 | dekozijnenman.frl | E-commerce | Friese TLD |
| 8 | kerssens-montage.nl/kozijnen-friesland/ | **Local landing page** | Installation-led |
| 9 | willieshout.com/ramen-deuren-en-kozijnen/ | Service | "50 tot 75 jaar" lifespan claim |

Consensus: local intent 67% (4 dedicated "[product] friesland" URLs plus 2 local homepages). Price signal appears in the snippets (Kampman). Ranking pages put the region in the URL, title and H1. Even a competitor whose workshop is outside Friesland (Delux, Kesteren) ranks with a municipality page for **De Fryske Marren**.

**Target:** no page owns this keyword. `KEYWORD-RESEARCH.md` §11 maps it to `/houten-kozijnen-friesland/`, which **does not exist** (not in the sitemap). `/kozijnen/` title "Houten kozijnen op maat | Timmerfabriek Sint Nyk" and H1 "Kozijnen" carry no regional signal. The homepage targets "timmerfabriek friesland" and only mentions kozijnen in its body copy.

### 2.2 timmerfabriek friesland
Results: facebook.com/timmerfabriekschakel (social), detelefoongids.nl (directory), hoekstrahout.nl/timmerfabriek (service), timmerfabriekdijemago.nl + /over-ons/ (local mfr, **Sint Nicolaasga**), timmerfabriek-joure.nl (local mfr homepage, about 550 words, H1 about craft, "tientallen jaren ervaring", 4 value labels, quote CTA, opening hours), petershout.nl/timmerfabriek (service), hout100procent.nl company profile (directory), Wikipedia (noise).
Consensus: local mfr homepage/service 67%; directories/profiles 22-33%. Common elements: region and town in the title, years of activity, NAP + opening hours, photos of the workshop.
**Target `/`:** title "Timmerfabriek Friesland voor houten maatwerk | Sint Nyk", H1 "Timmerfabriek voor houten maatwerk in Friesland", 597 words, Carpenter schema. **Type ALIGNED.** The gap is authority: no directory or GBP presence was found, and no opening hours or map are shown.

### 2.3 houten voordeur op maat
Results: hubo.nl (retail category), kozijnshop.nl/deuren/voordeuren/hout (configurator, millimetre sizes, quote within 24 h), profel.com (BE, article/hybrid), deluxkozijnen.nl/houten-voordeur (product + prices), geedeco.be (BE mfr), doehetzelfzuiderveld.nl/houten-voordeur (mfr product page), greenbasic.nl category + product (from EUR 1.795), pierret.net (BE mfr, U-value).
WebFetch of doehetzelfzuiderveld (direct competitor type: northern NL workshop, Leek): about 900-1,000 words, 5 labelled door photos + 3 measuring diagrams, wood species, door thickness, glass options, sidelight/transom options, 5-question FAQ, Google review widget, repeated "Vrijblijvende offerte" CTA.
Related price SERP ("wat kost een houten voordeur op maat"): fully lead-gen/price-guide sites (Slimster, Homedeal, Werkspot, Bobex). Price is a dominant concern.
**Target `/deuren/voordeuren/`:** H1 "Voordeur", 356 words including shared FAQ, **1 image**, 4 choice blocks + 3 benefits, no wood species, no examples or gallery, no project link. **MEDIUM mismatch:** the intent (commercial, made to measure) matches, but the format (visual examples, specs, price guidance) does not.

### 2.4 houten schuifpui
Results: kozijnshop.nl x2, toeleveringonline.nl, houtenkozijnonline.nl, schuifpuiprijzen.nl (price comparison), kozijnbase.nl, azkozijnen.nl, houtenkozijnoutlet.nl, dekozijnenman.frl. **8/9 e-commerce with configurator and prices.** The Kozijnshop page (fetched) has 6 priced product cards, a configurator, about 900 words of guide content (costs, wood species Meranti/Finti/Accoya, maintenance), a 6-question FAQ, "9,4 from 232 customers" and a delivery date.
"houten schuifpui op maat friesland": **no local manufacturer ranks.** The SERP is Homedeal, Slimster and Marktplaats (kunststof). That makes it a low-competition regional gap.
**Target `/schuifpuien/`:** H1 "Schuifpui", 377 words, 1 image, 2/3/4-delige uitvoering. **HIGH mismatch for the head term.** The site cannot and should not become a configurator webshop, so do not chase "houten schuifpui" head-on. Win the "op maat" and "friesland" longtail instead.

### 2.5 houten kozijnen op maat
Results: kozijnshop.nl, toeleveringonline.nl, houtenkozijnonline.nl, mijnkozijnonline.nl, azkozijnen.nl (configurators, lead times of "about a week" and prices from EUR 469) vs webo.nl ("voor de bouw"), belisol.nl, dejongkozijnen.nl x2 ("all frames in-house"), houtindustriebouwman.nl (jaren 30 style).
Consensus split 50/50. The manufacturer half wins with "own workshop" framing, frame types and styles.
**Target `/kozijnen/`:** category hub with 5 type cards, 3 benefits, B2B teaser and FAQ (395 words). The type matches the manufacturer half. H1 "Kozijnen" wastes the primary keyword. **MEDIUM.**

### 2.6 houten vouwwand op maat
Results: multikozijn.nl, lumalux.nl (price range EUR 6k-14k), puts-kozijnen.nl (own workshop, 2-10 panels, max 1000 mm per panel, HR++/triple), hastbo.com (up to 8 m), pascalramenendeuren.nl, timmertechnieken.nl, veens.eu (own timmerfabriek), civilwood.nl. 8/9 mfr product/service pages.
**Target `/vouwwanden/`:** **ALIGNED.** It already covers the confirmed differentiators: in-house production, own spray shop, hardware fitted in-house, loopdeur option, glass ordered to size. The gap is the absence of concrete specs (panel count range, maximum widths), which competitors publish. These are **not confirmed** in BUSINESS-CONTEXT, so they need owner input.

### 2.7 houten kozijnen voor aannemers
Results: webo.nl/timmerfabriek (CNC, HSB, projectbouw), huizingenvanderlinden.nl x2 (urgent replacement for contractors and maintenance firms), hendriksen-groep.nl x2 (projectbouw, in-house), timmerfabrieksnel.nl (3-7 week lead time, FSC, contractor section), tifavliet.nl (35 years, KOMO, STIP, custom to series), timmerfabriekscholte.nl (**Noord-Nederland**, contractors + small trade + private), timmerfabriekvanderloos.nl, tifaschouten.nl. 10/10 B2B timmerfabriek pages.
Recurring trust signals: certifications (KOMO, STIP, FSC), lead-time ranges, years active, project references, series capacity.
**Target `/voor-aannemers/`:** **ALIGNED** and the strongest page. It has the bouwtekeningen process (voorlopig → definitief → productiegereed), enkelstuks to series, 7 B2B FAQs and a "Bespreek uw project" CTA. Gaps: no project references, no certification information (none confirmed, so nothing may be claimed), and the H1 "Maatwerk voor aannemers" lacks "houten kozijnen".

**SERP features not observable:** WebSearch does not expose PAA boxes, the local pack, ads or AI Overviews (see Limitations). The local intent is inferred from region-in-URL results and directory presence.

---

## 3. User stories (from SERP signals)

1. **Awareness/Consideration.** As a **Frisian homeowner replacing old frames**, I want to find a workshop near me that makes houten kozijnen, because I want to talk to someone local rather than a webshop, but I'm blocked by **not finding a page that says "Friesland" and shows local work**.
   *(Signals: 4/9 "kozijnen friesland" URLs; Delux ranks with a De Fryske Marren page; directories rank for "timmerfabriek sint nicolaasga".)*
2. **Consideration.** As a **homeowner choosing a front door**, I want to see examples, wood and glass options before I ask for a quote, because the door is the "visitekaartje" of my house, but I'm blocked by **an information and visual gap**: one image and no specs on `/deuren/voordeuren/`.
   *(Signals: competitor page with 5 door photos, specs and a 5-question FAQ; Kozijnshop millimetre configurator; Pinterest inspiration link.)*
3. **Consideration.** As a **price-conscious buyer comparing a schuifpui**, I want to understand what determines the price, because every other result shows "vanaf" prices, but I'm blocked by **price sensitivity with zero price guidance** on the page.
   *(Signals: 8/9 schuifpui results show prices; schuifpuiprijzen.nl, Homedeal and Slimster price guides dominate the related price queries.)*
4. **Decision.** As an **aannemer with a project in Noord-Nederland**, I want proof that a small timmerfabriek can deliver my series on schedule, because a late frame delivery stalls my site, but I'm blocked by a **trust gap**: no references, certifications or lead-time indication, while competitors show KOMO/STIP and "3-7 weken".
   *(Signals: tifavliet, timmerfabrieksnel and hendriksen on the "voor aannemers" SERP.)*
5. **Decision.** As a **self-builder or small contractor who installs himself**, I want made-to-measure joinery delivered ready to fit, because I only need production and delivery, but I'm blocked by **not seeing that delivery-only is the normal route** (the site treats "plaatsing in overleg" as an exception, not as a fit for me).
   *(Signals: doehetzelfzuiderveld, kozijnshop and toeleveringonline rank across the product SERPs with delivery-first, self-install models; the "houten voordeur zonder montage" price split on Slimster.)*

---

## 4. SXO Gap Score per page (100 = no gap)

| Dimension (max) | `/` | `/kozijnen/` | `/deuren/` | `/voordeuren/` | `/schuifpuien/` | `/vouwwanden/` | `/voor-aannemers/` |
|---|---|---|---|---|---|---|---|
| Page Type (15) | 13 | 9 | 9 | 8 | 6 | 12 | 13 |
| Content Depth (15) | 9 | 6 | 6 | 5 | 5 | 7 | 10 |
| UX Signals (15) | 12 | 11 | 11 | 10 | 10 | 10 | 12 |
| Schema (15) | 6 | 4 | 4 | 3 | 3 | 3 | 3 |
| Media (15) | 9 | 9 | 8 | 4 | 4 | 4 | 7 |
| Authority (15) | 3 | 3 | 3 | 3 | 3 | 3 | 3 |
| Freshness (10) | 5 | 5 | 5 | 5 | 5 | 5 | 5 |
| **SXO Gap Score** | **57** | **47** | **46** | **38** | **36** | **44** | **53** |

Evidence:
- **Page Type:** see the mismatch table in §1.
- **Content Depth:** word counts (rendered DOM, including shared FAQ and footer) are 597 / 395 / 391 / 356 / 377 / 391 / 586. Product competitors run about 900-1,500 words with specs, wood species, maintenance and price factors. The shared FAQ on `/deuren/voordeuren/` and `/schuifpuien/` asks "Maken jullie houten **kozijnen** volledig op maat?" and "Plaatsen jullie de **kozijnen** ook?", which is off-topic for door and schuifpui visitors.
- **UX:** a clear "Offerte aanvragen" CTA is above the fold everywhere, the homepage has a dual CTA (offerte / "Samenwerken als aannemer"), a WhatsApp button and breadcrumbs. Points are lost because product pages have **no internal links** to related products (voordeur → deurkozijn, schuifpui/vouwwand → beglazing) or to projects. All CTAs point to one generic `/contact/` form.
- **Schema:** sitewide there is only `Carpenter` (name, url, telephone, email, address). Missing: `geo`, `areaServed`, `openingHoursSpecification`, `sameAs`, `BreadcrumbList` (a visible breadcrumb exists), and `Service`/`OfferCatalog` per product. Open Graph tags are **empty on every page**, so links shared via WhatsApp, a channel the site actively offers, render without a preview.
- **Media:** product pages each have 1 hero image. `/kozijnen/` and `/` have type cards and 2 real project photos (Noordwolde, Heerenveen). Homepage alt text "Glazen vouwwand die een woonruimte met buiten verbindt" conflicts with the documented choice not to target "glazen vouwwand" (KEYWORD-RESEARCH §11 ***). The `/vouwwanden/` page itself correctly says "Houten vouwwand".
- **Authority:** trading name since Feb 2026; no brand SERP presence; no GBP, directories or certifications found; 2 short project pages. The hero "4 Google reviews" block is unverified placeholder data (BUSINESS-CONTEXT) and, by owner decision, stays as is.
- **Freshness:** no visible dates. htmldate extracts `2024-06-12` for the homepage and `2026-01-01` for the other pages. Both are false signals that predate the trading name. They are harmless but unhelpful.

---

## 5. Persona scoring (sitewide, scored on the persona's entry page)

| Persona (entry page) | Relevance | Clarity | Trust | Action | Total | Rating |
|---|---|---|---|---|---|---|
| Price-checking schuifpui buyer (`/schuifpuien/`) | 13 | 10 | 9 | 15 | **47** | Needs Work |
| Voordeur style seeker (`/deuren/voordeuren/`) | 15 | 13 | 9 | 16 | **53** | Needs Work |
| Self-builder / delivery-only buyer (`/kozijnen/`) | 14 | 11 | 12 | 15 | **52** | Needs Work |
| Aannemer, projectbouw/series (`/voor-aannemers/`) | 21 | 19 | 11 | 20 | **71** | Good |
| Frisian renovating homeowner (`/` or `/kozijnen/`) | 17 | 17 | 12 | 20 | **66** | Good |
| Small contractor / maintenance firm, single urgent replacement (`/voor-aannemers/`) | 15 | 14 | 11 | 17 | **57** | Needs Work |

Persona evidence:
- **Price-checking schuifpui buyer** (SERP: 8/9 priced results). Relevance 13: the 2/3/4-delige choice is useful, but nothing explains what drives cost. Clarity 10: one image, generic H1 "Schuifpui". Trust 9: no example, no project, a kozijnen-worded FAQ. Action 15: the CTA exists, but there is no "what to send for a quote" guidance.
- **Voordeur style seeker** (SERP: galleries, configurators). Relevance 15, Clarity 13 (4 choice blocks scan well), Trust 9 (one photo, no door project, the Heerenveen project is binnendeuren), Action 16.
- **Self-builder / delivery-only buyer** (SERP: webshop and delivery-first competitors). The site's real model (production + delivery, plaatsing in overleg) fits this persona well, but the copy never says "delivered ready to fit". That information sits only in the FAQ "Plaatsen jullie de kozijnen ook?". Clarity 11.
- **Aannemer projectbouw.** Strongest: bouwtekeningen process, series, phased delivery, B2B FAQ. Trust 11: no references, no certification statement, no file-format info (TO CONFIRM).
- **Frisian renovating homeowner.** Good homepage hero (Sint Nicolaasga, Friesland and Noord-Nederland, ruim 20 jaar vakervaring, persoonlijk contact). Trust 12: placeholder reviews, 2 projects with only 2-3 sentences each, no visit/workshop info (opening hours).
- **Small contractor / urgent replacement** (SERP: Huizing en Van der Linden "spoed", Scholte "kleine aannemers, Noord-Nederland"). The page frames itself around nieuwbouw and series. Enkelstuks is mentioned once in the hero but is not developed.

### Weakest persona: Price-checking schuifpui buyer (47/100)
**Top issue:** the page is a 377-word spec stub on a SERP where every competitor shows price and configuration depth.
**Fix (no invented prices):** add a section "Waar hangt de prijs van een houten schuifpui van af?" that lists factors without amounts: breedte en hoogte, 2-, 3- of 4-delig, HR++ of triple glas, afwerking in onze eigen spuiterij, beslag, levering, plaatsing in overleg. Follow it with a CTA block "Wat heeft u nodig voor een offerte?" (the content of this block is **TO CONFIRM** with the owner: which dimensions, photos or drawings are wanted). Add 2-4 real photos when available. Retarget the H1 to "Houten schuifpui op maat".

### Systemic issues
- **Trust is the lowest dimension for every persona** (9-12/25): no verified reviews, no GBP or directory presence, thin project pages, no certification information.
- **The shared FAQ is kozijnen-worded on door, schuifpui and vouwwand pages.** `FaqSection.astro` already accepts page-specific items via props (AGENTS.md).
- **Generic one-word H1s** ("Kozijnen", "Deuren", "Voordeur", "Schuifpui", "Vouwwand") on pages whose mapped keyword is "houten ... op maat".

---

## 6. Prioritised findings (severity, evidence, fix)

| # | Severity | Finding | Evidence | Fix |
|---|---|---|---|---|
| 1 | **CRITICAL** | No entity/brand footprint | `"Timmerfabriek Sint Nyk"` and `timmerfabriek sint nicolaasga` return no site, GBP or directory result; Dijemago (same village, since 1997) ranks for "timmerfabriek friesland" | Owner action, off-site: create or verify the Google Business Profile (category Timmerfabriek/Timmerbedrijf, address Bovenkuier 38) and list the business in detelefoongids, Hout100%/Centrum Hout if applicable, Werkspot/Trustoo; add `sameAs` once the URLs exist. Run `/seo local`. Make sure the site is verified and indexed in Search Console. |
| 2 | **HIGH** | "houten kozijnen friesland" has no owning page | Mapping §11 points to `/houten-kozijnen-friesland/`, which is not live; 67% of the SERP is local-format pages; `/kozijnen/` has no Friesland signal | Owner decision required (AGENTS.md: no new indexable routes without explicit scope). **Option A:** build the planned page with genuinely unique content: werkplaats in Sint Nicolaasga, werkgebied Noord-Nederland, the Noordwolde project, the process. **Option B (no new route):** let `/` own it explicitly (H2 "Houten kozijnen uit Friesland" + a link to `/kozijnen/`) and update the mapping to avoid cannibalisation. Do not build per-town pages. |
| 3 | **HIGH** | `/schuifpuien/` format mismatch on the head term | 8/9 priced configurator results; target has 1 image and 377 words | Re-aim at "houten schuifpui op maat" + Friesland (the regional SERP has no manufacturer). Add a price-factors section (no amounts), the "Wat heeft u nodig voor een offerte?" block (TO CONFIRM), real photos and a link to `/beglazing/`. Do not claim "hefschuifpui" unless confirmed. |
| 4 | **HIGH** | Shared FAQ off-topic on product pages | `/deuren/voordeuren/`, `/schuifpuien/` and `/vouwwanden/` show "Maken jullie houten kozijnen volledig op maat?" and "Plaatsen jullie de kozijnen ook?" | Pass product-specific FAQ items via `FaqSection` props, using only confirmed facts: maatwerk, own spray shop, HR++/triple glas ordered to size from the glass supplier, plaatsing in overleg, Noord-Nederland. For vouwwanden: the loopdeur option. |
| 5 | **MEDIUM** | Product pages too thin for consideration-stage visitors | Product competitors have 900-1,500 words, 5+ images and specs; targets have about 360-390 words including boilerplate and 1 image | Per product, add: "Uitvoeringen / voorbeelden" (real photos), "Afwerking in onze eigen spuiterij" (confirmed, without paint-system claims), "Zo verloopt uw aanvraag" (confirmed process steps), and related links. Wood species and technical values stay **TO CONFIRM**; do not publish them until the owner confirms. |
| 6 | **MEDIUM** | Generic H1s waste the mapped keywords | H1 "Kozijnen", "Deuren", "Voordeur", "Schuifpui", "Vouwwand" | "Houten kozijnen op maat", "Houten deuren op maat", "Houten voordeur op maat", "Houten schuifpui op maat", "Houten vouwwand op maat" (titles already match the mapping). |
| 7 | **MEDIUM** | Aannemer trust gap | 10/10 B2B SERP results show certifications, lead-time ranges or references; `/voor-aannemers/` shows none | Add a "Referenties" block once the owner provides publishable projects. Ask the owner which certifications or memberships apply (none confirmed, so make no claim). Keep the levertijd answer as-is (no invented weeks). Consider H1 "Houten kozijnen en maatwerk voor aannemers". Give the urgent/single-piece contractor one explicit line, since enkelstuks is confirmed. |
| 8 | **MEDIUM** | Delivery-only fit is undersold | Several product SERPs rank delivery-first/self-install models; the site's confirmed model is production + delivery | Make "We produceren en leveren; plaatsing is in overleg mogelijk" a visible line in the product hero or choice section, not only in the FAQ. It is accurate per BUSINESS-CONTEXT and matches a real SERP persona. |
| 9 | **MEDIUM** | Schema minimal; OG missing | Only `Carpenter`; no `BreadcrumbList` despite a visible breadcrumb; no `areaServed`, `geo` or `openingHours`; `open_graph: {}` on every page | Add `areaServed` (Friesland, Groningen, Drenthe, Flevoland), `geo`, `BreadcrumbList`, `Service` per product page and OG title/description/image. **No AggregateRating** until reviews are verified. Run `/seo schema`. |
| 10 | **LOW** | Few internal cross-links between products and projects | Product pages link only to nav, contact and aannemers | voordeur ↔ deurkozijnen; schuifpui/vouwwand ↔ beglazing; kozijnen ↔ project Noordwolde; binnendeuren ↔ project Heerenveen. |
| 11 | **LOW** | Homepage alt "Glazen vouwwand…" | Contradicts the KEYWORD-RESEARCH §11 decision | Change to "Houten vouwwand die een woonruimte met buiten verbindt". |
| 12 | **LOW** | Absolute-sounding production claim | "maken we ieder kozijn, iedere deur en schuifpui op maat … houden we het hele proces in eigen hand" (shared About section) | BUSINESS-CONTEXT warns against 100%-in-house absolutes. Soften to "een groot deel van het productieproces vindt plaats in onze eigen werkplaats". |
| 13 | **LOW** | NAP source-of-truth drift | Live site, schema and WhatsApp use 06 83 41 85 27 / +31683418527 (commit 7c810bc, 2026-08-25); BUSINESS-CONTEXT still lists 06 10 47 88 36 as definitive | The live site is consistent. Update `docs/BUSINESS-CONTEXT.md` and make sure the GBP and directories use the same number. |

Claim guardrails respected: no prices, lead times, guarantees, certifications, wood species, technical values or review figures are proposed as copy. Every such item is marked TO CONFIRM.

---

## 7. Structured findings (audit-data.json, category "Search Experience")

```json
{
  "category": "Search Experience",
  "sxo_gap_scores": {"/": 57, "/kozijnen/": 47, "/deuren/": 46, "/deuren/voordeuren/": 38, "/schuifpuien/": 36, "/vouwwanden/": 44, "/voor-aannemers/": 53},
  "findings": [
    {"id": "sxo-01", "severity": "critical", "title": "No brand/entity footprint (GBP, directories, brand SERP)", "urls": ["/"], "fix": "Create/verify GBP, directory listings, sameAs; Search Console"},
    {"id": "sxo-02", "severity": "high", "title": "houten kozijnen friesland has no owning page; SERP 67% local-format", "urls": ["/", "/kozijnen/"], "fix": "Owner decision: build mapped /houten-kozijnen-friesland/ with unique content or assign to homepage"},
    {"id": "sxo-03", "severity": "high", "title": "Schuifpui page vs 89% priced configurator SERP", "urls": ["/schuifpuien/"], "fix": "Target op maat + Friesland longtail; price-factor section without amounts; photos"},
    {"id": "sxo-04", "severity": "high", "title": "Shared kozijnen-worded FAQ on door/schuifpui/vouwwand pages", "urls": ["/deuren/voordeuren/", "/schuifpuien/", "/vouwwanden/"], "fix": "Product-specific FAQ via FaqSection props"},
    {"id": "sxo-05", "severity": "medium", "title": "Thin product pages (about 360-390 words, 1 image)", "urls": ["/deuren/voordeuren/", "/schuifpuien/", "/vouwwanden/"], "fix": "Examples, spuiterij, process, related links; specs TO CONFIRM"},
    {"id": "sxo-06", "severity": "medium", "title": "Generic one-word H1s", "urls": ["/kozijnen/", "/deuren/", "/deuren/voordeuren/", "/schuifpuien/", "/vouwwanden/"], "fix": "H1 = mapped primary keyword"},
    {"id": "sxo-07", "severity": "medium", "title": "Aannemer page lacks references/certification info", "urls": ["/voor-aannemers/"], "fix": "Referenties once available; confirm certifications with owner"},
    {"id": "sxo-08", "severity": "medium", "title": "Delivery-only model not visible", "urls": ["/kozijnen/", "/deuren/voordeuren/", "/schuifpuien/"], "fix": "Visible line: produceren en leveren, plaatsing in overleg"},
    {"id": "sxo-09", "severity": "medium", "title": "Minimal schema, no OG tags", "urls": ["sitewide"], "fix": "areaServed, geo, BreadcrumbList, Service, OG; no AggregateRating"},
    {"id": "sxo-10", "severity": "low", "title": "Missing product/project cross-links", "urls": ["product pages"], "fix": "Contextual links"},
    {"id": "sxo-11", "severity": "low", "title": "Homepage alt text 'Glazen vouwwand'", "urls": ["/"], "fix": "Houten vouwwand"},
    {"id": "sxo-12", "severity": "low", "title": "Absolute in-house production phrasing", "urls": ["sitewide About section"], "fix": "Soften per BUSINESS-CONTEXT"},
    {"id": "sxo-13", "severity": "low", "title": "Phone number in BUSINESS-CONTEXT differs from live site", "urls": ["docs"], "fix": "Update docs; align GBP/directories"}
  ]
}
```

---

## 8. Limitations

- WebSearch is not a literal google.nl SERP. It returns about 9-15 organic URLs without ranking positions, **PAA, local pack, ads, AI Overview or featured snippets**. Local-pack presence (likely for the Friesland and Sint Nicolaasga queries) could not be verified, so user stories rely on organic result composition and competitor page content.
- Results are not personalised to a Frisian location; the real local pack may differ.
- Only 4 competitor pages were fetched for depth (Houkesloot, Doe het Zelf Zuiderveld, Timmerfabriek Joure, Kozijnshop). Other classifications are based on URL, title and snippet.
- No Search Console, GBP, backlink or traffic data was available, so the authority and indexation conclusions are inferred from the absence of brand results.
- `/deuren/` was rendered and scored but no separate SERP check was run for "houten deuren op maat".
- Visual above-the-fold review relied on rendered DOM order, not screenshots.
- Rendering ran with the Chromium sandbox active; no sandbox warning.

Cross-skill: `/seo local` (GBP, citations), `/seo schema` (Carpenter enrichment, BreadcrumbList, Service), `/seo content` (E-E-A-T, project pages), `/seo page` (thin product pages).
Generate a PDF report? Use `/seo google report`.
