# CI — Bububox
> Extracted from https://bububox.ch on 2026-04-17.
> Sources: Dembrandt (desktop + mobile), extract-design-tokens.js, extract-full-site.js, node-vibrant, CSS parsing.

## Colors

### Primary Palette
- **Brand Red/Orange:** `#FA4F19` / `rgb(250, 79, 25)` — accent color used for: active language indicator ("D"), hover state on nav/teasers (`bg-red`, `text-red`), mobile menu overlay background
- **Black:** `#000000` — header right half, footer, primary text color, teaser link backgrounds
- **White:** `#FFFFFF` — header left half, text on dark backgrounds, hero text

### Neutrals
- **Grey (Section BG):** `#F5F5F5` / `rgb(245, 245, 245)` — main content section backgrounds (`bg-grey`)
- **Text Primary:** `#000000` — all body text on light backgrounds
- **Text on Dark:** `#FFFFFF` — all text on black/red backgrounds
- **Border Default:** `rgb(229, 231, 235)` — Tailwind default border (barely visible, structural only)

### Gradients
None. The design is entirely flat color blocks.

### Color Temperature: Neutral-to-warm
The dominant palette is stark black/white with a warm orange-red accent. The photography has warm tones (brown cardboard, warm wood shelving) which the vibrant analysis confirms: DarkMuted=#402e21 (warm brown).

