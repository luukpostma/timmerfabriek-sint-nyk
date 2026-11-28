# Content Quality, E-E-A-T and On-Page SEO: timmerfabrieksintnyk.nl

Audit date: 2026-11-28. Scope: all 22 URLs in `urls.txt`, fetched live (HTTP 200, raw HTML, no SPA shell, so no Playwright render or browser sandbox was needed). Measured against `docs/BUSINESS-CONTEXT.md`, `docs/TONE-OF-VOICE.md`, `docs/SEO-CONTENT-RULES.md`, `docs/site-structure.md`, `docs/KEYWORD-RESEARCH.md` and `docs/CONTENT-STATUS.md`.

Tools used: `render_page.py` (fetch), `page_checks.py`, `parse_html.py`, `content_quality.py`, `metadata_template.py` (site-wide pairs), plus a custom pass that counts the words inside `<main>` and separates out the shared boilerplate blocks. Raw evidence (HTML, JSON, the text used for analysis) is in `findings/content-raw/`.

Note on word counts: trafilatura's `extracted_text` returned only the FAQ block on most pages (for example 2,665 characters on the homepage), so that is not a sound basis for scoring here. All word counts below are measured on the visible text inside `<main>`, with shared blocks counted separately.

---

## Scores

| Score | Value | Short rationale |
|---|---|---|
| **Content Quality** | **58 / 100** | The tone, claims discipline and readability are clean. But about 50% of every product page is shared boilerplate. The unique copy per product page is 160 to 220 words. The project pages hold almost no project content and carry dates that are probably placeholders. |
| **On-Page SEO** | **66 / 100** | Titles and descriptions are unique (templated-metadata risk is low), there is one H1 per page, the heading hierarchy is clean and canonicals point to themselves. Points are lost for bare product-noun H1s, almost no contextual internal links, a thin `/projecten/` with a duplicated H1/H2, overlong project metadata, and no Open Graph tags. |
| E-E-A-T (weighted, internal model) | 48 / 100 | See the breakdown below |
| AI citation readiness | 40 / 100 | See the section below |

### E-E-A-T breakdown

| Factor | Weight | Score | Evidence |
|---|---|---|---|
| Experience | 20% | 35 | Only 2 projects, each with 36 to 40 words of unique copy (no situation, choices or result). Both are dated "12 Juni, 2024", which is before the trading name started (February 2026). The workshop photos (alt "Vakman van Timmerfabriek Sint Nyk werkt aan een maatwerkproduct", "De loods van ...") are a real first-hand signal. |
| Expertise | 25% | 55 | Product pages explain real choices: kiepstand versus draaien, 2-, 3- or 4-delige schuifpui, loopdeur in a vouwwand, glass ordered from a supplier, and wanddikte for a binnendeurkozijn. `/voor-aannemers/` describes the drawing workflow from the preliminary to the definitive bouwtekening accurately. There is little depth beyond that: no wood species, no profile or finish detail, no quotation checklist. |
| Authoritativeness | 25% | 30 | No verifiable external signals. The only third-party signal on the site is the hero review block, and that is unverified placeholder data. No certifications or memberships are shown, and none may be invented. |
| Trustworthiness | 30% | 65 | Full NAP plus KvK on every page and in `Carpenter` schema, an up-to-date privacy statement ("Laatst bijgewerkt: 17 augustus 2026"), HTTPS with strict security headers, an honest one-time explanation of the VDW Kozijnen handelsnaam, the 20 years of vakervaring kept separate from the February 2026 start, and placement correctly framed as "in overleg". Points are deducted for the placeholder review block, the suspicious project dates and the "hele proces in eigen hand" claim. |

