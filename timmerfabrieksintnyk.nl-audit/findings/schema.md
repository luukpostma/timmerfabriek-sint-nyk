# Schema.org / JSON-LD audit: timmerfabrieksintnyk.nl

Date: 2026-11-28. Scope: 22 URLs in urls.txt (live HTML fetched via curl, plus source in src/layouts/BaseLayout.astro).

## Score: 52 / 100

| Area | Score |
|---|---|
| Presence and syntax | 18/20 |
| Required/recommended properties (LocalBusiness) | 9/20 |
| NAP consistency (schema vs visible vs docs) | 5/20 (phone conflict with docs) |
| Page-type coverage (BreadcrumbList, WebSite, Service/Product) | 6/20 |
| Policy compliance (no deprecated, no fake ratings) | 14/20 (no violations; points held for missing per-page specificity) |

## Current implementation

- Single JSON-LD block, injected sitewide from BaseLayout.astro (server-rendered, no JS needed). Output is byte-identical on all 22 URLs (same hash), including `url` always set to the homepage.
- Block: `Carpenter` with name, url, telephone, email, PostalAddress (street, postalCode, locality, country).
- No Microdata/RDFa. No FAQPage, HowTo, AggregateRating or Review markup found (good). No other types on any page.
- JSON syntax valid, @context https, absolute URLs, no placeholder text.

| Page type | URLs | Schema present |
|---|---|---|
| Home | / | Carpenter only |
| Category/product pages | /kozijnen/, /deuren/, 9 detail pages, /schuifpuien/, /beglazing/, /vouwwanden/ | same Carpenter block, nothing page specific |
| Projects | /projecten/ + 2 detail pages | same block |
| Info/contact | /over-ons/, /voor-aannemers/, /contact/, /privacyverklaring/ | same block |

## Findings

### 1. CRITICAL (verify): phone number conflict between schema/site and docs
- Schema, footer, contact section, WhatsApp button and privacyverklaring all use `+31683418527` (06 83 41 85 27). Schema and visible content agree with each other.
- docs/BUSINESS-CONTEXT.md ("NAP definitive, 2026-08-17") states the confirmed number is 06 10 47 88 36 (`+31610478836`) and says the old number was replaced sitewide. The repo and live site still use the old one.
- Action: owner must confirm which number is correct, then update schema and visible content together. Do not change only the schema. (Not modified here.)

### 2. HIGH: `url` is the homepage on every page
Each page declares the same Carpenter entity, which is acceptable, but without an `@id` the entity cannot be referenced from page-level nodes. Add `@id` (`https://timmerfabrieksintnyk.nl/#organization`) and keep `url` as the homepage.

### 3. HIGH: missing entity properties backed by confirmed facts
Confirmed in BUSINESS-CONTEXT and safe to add: `legalName`? (NO, trading name only; skip), `taxID`/KvK via `identifier` (KvK 81150148 is published in the footer), `foundingDate` 2026-02 (trading name start, confirmed; optional), `description`, `knowsAbout`, `areaServed` (Friesland, Groningen, Drenthe, Flevoland: confirmed as primary area, phrase as primary, not exclusive), `logo` (Logo svg exists in /_astro hashed path; use a stable non-hashed PNG/SVG URL; Google prefers raster or SVG at least 112x112), `image`, `contactPoint`.
Do NOT add: openingHours, geo, priceRange, aggregateRating/review, sameAs (no confirmed profiles), employee/founder names (no personal names allowed).

### 4. MEDIUM: no BreadcrumbList
Visible breadcrumbs exist on category/detail pages (category-hero__breadcrumb in the HTML) but have no markup. Add BreadcrumbList on all pages with a visible breadcrumb. Can be generated in BaseLayout from the pathname or passed by the routes.

### 5. MEDIUM: no WebSite / WebPage nodes
Add a WebSite node (homepage) with `inLanguage: nl-NL` and `publisher` referencing the Carpenter @id. No SearchAction (the site has no search).

### 6. LOW: no Service/Product markup on product pages
Optional. A `Service` node per product page (provider = Carpenter @id, areaServed as above) is valid but yields no Google rich result and Offer/price data is not confirmed, so do not add Product/Offer. Keep descriptions strictly to confirmed facts (own production, delivery mainly Noord-Nederland, installation only in consultation).