**Source confidence:**
- `#FA4F19` confirmed by: CSS class `.bg-red` + `.text-red`, Playwright DOM scan (hover/focus), design-tokens vibrant analysis (#fa4f19)
- `#000000` confirmed by: Dembrandt (89x), Playwright (141x text, 6x bg), CSS `.bg-black`
- `#F5F5F5` confirmed by: Playwright (4x bg), CSS `.bg-grey`

## Typography

### Font Families
- **Headlines:** Maax Bold (`maaxbold`) — weight: 400 (font is inherently bold), source: self-hosted WOFF2 (`/fonts/205TF-Maax-Bold.woff2`)
- **Body:** Maax Medium (`maaxmedium`) — weight: 400 (font is inherently medium), source: self-hosted WOFF2 (`/fonts/205TF-Maax-Medium.woff2`)
- **Designer:** Damien Gautier, 205TF (commercial typeface, Copyright 2012-2021)
- **No fallback fonts declared** — just the custom family names with sans-serif system fallback

### Scale (exact computed values)

| Level | Mobile | Tablet (md:768px+) | Desktop (lg:1024px+) |
|-------|--------|---------------------|----------------------|
| text-poster | 80px / 80px | — | — |
| H1 / text-lg | 32px / 32px | 30px / 30px | **60px / 58px** |
| H2 / text-lg | 32px / 32px | 30px / 30px | **60px / 58px** |
| H3 / text-md | 20px / 22px | 20px / 22px | **32px / 38px** |
| Body / text-md | 20px / 22px | 20px / 22px | **32px / 38px** |
| Body Small / text-sm | 15px / 17px | 15px / 17px | **22px / 26px** |

### Text Styling
- Headings: sentence case (no text-transform)
- Body text: sentence case
- No letter-spacing applied anywhere
- All font-weight: 400 (weight is baked into the font file names)

**Font source:** `maaxbold` and `maaxmedium` confirmed by `document.fonts` API. WOFF2 files verified as real TrueType font binaries.

### Font Files (self-hosted)
- `public/fonts/205TF-Maax-Bold.woff2` — verified binary
- `public/fonts/205TF-Maax-Medium.woff2` — verified binary

## Logo

### Primary Logo
- **Format:** Inline SVG (uses `currentColor` for fill — adapts to text color of parent)
- **Viewbox:** `0 0 2000 441.5` (aspect ratio ~4.53:1)
- **Header dimensions:** 271.8px x 60px (desktop)
- **File:** `assets/ci/logos/bububox-logo.svg`
- **Character:** Custom geometric letterforms — lowercase "bububox" with distinctive 'b' shapes containing circular counters, 'u' with horseshoe shapes, 'o' as perfect circle, 'x' as rotated cross

### Variants
- **Header (white bg half):** Black fill (currentColor inherits black text)
- **Footer (black bg):** White fill (currentColor inherits white text)
- **Mobile menu (red bg):** White fill
- No separate logo marks — the full wordmark is always used

### Logo Surround Element
- None. The logo sits directly on the white background with no decorative element.

### Favicon
- SVG: `assets/ci/logos/favicon.svg`
- PNG 96x96: `assets/ci/logos/favicon-96x96.png`
- Apple touch icon: 180x180

## Layout & Spacing

### Spacing Scale (custom Tailwind theme)

| Token | Mobile | Tablet (md:768px+) | Desktop (lg:1024px+) |
|-------|--------|---------------------|----------------------|
| blockSmallMobile | 10px | — | — |
| blockSmall | — | 25px | 25px |
| blockLargeMobile | 25px | — | — |
| blockLarge | — | 60px | 60px |

### Content Width
- No max-width constraint. Content runs edge-to-edge.
- Text sections use padding (blockSmall/blockSmallMobile) for margins.

### Border-Radius Audit
**ZERO border-radius on the entire site.**
- Images: 0 (sharp corners)
- Cards/containers: 0
- Buttons: N/A (no traditional buttons exist)
- Everything is sharp-edged, rectangular, brutalist.

### Shadows
**None.** No box-shadow on any element. Flat design throughout.

## Header

### Structure
- **Total height:** 55px mobile / 110px desktop
- **Layout:** Split 50/50 — left half white (logo), right half black (nav + hamburger)
- **Position:** Sticky top (z-index: 100)
- **Scroll behavior:** Headroom.js — header hides on scroll down (`headroom--unpinned`), shows on scroll up (`headroom--top`)
- **Scroll transition threshold:** ~50px scroll distance
- **Nav transition:** `transform 0.2s linear`

### Logo in Header
- **Height:** Fills left half
- **Position:** Left-aligned with 10px mobile / 25px desktop padding
- **Color:** Black (currentColor)

### Nav Links (desktop, right half)
- **Font:** maaxbold
- **Font-size:** text-md (20px mobile, 32px desktop)
- **Color:** White on black background
- **Links visible:** "Kunden-Login" (external, arrow icon), "D" (active, red text), "E" (white), "Kontakt"
- **Active language:** Red text (`text-red` = #FA4F19)

### Hamburger Menu
- **Icon:** Three horizontal bars (5px h mobile, 12px h desktop), white on black
- **Animation:** Top/bottom bars rotate 45deg to form X, middle bar fades
- **Transition:** CSS transform

### Mobile Menu (opened)
- **Background:** Brand red (#FA4F19) — full overlay from right side
- **Width:** 100% mobile, 50% desktop (right half)
- **Font size:** text-lg (32px mobile, 60px desktop)
- **Links:** "Unser Angebot", "Sicherheit & Datenschutz", "Losungen & Referenzen", "Uber Bububox"
- **Border:** 1px white border-top/bottom on link list
- **Transition:** x-collapse.duration.400ms (Alpine.js collapse)

### Extracted Nav
- File: `public/nav-extracted.html`
- Screenshot: `public/nav-extracted.png`
- Metadata: `public/nav-extracted-metadata.json`
- Nav height: 110px
- JS behaviors: Headroom scroll transition detected

## Buttons

**There are NO traditional buttons on the site.** All CTAs are styled as text links:

### Primary CTA Pattern ("Mehr dazu" link)
- **Format:** Full-width block link with text + arrow SVG icon
- **Font:** maaxmedium (text-sm size class)
- **Default state (on light bg):** Black text, no background
- **Default state (on dark bg):** White text, black background (`md:bg-black md:text-white`)
- **Hover state:** Red background, white text (`lg:hover:bg-red lg:hover:!text-white`)
- **Padding:** blockSmallMobile (10px) mobile / blockSmall (25px) desktop
- **Arrow icon:** Custom SVG (diagonal arrow pointing top-right, viewBox 200x199.63)
- **No border, no shadow, no border-radius**

### Arrow SVG Icon (used in all CTAs)
```svg
<svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 199.63">
  <path d="M38.39 47.9V0H200v161.24h-48.26V83.73L35.47 199.64 0 164.17 116.64 47.9H38.39Z" fill="currentColor"/>
</svg>
```

## Cards / Teaser Pattern

### Teaser Block (homepage sections)
- **Layout:** 50/50 split — text half + image half, alternating left/right
- **Text section:** H2 (text-lg, maaxbold) + link block
- **Image section:** Full-width image, no border-radius, no shadow
- **Hover interaction:** Second image slides up from bottom, revealing an alternate photo
  - Transform: `translate-y-full` → `translate-y-0`
  - Transition: `duration-300 ease-[cubic-bezier(.4,0,.2,1)]`
- **On hover, the text link also turns red** (via Alpine.js x-data hover state)
- **No card container** — no border, no shadow, no padding around image

## Footer

### Structure
- **Background:** Black (#000000)
- **Height:** Full viewport height (100svh)
- **Padding:** blockSmallMobile (10px) mobile / blockSmall (25px) desktop (no top padding)
- **Font:** maaxbold
- **Text color:** White
- **Text size:** text-sm (15px mobile → 22px desktop)

### Content Layout
- Three columns (flex-row on sm+):
  - Col 1 (min-w 26%): Address + phone + email
  - Col 2 (min-w 25%): Impressum, Datenschutzerklarung, Jobs links
  - Col 3 (min-w 20%): Certifications (ISO 9001, GoodPriv@cy)

### Decorative Element
- Multiple stacked Bububox logo SVGs (10 copies) fill the remaining footer space
- Each logo: max-w 85-90%, white, with slight mt-3 spacing
- Logos appear sequentially based on viewport height (Alpine.js intersection logic)
- This creates a striking visual pattern of repeated wordmarks

### Footer Transition
- **Type:** Hard edge (no decorative transition)
- No wave, no gradient, no divider — straight black footer against grey/white content

### Extracted Footer
- File: `public/footer-extracted.html`
- Screenshot: `public/footer-extracted.png`
- Metadata: `public/footer-extracted-metadata.json`

## Animations & Interactions

### Transitions (frequency-ranked from CSS)
- `all`: 271x (Tailwind default)
- `0.15s cubic-bezier(0.4, 0, 0.2, 1)`: 31x — **primary transition timing**
- `0.3s cubic-bezier(0.4, 0, 0.2, 1)`: 13x — used for teaser image reveals
- `opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)`: 1x — menu item fade-in
- `opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1) 0.5s`: 1x — menu sub-nav delayed fade
- `transform 0.2s linear`: 1x — headroom nav hide/show

### Scroll Animations
- **Headroom.js:** Nav hides on scroll down, reappears on scroll up
- **ScrollMagic:** Used for H2 pin effect (text stays pinned while content scrolls)
- **Lenis:** Smooth scroll library (class on `<html>`)
- **Footer logos:** Appear based on viewport intersection (Alpine.js)

### Hover States
- Teaser images: second image slides up from bottom
- Teaser text links: background turns red, text turns white
- Nav right half: `lg:hover:bg-red` (entire right half turns red on hover)
- Hamburger bars: transform animation to X shape

### No keyframe animations
Zero @keyframes defined in the CSS. All motion is transition-based.

## Page Rhythm

### Section Flow (homepage)
1. **Header** — sticky, 110px, split white/black
2. **Hero** — full viewport height minus header, full-bleed image, white H1 bottom-left
3. **Lead text** — grey bg, blockLargeMobile/blockLarge padding, maaxbold body text
4. **Text + Content block** — grey bg, 50/50 split (pinned H2 left, body text right)
5. **Stats bar** — grey bg, 4-column grid (80 / Swiss cross / 8 / 40), maaxmedium poster text
6. **Teaser: Unser Angebot** — 50/50 image/text, hover image swap
7. **Teaser: Sicherheit & Datenschutz** — 50/50 text/image (reversed)
8. **Teaser: Losungen & Referenzen** — 50/50 image/text
9. **Teaser: Uber Bububox** — 50/50 text/image (reversed)
10. **Footer** — full viewport, black, stacked logos

### Section Backgrounds
- Hero: Full-bleed photograph
- All content sections: `#F5F5F5` (bg-grey)
- Teasers: Text half on `#F5F5F5`, link block on `#000000` (desktop)
- Footer: `#000000`

## Price Display Format
- **Currency:** CHF (Swiss Francs)
- **Thousand separator:** `'` (Swiss standard: 1'000)
- **No pricing visible on homepage** — pricing likely on subpages or by request

## Link Styles

### Body Text Links
- Color: Black (#000000)
- Underline: none
- Font: maaxbold (inherits)
- No hover color change documented

### Footer Links
- Color: White (#FFFFFF)
- Underline: none
- Arrow icon appears after external links

### CTA Links (Mehr dazu)
- See "Buttons" section above — these are the primary interactive elements

## Icon Style
- **Arrow icon:** Custom SVG, diagonal top-right arrow
- **Swiss cross:** External SVG (`/files/Icons/Schweizerkreuz.svg`) — 80-120px, used in stats section
- **No icon library** (no Lucide, no FontAwesome, no Phosphor)
- **No icon containers** — icons are inline with text

## Frameworks Detected
- **Tailwind CSS** (custom theme with blockSmall/blockLarge spacing tokens, custom text sizes)
- **Alpine.js** (x-data, x-show, x-collapse, @click, @mouseover)
- **Headroom.js** (scroll-aware sticky header)
- **keen-slider** (slide/carousel framework)
- **ScrollMagic** (scroll-triggered pin effects)
- **Lenis** (smooth scroll)
- **CraftCMS / SEOmatic** (backend, meta generator tag)

## Tone
- **Language:** German (Swiss German, de-CH)
- **Formality:** Formal (Sie) — "Ihre Dokumente", "Wir sorgen fur"
- **Visual tone:** Brutalist, confident, industrial — large type, sharp edges, black/white contrast, no decorative elements
- **Photography style:** Documentary, warm-toned photos of archive rooms, boxes, shelving, workers
