# Local SEO findings: timmerfabrieksintnyk.nl

Tier 0 / free-tier only (no DataForSEO, no live GBP, no SERP or citation lookups). Fetched 22 URLs from urls.txt on 2026-11-28.

## Score: 46 / 100

| Dimension | Weight | Score | Note |
|---|---|---|---|
| GBP signals | 25 | 8 | No Maps link/embed, no GBP or review link on site; GBP existence unverified |
| Reviews and reputation | 20 | 6 | "4 Google reviews" in hero, unverified placeholder, not in schema, no links |
| Local on-page SEO | 20 | 14 | NAP in footer on all pages, region copy, 2 local project pages; no opening hours, no area statement on contact |
| NAP and citations | 15 | 10 | Fully consistent on site; citation presence not verifiable, new trade name |
| Local schema | 10 | 5 | Valid Carpenter, but thin (no geo, hours, areaServed, sameAs, @id, logo) |
| Local links and authority | 10 | 3 | No sameAs, no external profiles linked, no VDW Kozijnen link (none confirmed) |

## Business type and vertical
- Type: hybrid leaning SAB. Address is shown (footer, contact, privacy), but production and delivery are core, installation only by arrangement. Not a walk-in showroom, so do not present it as one.
- Vertical: home services / joinery (timmerfabriek). Primary area stated on-site: Noord-Nederland (Friesland, Groningen, Drenthe, Flevoland); delivery elsewhere by arrangement. Fits project policy.

## NAP consistency (22/22 pages checked)
| Source | Name | Address | Phone |
|---|---|---|---|
| Footer HTML (all 22) | Timmerfabriek Sint Nyk | Bovenkuier 38 (8521 MG Sint Nicolaasga) | 06 83 41 85 27, tel:+31683418527 |
| Contact page body | same | Bovenkuier 38, 8521 MG Sint Nicolaasga | 06 83 41 85 27 |
| JSON-LD (all pages) | same | Bovenkuier 38, 8521 MG, Sint Nicolaasga, NL | +31683418527 |
| WhatsApp link | n/a | n/a | wa.me/31683418527 |
No discrepancies. The only other number-like string is a form placeholder (0612345678), harmless. KvK 81150148 is in the footer.
Gap: no region (addressRegion "Friesland") in schema; address not written as a block with country on the page.