Weighted: 0.20x35 + 0.25x55 + 0.25x30 + 0.30x65 = **48**. (These weights are this audit's own model. Google publishes no E-E-A-T weights.)

### AI citation readiness: 40 / 100
- Positive: short, factual sentences that can be quoted. Examples: the service area ("Friesland, Groningen, Drenthe en Flevoland"), "HR++ en triple glas, op maat besteld bij onze glasleverancier", "2-, 3- of 4-delige uitvoering", the steps for working from bouwtekeningen, and NAP plus KvK. Headings are clean and H1 > H2 > H3 never skips a level.
- Negative: the most quotable Q&A content is the same generic FAQ on 19 pages. Product pages contain no comparisons or definitions an answer engine could lift (for example "wanneer kiest u een draairaam in plaats van een draaikiepraam"). The project pages contain no facts. Structured data is limited to sitewide `Carpenter`, which is correct and should not be expanded just to get FAQ rich results.

---

## What works

1. **Claims discipline matches BUSINESS-CONTEXT.** Placement is always "in overleg" (FAQ: "wanneer dit vooraf is afgesproken, ook op locatie plaatsen"; step 3: "Levering, plaatsing in overleg mogelijk"). Noord-Nederland is presented as the primary area but not as a hard limit. Glass is described as "op maat besteld bij onze glasleverancier". "Ruim 20 jaar vakervaring binnen het team" is kept separate from "Sinds februari 2026". No personal names appear. The loopdeur option is mentioned and is confirmed.
2. **Tone of voice compliance.** No em or en dashes anywhere in visible text, titles, descriptions, alt text or aria-labels. Customer-facing copy uses "u/uw". "Jullie" only appears inside FAQ questions, where it is the visitor's voice addressing the company, which is acceptable. `content_quality.py` found zero filler and zero AI-pattern matches on every page. No Lorem ipsum remains anywhere.
3. **Readability.** Average sentence length is 13 to 21 words. Estimated Flesch-Douma scores are 35 to 57 for commercial pages (a heuristic that overcounts syllables in Dutch compound words). That is fitting for technical Dutch, and paragraphs are short enough to scan on mobile.
4. **Metadata uniqueness.** `metadata_template.py` across all 22 pairs returned `site_risk: low`, `templated_ratio: 0.0`, and no `shared_cta_phrases`. Every title and description is unique and page-specific.
5. **Technical on-page hygiene.** There is exactly one H1 per page, no heading-level skips, self-referencing canonicals, `lang="nl"`, every image has alt text or a deliberately empty alt, and every image has dimensions.
6. **Sibling differentiation where it matters most.** The draairaam page explicitly contrasts itself with the draaikiepraam ("Dat is anders dan een draaikiepraam, dat ook een kiepstand heeft"), each page has its own fourth choice topic (Bediening, Draairichting, Toepassing in de gevel, Uitvoering), and the benefits are genuinely product-specific.
7. **`/voor-aannemers/` is the strongest commercial page.** It has 536 words of unique copy, its own B2B FAQ, accurate seriematig-maatwerk framing ("Van enkelstuks tot grotere aantallen") and the drawing workflow.
8. **NAP consistency on the live site.** The same phone number appears in the footer, ContactSection, privacy statement, WhatsApp link and schema on all 22 pages.

---

## Per-URL table

Word counts: **Main** = all visible text in `<main>`. **Unique** = Main minus the shared FAQ (192 words), the shared "Maatwerk begint in onze eigen werkplaats" block and the shared aannemers teaser. Minimums from the skill's page-type table: homepage 500, product/service 300 to 800, category pages about 300 (no fixed floor). These are coverage floors, not ranking targets.

| URL | Title (chars) | Meta desc (chars) | H1 | Main / Unique words | Issues |
|---|---|---|---|---|---|
| `/` | 55 | 159 | Timmerfabriek voor houten maatwerk in Friesland | 587 / 323 | Placeholder "4 Google reviews" block; project cards dated "12 Juni, 2024"; "hele proces in eigen hand" absolute claim; Deuren card omits binnendeuren; alt "Glazen vouwwand" |
| `/kozijnen/` | 48 | **162** | Kozijnen | 428 / 207 | Bare H1; desc 2 chars over; unverified "isoleren van nature goed"; no project links |
| `/kozijnen/vast-glas-kozijnen/` | 49 | 112 | Vast glas kozijn | 389 / 196 | Bare H1; no sibling links (mentions draaikiepramen/deurkozijn without linking); shared kozijn FAQ |
| `/kozijnen/draaikiepramen/` | 46 | 131 | Draaikiepraam | 391 / 198 | Title and H1 lack "houten" (mapped keyword "houten draaikiepraam"); no link to draairamen |
| `/kozijnen/draairamen/` | 42 | 120 | Draairaam | 381 / 188 | Title and H1 lack "houten"; mentions draaikiepraam without a link |
| `/kozijnen/deurkozijnen/` | 50 | 111 | Deurkozijn | 366 / 173 | Same H2 as voordeuren ("Afgestemd op uw entree"); no links to voor-/achterdeuren; unverified "beperkt ... vochtinsijpeling" |
| `/kozijnen/binnendeurkozijnen/` | 56 | 102 | Binnendeurkozijn | 358 / 165 | Same H2 as binnendeuren ("Afgestemd op uw interieur"); no link to binnendeuren; keyword unresearched (per KEYWORD-RESEARCH) |
| `/deuren/` | 46 | 144 | Deuren | 424 / 203 | Bare H1; FAQ is about kozijnen |
| `/deuren/voordeuren/` | 48 | 139 | Voordeur | 367 / 174 | Bare H1; no link to deurkozijnen; kozijn FAQ on a door page |
| `/deuren/achterdeuren/` | 50 | 99 | Achterdeur | 355 / 162 | Bare H1; short desc with no next step |
| `/deuren/garagedeuren/` | 52 | 99 | Garagedeur | 360 / 167 | Bare H1; desc echoes title (metadata_template, secondary); "stijlvol en degelijk" is mild marketing |
| `/deuren/binnendeuren/` | 50 | 90 | Binnendeur | 364 / 171 | Bare H1; short desc; no link to binnendeurkozijnen or to the Heerenveen binnendeuren project |
| `/schuifpuien/` | 49 | 129 | Schuifpui | 386 / 193 | Same H2 as vouwwanden; no link to vouwwanden/beglazing; plaatsing FAQ asks about "kozijnen" |
| `/beglazing/` | 58 | 121 | Beglazing | 409 / 216 | Bare H1; unclear who fits glass into an existing frame ("zorgen voor een goede aansluiting"); `content_quality` low-density flag |
| `/vouwwanden/` | 48 | 148 | Vouwwand | 398 / 205 | Bare H1; no link to schuifpuien |
| `/projecten/` | 34 | 140 | Projecten | **27 / 26** | Thin; H1 and H2 both "Projecten"; placeholder dates; brand in desc (secondary) |
| `/projecten/houten-kozijn-met-dubbele-deur-noordwolde/` | **69** | **190** | Houten kozijn met dubbele deur in Noordwolde | 276 / **40** | 86% boilerplate; no project story or links to the product, overview or breadcrumb; title/desc truncate |
| `/projecten/dubbele-binnendeuren-met-glas-heerenveen/` | **68** | **193** | Dubbele binnendeuren met glas in Heerenveen | 272 / **36** | Same as above |
| `/over-ons/` | 33 | 159 | Timmerfabriek Sint Nyk | 438 / 217 | Three H2 highlight cards are used as headings; generic title; otherwise compliant |
| `/voor-aannemers/` | 55 | 159 | Maatwerk voor aannemers | 581 / 536 | H1 misses "kozijnen" (mapped keyword); product cards reuse B2C copy ("uw woning", "woning en tuin") |
| `/contact/` | 32 | 118 | Contact | 62 / 61 | Thin; nothing on what to send with a request (drawings, dimensions); brand in desc (secondary) |
| `/privacyverklaring/` | 42 | 91 | Privacyverklaring | 1,189 / 1,189 | None of note (legal page) |

Common to all 22 pages: no `og:title`/`og:image` (page_checks Medium). On `/deuren/`, `/kozijnen/` and `/projecten/`, the first image is lazy-loaded (a performance item, flagged by page_checks).

---

## Findings

Severity scale: Critical, High, Medium, Low.

### C1. Hero review block is unverified placeholder data shown as social proof. **High** (E-E-A-T / trust)
- Evidence: the homepage hero shows five decorative stars (`aria-hidden`) and the text "4 Google reviews". It does not link to a Google profile. BUSINESS-CONTEXT ("Google reviews") records it as unverified placeholder data, kept visible only as a temporary exception approved by the owner.
- Risk: this is the most prominent trust claim on the site and the only third-party one, and it is not verifiable. If the real Google Business Profile shows a different count or score, it reads as a manufactured trust signal, which the QRG treats as a Trust negative.
- Fix: keep it unchanged for now, per the owner's decision. But (a) do not reuse it anywhere else, (b) do not add `AggregateRating` schema, and (c) put the real Google Reviews integration first, or remove the block once the owner confirms. When it is connected, link the text to the public review profile so it can be checked.

### C2. Project dates "12 Juni, 2024" are probably placeholders and contradict the company timeline. **High** (Experience / Trust)
- Evidence: both projects show `<time datetime="2024-06-12">12 Juni, 2024</time>` on `/`, `/projecten/` and in `publication_date`. The two dates are identical. The trading name started in February 2026 (BUSINESS-CONTEXT). The homepage heading calls them "Recente projecten". "Juni" is capitalised and the comma format is not Dutch.
- Risk: a visitor or rater sees "recent" work dated before the company existed. Search engines may also take 2024-06-12 as the page date.
- Fix: ask the owner for the real completion month of each project. If the work was carried out under VDW Kozijnen, decide with the owner whether to show it and how. If no date is confirmed, remove the date element. When it stays, use Dutch format: "12 juni 2024".

### C3. Project detail pages have almost no content. **High** (Experience / thin content)
- Evidence: unique copy is 40 words (Noordwolde) and 36 words (Heerenveen). The rest of each page is the shared about block and FAQ (86 to 87% boilerplate). The Lorem ipsum was removed, but no story was written in its place (CONTENT-STATUS still describes Lorem, so the ledger is out of date). The pages have no breadcrumb, no link back to `/projecten/`, and no link to the product page involved (`/kozijnen/deurkozijnen/` or `/deuren/binnendeuren/`).
- Risk: projects are the site's only real first-hand Experience evidence. At this length they read as thin, near-duplicate pages.
- Fix: do not write anything that is not confirmed. Collect from the owner, per project: the customer situation (renovation or new build, what was replaced), the wood species, finish and colour, the glazing (HR++ or triple), whether it was measured on site, delivered only or placed in overleg, any notable detail, and publication permission. Then use the SEO-CONTENT-RULES project structure (situation, product, choices, result, related product links). Add a breadcrumb (Home > Projecten > project) and a contextual link to the product page. Until those facts exist, consider whether these two URLs should stay indexable or whether the overview alone is enough.

### C4. About 50% of every product and category page is the same boilerplate, and the shared FAQ is about kozijnen. **High** (duplicate content / helpfulness)
- Evidence: the identical 192-word FAQ appears on 19 of 22 pages. The questions are kozijn-centric ("Maken jullie houten kozijnen volledig op maat?", "Wat is de gemiddelde levertijd van maatwerkkozijnen?", "Plaatsen jullie de kozijnen ook?") but also appear on `/deuren/*`, `/schuifpuien/`, `/vouwwanden/` and `/beglazing/`. The boilerplate share is 47 to 54% on product and category pages. The about block ("In onze werkplaats ... maken we ieder kozijn, iedere deur en schuifpui op maat") repeats on `/`, `/voor-aannemers/` and both projects.
- Risk: there is little unique content per URL (160 to 220 words), there is a mismatch between questions and product (a FAQ about kozijnen on a garagedeur page), and SEO-CONTENT-RULES says "Avoid duplicate boilerplate across all product pages".
- Fix: `FaqSection.astro` already accepts page-specific items through props. Per product, use 2 to 4 questions that the owner confirms are real customer questions (the BUSINESS-CONTEXT "Customer questions" list is still empty, so collect them first). At minimum, make the shared questions product-neutral now: "Maken jullie alles volledig op maat?", "Plaatsen jullie het maatwerk ook?". Also drop the word "gemiddelde" from the levertijd question, because the answer gives no average, and that is correct: do not invent one.

### C5. Absolute claims about production conflict with BUSINESS-CONTEXT. **Medium** (accuracy / trust)
- Evidence: the shared about block says "maken we ieder kozijn, iedere deur en schuifpui op maat ... houden we het hele proces in eigen hand". Homepage step 3 says "Elk kozijn, elke deur en schuifpui wordt in onze werkplaats ... op maat gemaakt". BUSINESS-CONTEXT: glass is sourced from a supplier, components can come from other timmerfabrieken, and "Do NOT write absolute claims ... 100%-in-house".
- Fix: use the preferred phrasing from BUSINESS-CONTEXT, for example "Met moderne machines, ruim 20 jaar vakervaring en korte lijnen vindt een groot deel van het productieproces plaats in onze eigen werkplaats." / "We bewerken, stellen samen en werken het maatwerk zelf af."

### C6. Beglazing for existing frames may imply that placement is standard. **Medium** (positioning)
- Evidence: `/beglazing/` says "Nieuwe beglazing is ook los te bestellen voor uw bestaande houten kozijn", "We meten nauwkeurig in", "zorgen voor een goede aansluiting op uw kozijn". It does not say who fits the glass into an existing frame. The FAQ placement answer is about "kozijnen".
- Fix: ask the owner how stand-alone glazing for existing frames is delivered: only supplied, or fitted in overleg. Then state it plainly, for example "Plaatsing van de beglazing in uw bestaande kozijn is in overleg mogelijk." Also phrase measuring as optional, in line with BUSINESS-CONTEXT ("We kunnen desgewenst inmeten").

### C7. Unverified performance claims remain on the category and deurkozijn pages. **Low**
- Evidence: `/kozijnen/` "Houten kozijnen isoleren van nature goed". `/kozijnen/deurkozijnen/` "beperkt kieren, tocht en vochtinsijpeling", "bestand tegen intensief dagelijks gebruik". Similar claims were deliberately removed from other pages (CONTENT-STATUS).
- Fix: weaken them to statements about what you do ("Een nauwkeurige pasvorm rond de deur helpt kieren en tocht te beperken") or remove them, to stay consistent with the rest of the site.

### C8. B2C card copy is reused on the B2B page. **Low**
- Evidence: the `/voor-aannemers/` product cards are word-for-word the homepage cards ("passend bij de stijl en maatvoering van uw woning", "verbinding tussen woning en tuin").
- Fix: pass aannemer-specific card descriptions via props (the `products.ts` data or a variant), for example about drawings, series and delivery to the building site, using only confirmed facts.

### C9. Minor content and consistency items. **Low**
- The homepage Deuren card says "voor-, achter- en garagedeuren" and leaves out binnendeuren, which has its own page.
- The alt text "Glazen vouwwand die een woonruimte met buiten verbindt" (`/`, `/voor-aannemers/`) uses the term KEYWORD-RESEARCH deliberately excludes. Use "Houten vouwwand met glas ...".
- Headings use "&" ("Bespreken & inmeten", "Licht & ruimte"). This is acceptable, but "en" reads more naturally in Dutch body headings.
- "Zo eenvoudig werkt het" and "met aandacht en vakmanschap hebben gerealiseerd" (for 2 projects, called "een selectie") are mildly promotional. Prefer "Zo werkt het" and "Bekijk projecten die we hebben gemaakt".

### S1. Product and category H1s are bare nouns. **Medium** (on-page)
- Evidence: H1 "Draaikiepraam", "Voordeur", "Kozijnen", "Deuren", "Beglazing", "Vouwwand" and others. The titles carry the mapped keyword ("Houten voordeur op maat"), but the visible H1 does not.
- Fix: align each H1 with its mapping in KEYWORD-RESEARCH §11, kept natural: "Houten kozijnen op maat", "Houten draaikiepraam op maat", "Houten voordeur op maat", "Beglazing voor houten kozijnen", "Houten vouwwand op maat", "Houten kozijnen en maatwerk voor aannemers". The breadcrumb label can keep the short noun.

### S2. Titles of draaikiepraam and draairaam omit "houten". **Low**
- Evidence: "Draaikiepraam op maat | Timmerfabriek Sint Nyk", "Draairaam op maat | ...". The mapped keywords are "houten draaikiepraam" and "houten draairaam", and every sibling title includes "Houten".
- Fix: "Houten draaikiepraam op maat | Timmerfabriek Sint Nyk" (53), "Houten draairaam op maat | Timmerfabriek Sint Nyk" (49).

### S3. Almost no contextual internal links. **High** (on-page)
- Evidence: every product page links only to Home, its parent (in the breadcrumb) and `/contact/`. Sibling and related pages get no links from inside `<main>`: draairaam and draaikiepraam, deurkozijn and voor-/achterdeur, binnendeurkozijn and binnendeur, schuifpui and vouwwand, and every glazing mention to `/beglazing/`. No product page links to a project. Project pages link only to `/over-ons/`. Each individual product page gets exactly 1 in-content link sitewide (from its category grid).
- Fix (follows SEO-CONTENT-RULES "Internal linking"): add one descriptive in-text link where the copy already makes the comparison. Examples: draairaam "Dat is anders dan een [draaikiepraam]", the vast glas "Toepassing in de gevel" card linking to draaikiepramen and deurkozijnen, deurkozijn to "houten voordeur op maat", binnendeurkozijn to binnendeuren, schuifpui and vouwwand linking to each other, and the HR++/triple glas choice cards to `/beglazing/`. Link the Noordwolde project from `/kozijnen/deurkozijnen/` (or `/kozijnen/`) and the Heerenveen project from `/deuren/binnendeuren/`, in both directions. Vary the anchor text and do not repeat exact-match anchors.

### S4. `/projecten/` is thin and repeats its H1 as an H2. **Medium**
- Evidence: 27 words in `<main>`. H1 "Projecten", H2 "Projecten". Title "Projecten | Timmerfabriek Sint Nyk". CONTENT-STATUS already notes the H1/H2 overlap.
- Fix: one or two sentences of introduction that explain what the visitor will find (type of work, region), based on confirmed facts only. Change the H2 to something descriptive (for example "Gerealiseerd houten maatwerk") or drop it. Title: "Projecten: houten kozijnen en deuren op maat | Timmerfabriek Sint Nyk" if it fits within 60 characters, otherwise "Projecten houten maatwerk | Timmerfabriek Sint Nyk".

### S5. Project titles and descriptions get truncated. **Medium**
- Evidence: titles of 68 and 69 characters, descriptions of 190 and 193 characters (page_checks: title-too-long, meta-description-too-long). The description is the full intro paragraph reused as-is.
- Fix: drop or shorten the brand suffix on project titles ("Houten kozijn met dubbele deur in Noordwolde | Sint Nyk", 53). Write a separate description of 140 to 155 characters, for example "Donker houten kozijn met dubbele deur en vaste zijlichten voor een woning in Noordwolde, gemaakt in onze werkplaats in Sint Nicolaasga." (136).

### S6. Short descriptions without a next step, and minor length issues. **Low**
- Evidence: under 120 characters on `/deuren/achterdeuren/` (99), `/deuren/garagedeuren/` (99, echoes the title), `/deuren/binnendeuren/` (90), `/kozijnen/binnendeurkozijnen/` (102), `/kozijnen/deurkozijnen/` (111), `/kozijnen/vast-glas-kozijnen/` (112), `/contact/` (118). `/kozijnen/` is 162 (2 over).
- Fix: add a confirmed differentiator and a soft next step, for example achterdeur: "Een houten achterdeur op maat voor de dagelijkse doorgang naar tuin, schuur of bijkeuken. Gemaakt in onze werkplaats in Sint Nicolaasga. Vraag een offerte aan." (about 155). Trim `/kozijnen/` by removing ", Friesland".

### S7. Generic titles on brand pages and a thin contact page. **Low**
- Evidence: "Contact | Timmerfabriek Sint Nyk", "Over ons | Timmerfabriek Sint Nyk". `/contact/` has 62 words.
- Fix: "Contact en offerte aanvragen | Timmerfabriek Sint Nyk" (53). "Over ons: timmerfabriek in Sint Nicolaasga | Timmerfabriek Sint Nyk" if it fits within 60 characters, otherwise "Over ons | Timmerfabriek in Sint Nicolaasga". On `/contact/`, add the TOV-approved line "Heeft u al tekeningen of maatvoering? Stuur ze gerust mee met uw aanvraag." Only list what information is needed for a quote once the owner has answered that open item in BUSINESS-CONTEXT.

### S8. No Open Graph or Twitter tags on any page. **Medium**
- Evidence: page_checks `missing-open-graph` on 22/22. Links shared via WhatsApp (there is a sitewide WhatsApp button), Facebook or LinkedIn show no title or image.
- Fix: add `og:title`, `og:description`, `og:url`, `og:image` (use the page hero image) and `og:locale=nl_NL` in `BaseLayout.astro`, sourced from the existing title and description props.

### K1. Keyword cannibalisation check. **Low to Medium**
Checked against site-structure.md and KEYWORD-RESEARCH §11:
- **No direct conflict** for the primary targets. Each mapped keyword sits on one URL, and its title carries it.
- **Deurkozijnen and voordeuren/achterdeuren (Medium):** both use the H2 "Afgestemd op uw entree", and the deurkozijn copy centres on "uw buitendeur ... bij de entree". Queries like "houten voordeur met kozijn" have no clear owner. Fix: give the deurkozijn page its own frame-specific H2 (for example "Afgestemd op deur en gevelopening"), keep the door-leaf topics on the door pages, and cross-link (S3).
- **Binnendeurkozijnen and binnendeuren (Low):** both use the H2 "Afgestemd op uw interieur". Fix: change the kozijn H2 to "Afgestemd op wand en deuropening". Note that both keywords are unresearched (KEYWORD-RESEARCH footnotes).
- **Schuifpuien and vouwwanden (Low):** both use the H2 "Afgestemd op uw woning" and both promise a connection between house and garden. Fix: use distinct H2s and one sentence on each page explaining the difference (sliding versus folding open), with a link to the other.
- **"houten kozijnen Friesland":** mapped to `/houten-kozijnen-friesland/`, which does not exist. Today it is covered by the homepage (secondary keyword) and partly by the `/kozijnen/` description. No conflict, but do not build that page without an explicit decision (AGENTS.md: no new location pages without scope).
- **`/voor-aannemers/`:** the mapped keyword is "houten kozijnen voor aannemers", but the title and H1 say "maatwerk". Low; see S1.

### D1. Project documentation is out of date relative to the live site. **Medium** (process, not visible to users)
- Evidence: BUSINESS-CONTEXT "NAP (definitive, 2026-08-17)" and CONTENT-STATUS list the phone as **06 10 47 88 36**, but the live site (footer, ContactSection, privacy statement, schema, WhatsApp) uses **06 83 41 85 27**, deliberately changed in commit `7c810bc` ("Update phone number to 06 83 41 85 27", 2026-08-25). CONTENT-STATUS still describes Lorem ipsum on the project pages, which is no longer there. site-structure.md still describes "levering door heel Nederland", "Triple HR+++" and Lorem cards.
- Risk: the next copy round, or a citation and GBP sync, uses the wrong NAP.
- Fix: update BUSINESS-CONTEXT and CONTENT-STATUS to the current phone number, once the owner reconfirms it. Check that the Google Business Profile and other citations use the same number. Refresh site-structure.md so it matches the live state.

---

## Priority order
1. C2: confirm or remove the project dates (quick, high trust impact).
2. S3: contextual internal links between siblings, products and projects.
3. C3 and C4: collect real project facts and real customer questions from the owner, then write project stories and page-specific FAQs.
4. C5 and C6: correct the absolute production claim and clarify glazing placement.
5. S1, S2, S4, S5: H1 alignment, project metadata, `/projecten/` intro.
6. S8: Open Graph in BaseLayout.
7. D1: bring the docs in line with the live NAP.
8. C1: replace the placeholder reviews with a real, linked integration when the owner is ready.

All recommendations above stay within confirmed facts. Where content is missing (project details, customer questions, quotation requirements, glazing fitting), the fix is to ask the owner, not to write copy.