### 7. LOW: `postalCode` format
"8521 MG" is acceptable for NL; optional normalisation not needed. Consider adding `addressRegion: "Friesland"`.

### 8. INFO: policy checks
- FAQPage: none present. FAQ content comes from the faqs collection as visible HTML only; do not add FAQPage markup (no Google rich result since 2026-05-07).
- HowTo / deprecated types: none. AggregateRating: none (correct, hero review data is unverified; keep it that way until a real Google Reviews integration exists).
- Carpenter is a valid schema.org subtype of HomeAndConstructionBusiness/LocalBusiness. Note Google's LocalBusiness rich result needs only name+address, so current block is eligible but minimal.
- `/privacyverklaring/` and `/404` carrying a Carpenter block is harmless; optional to restrict full entity to the homepage and use `@id` references elsewhere.

## Recommended JSON-LD

### A. Sitewide graph (replace the single block in BaseLayout.astro)
Phone value below uses the CURRENT site number; replace after finding 1 is resolved.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Carpenter",
      "@id": "https://timmerfabrieksintnyk.nl/#organization",
      "name": "Timmerfabriek Sint Nyk",
      "url": "https://timmerfabrieksintnyk.nl/",
      "description": "Kleinschalige timmerfabriek in Sint Nicolaasga voor houten maatwerk: kozijnen, deuren, schuifpuien en vouwwanden, met eigen productie.",
      "telephone": "+31683418527",
      "email": "info@timmerfabrieksintnyk.nl",
      "identifier": {
        "@type": "PropertyValue",
        "propertyID": "KvK",
        "value": "81150148"
      },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Bovenkuier 38",
        "postalCode": "8521 MG",
        "addressLocality": "Sint Nicolaasga",
        "addressRegion": "Friesland",
        "addressCountry": "NL"
      },
      "areaServed": [
        { "@type": "AdministrativeArea", "name": "Friesland" },
        { "@type": "AdministrativeArea", "name": "Groningen" },
        { "@type": "AdministrativeArea", "name": "Drenthe" },
        { "@type": "AdministrativeArea", "name": "Flevoland" }
      ],
      "knowsAbout": ["Houten kozijnen", "Houten deuren", "Houten schuifpuien", "Houten vouwwanden", "HR++ beglazing"],
      "logo": "https://timmerfabrieksintnyk.nl/logo.png"
    },
    {
      "@type": "WebSite",
      "@id": "https://timmerfabrieksintnyk.nl/#website",
      "url": "https://timmerfabrieksintnyk.nl/",
      "name": "Timmerfabriek Sint Nyk",
      "inLanguage": "nl-NL",
      "publisher": { "@id": "https://timmerfabrieksintnyk.nl/#organization" }
    }
  ]
}
```
Notes: `logo` URL is a placeholder path; only include once a stable public logo file exists (current logo is a hashed /_astro asset). Remove the property otherwise. `areaServed` is the confirmed primary area; keep copy elsewhere stating it is not an absolute limit.

### B. Per-page BreadcrumbList (example: /kozijnen/draairamen/)
Names must match the visible breadcrumb text.
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://timmerfabrieksintnyk.nl/" },
    { "@type": "ListItem", "position": 2, "name": "Kozijnen", "item": "https://timmerfabrieksintnyk.nl/kozijnen/" },
    { "@type": "ListItem", "position": 3, "name": "Draairamen" }
  ]
}
```

### C. Optional Service node (product pages, e.g. /schuifpuien/)
```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Houten schuifpui op maat",
  "serviceType": "Houten maatwerk",
  "url": "https://timmerfabrieksintnyk.nl/schuifpuien/",
  "provider": { "@id": "https://timmerfabrieksintnyk.nl/#organization" },
  "areaServed": { "@type": "AdministrativeArea", "name": "Noord-Nederland" }
}
```

## Priority order
1. Resolve phone number conflict (Critical, needs owner).
2. Add @id, areaServed, identifier, description, WebSite via @graph (High).
3. BreadcrumbList on pages with visible breadcrumbs (Medium).
4. Optional Service nodes (Low).
5. Keep: no FAQPage, no AggregateRating/Review, no HowTo, no openingHours/geo until confirmed.

Note: pages were fetched as static HTML (Astro static output), so JSON-LD is server-rendered; no browser rendering was needed and no sandbox warning applies.