## Local schema
Found on every page (identical, sitewide): `Carpenter` with name, url, telephone, email, PostalAddress (street, postal code, locality, country).
- OK: subtype is a valid, specific LocalBusiness child; required properties present.
- Medium: missing `geo` (5 decimals), `openingHoursSpecification` (only if hours are confirmed), `areaServed` (Friesland, Groningen, Drenthe, Flevoland as AdministrativeArea), `image`/`logo`, `@id`, `sameAs` (once profiles exist), `addressRegion`, `identifier`/`taxID` for KvK.
- Low: same node repeated on all pages; fine, but give it a stable `@id` (https://timmerfabrieksintnyk.nl/#organization) so page-level schema can reference it.
- Risk: do NOT add `aggregateRating` until reviews are verified and match a real GBP (Google treats self-serving review markup on a LocalBusiness as ineligible anyway).
- Project pages (2) carry no Project/CreativeWork or Service schema; optional, low value.

## GBP signals visible from site
- Missing: Maps embed or "Route" link, GBP/Google review link, Google profile link anywhere (checked home, contact). Only wa.me and tel links.
- Hero shows "4 Google reviews" with no link and no markup. Per project rules this is unverified placeholder data: High risk (misleading claim, possible consumer-law and Google policy issue) until linked to a real GBP.
- Recommended GBP setup (cannot verify, check manually): primary category "Houtbewerkingsbedrijf"/"Timmerfabriek"-style or "Kozijnenfabrikant"/"Timmerman" (primary category is the top ranking factor; choose the one searchers use, test against competitors); secondary categories for deuren and kozijnen; service-area business settings with address hidden or shown consistently with the site (address is public on the site, so showing it is acceptable if visits are possible by appointment, otherwise hide it and set service areas); photos of workshop and projects; products section; posts.

## Review health
- Rating: not shown. Count: "4 Google reviews" (placeholder). Schema: none. Velocity and response rate: not assessable.
- Fix: verify the real count, link to the GBP review page, or remove the claim. Build a review request flow (WhatsApp/e-mail after delivery); steady cadence matters more than volume for a new name.

## Citation presence (not verified; no site: or live checks run)
Expect near zero for the "Timmerfabriek Sint Nyk" name, apart from KvK. Note the shared company with VDW Kozijnen: existing VDW listings may carry the same address or phone under another name. Decide deliberately (list the trade name as an additional name, keep NAP identical, avoid duplicate-listing conflicts).
Suggested sources, in order:
1. Google Business Profile (essential), Bing Places, Apple Business Connect.
2. KvK Handelsregister (already registered; verify trade name, address, and website).
3. Dutch directories: Telefoonboek.nl, Detelefoongids.nl, Yelp, Foursquare, Cylex, Openingstijden.nl, Goudengids/Gouden Gids, Bedrijvenpagina, Facebook and Instagram business pages, LinkedIn company page.
4. Industry: Werkspot and Bouwkompas (only if they want leads there; reviews cost-based), Houtinfo/branche listings, Vereniging/keurmerk listings only if actually certified (do not claim any).
5. Regional: Friesland business directories, gemeente De Fryske Marren or local ondernemersvereniging, local news or "nieuw bedrijf" press, supplier/glass/hardware partner pages.

## Project pages as local proof
- /projecten/ has 2 projects: Heerenveen (dubbele binnendeuren met glas) and Noordwolde (houten kozijn met dubbele deur). Both name the town in title, H1, copy, and image alt: good, genuine local proof, not doorway pages.
- Gaps: only 2 projects; no dates, product links back or forward verified in this pass; no customer quotes or review links. Add more real projects across Friesland, Groningen, Drenthe, Flevoland over time (each tied to a product and place), with GBP posts reusing them.

## Location pages
Single-location site, no city pages. Consistent with project policy; do not add doorway pages. Area coverage is handled in copy and `areaServed`.

## Findings (severity, evidence, fix)
1. High. Unverified review claim "4 Google reviews" in hero, no link or source. Fix: verify and link to GBP, or remove (needs explicit owner decision per AGENTS.md).
2. High. No GBP/Maps/route link on site (home, contact). Fix: after GBP is live, add "Route" link and a review link on contact; avoid heavy Maps iframe (CSP, performance), a plain link is enough.
3. High. GBP and Bing/Apple profile status unknown. Fix: create or claim, category and service-area settings as above, NAP identical to site.
4. Medium. Schema thin: add `@id`, `geo`, `areaServed`, `logo`/`image`, `addressRegion`, `sameAs` once profiles exist, `identifier` KvK.
5. Medium. No opening hours or "bezoek op afspraak" statement anywhere checked. Fix: add confirmed hours or appointment wording on /contact/ and in GBP; add `openingHoursSpecification` only if confirmed.
6. Medium. Citation base near zero (new trade name). Fix: seed Tier 1 and Dutch directories above with exact NAP; resolve overlap with VDW Kozijnen listings.
7. Medium. No social/external profile links in footer or schema (sameAs). Fix: after creating profiles, link them.
8. Medium. Only 2 project pages. Fix: add real, located projects; reuse as GBP posts and photos.
9. Low. Contact page does not state the service area next to NAP; homepage does. Fix: one line "Werkgebied: Noord-Nederland" on /contact/ (keep non-absolute wording).
10. Low. Dedicated service pages exist (kozijnen, deuren, schuifpuien, vouwwanden, beglazing): strong, keep; link them from GBP services/products.

## Limitations
Not assessed: live GBP data, categories, review velocity and response rate, local pack positions, citation existence and NAP on third-party sites, backlinks, proximity (largest ranking factor, outside our control). No DataForSEO. Page rendering used raw HTML fetch; no client-side widgets were detected, and none appear in the raw HTML. Saved fetched HTML in /Users/luuk/Documents/GitHub/timmerfabriek-sint-nyk/timmerfabrieksintnyk.nl-audit/pages/.
