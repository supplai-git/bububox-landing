# Assembly Log -- Bububox

## Reference Site Applied

reference_url: https://www.oharchitecture.com.au/
reference_source: curated-library
extraction_dir: output/oh-architecture/
playwright_status: success
read_files:
  - source.html (1788 lines)
  - sections.json (6 sections)
  - computed-styles.json
  - animations.json
  - scroll-behavior.json
  - colors.json / fonts.json
reference_digest:
  - hero_pattern: Full-viewport background image with text overlay bottom-left, dark gradient, massive uppercase typography
  - grid_ratios: Full-bleed hero, content sections with generous padding (~160px), asymmetric 3/2 splits
  - section_rhythm: Hero 1800px, About 1151px, Works 3484px, Process 842px, Testimonials 949px, CTA 346px
  - motion_library: GSAP, GSAP ScrollTrigger, Lenis, CSS clip-path transitions
  - color_strategy: Near-white (#FCFCFC) body, near-black (#080807) accents, minimal color — adapted to Bububox black/white/red
sections_mapped_from_reference: 8 of 12 strategy sections inherit a reference pattern

## Section Mapping

| Strategy Section | Reference Match | Notes |
|-----------------|----------------|-------|
| Hero | Ref section 0 (hero_home_wrap) | Full-bleed image/video, text bottom-left, dark gradient overlay. Adapted: massive uppercase headline per approved mockup v3. |
| Stats Strip | NO MATCH | Built custom using reference's black section pattern + counter animations. |
| Services | Ref section 1 (about_home_wrap) | Adapted grid layout. 3 columns with 1px gap dividers. |
| Security | Ref section 2 (works_home_wrap) | Adapted asymmetric 3/2 split with image right. |
| Process | Ref section 3 (process_home_wrap) | Numbered steps with timeline feel, image right. |
| Wow Feature | NO MATCH | Custom interactive component, built from scratch. |
| Case Studies | Ref section 2 (works_home_wrap) | 2-column grid for case study cards. |
| About | Ref section 3 (process_home_wrap) | Timeline left, team cards right. |
| FAQ | NO MATCH | Custom accordion, inherits reference typography scale. |
| Final CTA | Ref section 5 (cta_wrap) | Full-width dark background, emotional headline, CTA. |
| Footer | Reference footer | Black bg, multi-column, stacked logos per CI. |
| Sticky CTA | N/A | Mandatory conversion element, fixed bottom bar. |

## 21st.dev Components Used

- section: hero
  component_id: SKIPPED
  component_name: N/A
  mcp_query: "hero video background"
  mcp_message: "Hero section for a B2B document archiving service... Full-bleed background image/video... Brutalist aesthetic, zero border-radius..."
  customizations: N/A
  reason: Reference layout (OH Architecture full-bleed hero with bottom-left text) too specific for any MCP match. 21st.dev hero components used centered or split layouts. Built custom from reference DOM.

- section: stats
  component_id: SKIPPED
  component_name: N/A
  mcp_query: "stats counter animated"
  mcp_message: "Animated stats/counter strip for a B2B landing page... 4 key metrics in horizontal row on black background..."
  customizations: N/A
  reason: MCP results (Moving Dot Card, CaseStudies with CountUp, RuixenStats) used complex chart/card patterns. Stats strip is simple 4-column grid with counter hook — built custom.

- section: services
  component_id: SKIPPED
  component_name: N/A
  mcp_query: "service cards icons"
  mcp_message: "Three service cards in a row for a B2B archiving company... Each card has SVG icon, heading, description..."
  customizations: N/A
  reason: MCP results (ServiceCarousel with Embla, ServiceCard with Framer Motion) added carousel/animation dependencies. Services section is a simple 3-column grid — built custom with CI-conform gap dividers.

- section: security
  component_id: SKIPPED
  reason: No query — reference's asymmetric split layout directly matched. Built custom.

- section: process
  component_id: SKIPPED
  reason: No query — reference's process_home_wrap pattern adapted with numbered steps.

- section: wow-feature
  component_id: SKIPPED
  reason: Interactive industry solution finder — fully custom React component with state management.

- section: case-studies
  component_id: SKIPPED
  reason: No query — reference's works grid adapted for case study cards.

- section: about
  component_id: SKIPPED
  reason: Timeline + team grid — custom layout combining reference patterns.

- section: faq
  component_id: SKIPPED
  reason: Simple accordion — custom implementation without external dependencies.

- section: final-cta
  component_id: SKIPPED
  reason: Reference CTA section adapted with dark overlay on background image.

- section: footer
  component_id: SKIPPED
  reason: CI-exact footer per ci.md — 3 columns, stacked logos, black background.

- section: sticky-cta
  component_id: SKIPPED
  reason: Mandatory conversion element — custom fixed bar with IntersectionObserver.

## CI Token Application

| Token | CI Value | Applied |
|-------|----------|---------|
| Primary accent | #FA4F19 | CTAs, hover states, brand markers, trust badges |
| Black | #000000 | Header right half, stats bg, footer bg, text |
| White | #FFFFFF | Header left half, hero text, footer text |
| Grey | #F5F5F5 | Section backgrounds |
| Border-radius | 0 | All elements — zero radius throughout |
| Shadows | none | No box-shadow anywhere |
| Font heading | MaaxBold (self-hosted WOFF2) | All headings, CTA buttons |
| Font body | MaaxMedium (self-hosted WOFF2) | Body text, descriptions |
| Transition | cubic-bezier(0.16, 1, 0.3, 1) | Primary easing from OH Architecture reference |
| Header | Split 50/50 white/black, 55/110px | Headroom-style scroll hide/show |

## Decisions

1. Hero layout changed from Layout A (split) to Layout B (full-bleed) per user request, matching OH Architecture reference.
2. Hero video integrated as background with poster fallback — 751KB compressed, well within 2MB budget.
3. Massive uppercase headline with mixed bold/medium weight per approved mockup v3.
4. All 21st.dev components skipped — reference's specific brutalist aesthetic and Bububox's zero-radius, zero-shadow CI made custom builds more appropriate than adapting heavily-styled library components.
5. Wow feature placed between Process and Case Studies per strategy.md.
6. Reference client strip uses text-only format (no logos available).
7. Team photos: Tom Ballaman uses Topaz-enhanced version (317px → 1268px → 1440px).
