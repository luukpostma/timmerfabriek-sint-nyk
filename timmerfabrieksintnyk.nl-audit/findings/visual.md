# Visual / mobile audit (28-11-2026)
Pages: /, /kozijnen/, /contact/. Viewports 1440x900 and 375x812 (plus bundled 1920/1366/768 captures).
Screenshots: ../screenshots/ (`<page>-1440|375-fold|full|scrolled.png`, `home-375-menu-open.png`, bundled `*/timmerfabrieksintnyk_nl_{desktop,laptop,tablet,mobile}.png`).
Note: Chromium ran with sandbox (no sandbox warning). Bundled capture_screenshot.py has no 1440 preset, so 1440 was captured with a custom script run in the same managed venv.

## Pass
- No horizontal overflow at 375 or 1440 (scrollWidth = innerWidth on all 3 pages). Viewport meta present.
- H1 visible above the fold everywhere (home 40px mobile / 60px desktop; Kozijnen and Contact the same).
- Base text 16px or larger; no visible text below 14px.
- Layout shift: CLS 0 on mobile, below 0.002 on desktop (good).
- Mobile menu: toggle 48x48, works, "Offerte aanvragen" button (343x56) and main links (48px high) are good touch targets.
- Hero CTA buttons 56px high. Primary CTA text contrast good (white on green).

## Findings

### 1. Medium: Header is not sticky; CTA disappears on scroll
Evidence: header computed position is `relative`/`static`; after scrolling 1500px its top is -1500. On mobile the header holds only logo + hamburger, so there is no CTA or phone link in view after the first screen. Only the floating WhatsApp button persists.
Fix: make header `position: sticky; top: 0` (or show a compact sticky "Offerte aanvragen" on mobile). Note that sticky headers need scroll-padding-top for anchors.

### 2. Medium: "Offerte aanvragen" not above the fold on mobile for /kozijnen/ and /contact/
Evidence: at 375x812 the CTA is only in the closed menu on both pages; the first in-page CTA on /kozijnen/ is at y=6700. On / the hero CTA sits at y=598-654 (visible). Desktop: CTA is in the header on all pages (visible); homepage also has a hero CTA at y=627.
Fix: expose a compact CTA next to the hamburger on mobile, or add a CTA in the product-page hero. Contact page is itself the destination, so low impact there.

### 3. Medium: Small tap targets
Evidence (375 wide mobile unless noted):
- Footer links Kozijnen/Deuren/Schuifpuien/etc. 21px high, Privacyverklaring 18px, phone/email 28px, breadcrumb "Home" 18px.
- Mobile menu secondary links Projecten/Over ons/Voor aannemers/Contact 28px high.
- FAQ accordion buttons 26px high on desktop (653x26) and mobile (343x26) for questions that are single-line; the text is the only hit area.
- Desktop utility links (Projecten, Over ons, Voor aannemers, Contact) 20px high; submenu chevron buttons 24x48.
Fix: add padding/min-height of at least 44-48px (WCAG 2.5.8 requires 24px minimum, so these pass AA but fail the 48px guidance) on footer links, menu secondary links, breadcrumb and FAQ summary buttons.

### 4. Low: Homepage hero uses placeholder review data
Evidence: "4 Google reviews" with five stars in the hero (also above the fold on mobile). Per AGENTS.md this is unverified placeholder data; keep visible only until verified.

### 5. Low: Large hero height on mobile pushes content
Evidence: /kozijnen/ and /contact/ mobile H1 starts at y=174, and the dark hero takes about 285px before the intro section; the Kozijnen page shows only a breadcrumb + H1 and no value proposition or CTA in the first screen. Header height is 72px, so about 100px of empty space sits between header and breadcrumb.
Fix: reduce hero top padding on mobile and add one line of value proposition plus CTA to the /kozijnen/ hero.

### 6. Low: WhatsApp floating button overlaps content
Evidence: 56px circle fixed bottom right; at 375 it covers the right edge of content (e.g. the form heading area on /contact/, hero image on /kozijnen/). Does not block the hero CTAs on /. Fix: keep an offset/bottom padding on forms and the footer, and verify it does not cover form submit buttons.

### 7. Info: Homepage value proposition
H1 "Timmerfabriek voor houten maatwerk in Friesland" plus subline (Sint Nicolaasga, 20 jaar vakervaring, Noord-Nederland) and two CTAs ("Offerte aanvragen" primary, "Samenwerken als aannemer" secondary) are all above the fold at both sizes. Good. Desktop: 1440px fold shows hero H1 at y=267-471 and CTA at y=627-683.
Note: the product-card list on the homepage extends past the viewport (a product-card element reported right > viewport width at 1440; scrollWidth is still 1440, so it is likely an intentional carousel/overflow-hidden track; verify visually).

## Priority fixes
1. Sticky header or persistent mobile CTA (1, 2).
2. Increase hit areas for footer, breadcrumb, menu secondary links and FAQ buttons (3).
3. Tighten mobile hero spacing and add CTA to product hero (5).
