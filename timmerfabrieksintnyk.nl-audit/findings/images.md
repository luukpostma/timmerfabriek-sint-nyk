# Images: timmerfabrieksintnyk.nl

Checked 2026-11-28. All 22 sitemap URLs were fetched with curl and the `<img>` tags were parsed. Sizes are the transfer size of each `src` fallback.

**Score: 90/100**

## Inventory

- 556 `<img>` tags across 22 pages, using 24 unique sources: 20 WebP and 4 SVG icons.
- 0 tags are missing width/height, so the images do not cause CLS.
- 440 tags have an empty alt. All of them are decorative SVG icons: arrow-right-small (396 uses) plus the menu and close icons (22 uses each).
- 8 tags use a bare `alt` attribute together with `aria-hidden="true"`. These are the decorative section backgrounds `Aannemer-hero` and `Overons`, and the markup is correct.
- All content photos have descriptive Dutch alt text. For example: "Donker houten kozijn met dubbele deur en vaste zijlichten in Noordwolde".
- Responsive `srcset` (768/1024/1448w) and `sizes` are present on 20 of 22 pages. The two pages without them have no raster images.
- The homepage hero image uses `loading="eager"` and `fetchpriority="high"`. Images below the fold use `loading="lazy"` and `decoding="async"`.

## What works

- The Astro `Image` pipeline produces WebP with hashed filenames, which suits immutable caching.
- Alt text is specific and names the product, the material and the place. That supports image search and accessibility.
- No raster image is served without dimensions.

## Findings

| Severity | Finding | Evidence | Fix |
|---|---|---|---|
| Low | The largest fallback `src` files are 215 to 334 KB | `Aannemer-hero` 334 KB, `Achtedeuren` 261 KB, `Garagedeuren` 231 KB, `Deurkozijnen` 215 KB at 1448w | `srcset` already serves smaller variants. As an optional step, lower the WebP `quality` (for example to 70) or add AVIF via `<Picture formats={['avif','webp']}>` for the largest hero and background images. |
| Low | No AVIF variants | Only WebP is emitted | Optional: AVIF typically saves another 20 to 30% on the large photos. |
| Info | The asset filename `Achtedeuren` is misspelled | `/_astro/Achtedeuren.*.webp` | Renaming it to `Achterdeuren` gives a small descriptive-filename benefit for image search. Rename carefully, because production is case-sensitive. |
| Info | `projecten-placeholder` is a placeholder image | `/_astro/projecten-placeholder.*.webp` | Replace it with a real project photo when one is available. |
