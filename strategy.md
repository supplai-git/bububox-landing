# Strategy -- Bububox
> Built from ci.md, content.md, analysis.md on 2026-04-17.

## Seasonal Context

- **Today's date:** 2026-04-17
- **Active window:** Year-round service (no seasonality)
- **Season chosen:** N/A -- archiving services are not seasonal
- **Hero image:** organisierte-strukturierte-Archivierung-von-Dokumenten.jpeg (worker carrying branded boxes, 4096x2732, strong composition, human element)

---

## 1. Conversion Goal

**Primary action:** Request a consultation / contact for a tailored archiving solution ("Beratung anfordern")

**Secondary action:** Call directly (+41 44 940 35 70)

This is a B2B lead generation page. No self-service purchase flow. The visitor must feel confident enough to initiate contact with a named person.

---

## 2. Audience Profile

| Dimension | Value |
|-----------|-------|
| **Who** | Operations managers, compliance officers, C-suite at regulated Swiss businesses (banks, law firms, healthcare, public institutions) |
| **Awareness level** | Solution Aware -- they know they need external archiving, they're comparing providers |
| **Primary pain** | Regulatory compliance risk. They need FINMA-/ISO-conformant archiving and fear audit failures, data breaches, or losing access to critical documents |
| **Secondary pain** | Internal chaos -- documents scattered across locations, no central system, retrieval takes too long |
| **Emotional state on arrival** | Cautious, comparison-shopping, skeptical. B2B buyers trust evidence, not promises |
| **Objections** | (1) "Are they actually secure enough for our regulatory requirements?" (2) "Can they handle our specific industry?" (3) "Will we have fast access to our documents when we need them?" (4) "Who is this company -- are they established and reliable?" (5) "What does this cost?" |
| **Traffic temperature** | Warm -- likely branded search ("Dokumentenarchivierung Zuerich"), referral from a reference client, or industry directory |
| **Device** | Desktop-primary (B2B decision-makers research at work), but mobile must be flawless for follow-up |

---

## 3. Page Intent

**Type:** Lead generation (consultation request)
**Hero strategy:** Value exchange -- "Get a tailored archiving solution for your organization"
**Headline focus:** Security + compliance + Swiss reliability
**CTA type:** "Beratung anfordern" / "Jetzt Kontakt aufnehmen"

---

## 4. Copy Framework

**Framework:** 4Ps (Problem -- Promise -- Proof -- Proposal)

**Why 4Ps:** This is a structured B2B, high-trust, consultation-driven offer. The visitor needs:
1. **Problem** -- validation that their archiving challenge is real and risky
2. **Promise** -- Bububox handles everything (physical + digital, FINMA-compliant)
3. **Proof** -- certifications, named clients, case studies, 80+ years heritage
4. **Proposal** -- clear path to a tailored solution via personal consultation

---

## 5. Hero Layout Decision

- **Layout:** B (Full-Bleed Image/Video with Text Overlay)
- **Rationale:** Following OH Architecture reference -- the full-bleed immersive hero with massive typography creates a bold, architectural first impression that matches Bububox's brutalist CI. The archive warehouse photography is cinematic enough to carry the full viewport. Headline is a design element, not just text -- massive uppercase, tight letter-spacing, mixed bold/medium weight creating visual rhythm.
- **Product image:** organisierte-strukturierte-Archivierung-von-Dokumenten.jpeg (4096x2732, worker with boxes in archive aisle, strong vanishing-point composition)
- **Background:** Full-bleed hero image with dark gradient overlay from bottom (70% opacity) for text readability
- **Hero video:** Optional micro-motion loop (V1 from media-plan) plays as background, poster frame as fallback
- **Typography treatment:** Massive uppercase headline (60-80px mobile, 100-120px desktop), tight letter-spacing (-0.03em), stacked lines filling width. Key phrase "IHRE DOKUMENTE" in medium weight, rest in bold -- creates visual hierarchy within the headline itself.
- **Reference:** OH Architecture (oharchitecture.com.au) -- approved hero mockup at mockups/hero-preview-v3.png

---

## 6. Section Order & Content Direction

### Section Flow

```
1.  STICKY HEADER -- Logo left (white bg) | Anchor links + CTA right (black bg)
2.  HERO -- Kicker + H1 + subheadline + 2 CTAs + 3 trust badges
3.  STATS STRIP -- 4 animated counters (80+ Jahre, 8 Archivraeueme, 40km Akten, 3. Generation)
4.  SERVICES -- 3 service pillars with icons + descriptions + individual CTAs
5.  SECURITY & COMPLIANCE -- Certifications grid + archive room specs + FINMA badge
6.  PROCESS -- 3-step "Analyse > Loesungen > Realisierung" with timeline visualization
7.  WOW FEATURE -- Interactive Archive Solution Finder (see wow feature section)
8.  CASE STUDIES -- AJB + Viseca with key metrics + reference client logo strip
9.  ABOUT / HERITAGE -- Company history timeline (1941-2025) + team grid + sustainability
10. FAQ -- 6-8 questions addressing top objections
11. FINAL CTA -- Emotional close + consultation form + direct phone + CEO contact
12. FOOTER -- Black bg, 3-column layout, stacked logo pattern (per CI)
```

### Section Details

#### 1. Sticky Header
- CI-exact: split 50/50 white/black, logo left, nav right
- Anchor links: Angebot, Sicherheit, Referenzen, Kontakt
- Primary CTA button in header: "Beratung anfordern" (red bg #FA4F19, white text)
- Headroom.js behavior: hide on scroll down, show on scroll up
- Height: 55px mobile / 110px desktop

#### 2. Hero Section
- **Kicker:** "Sichere Dokumentenarchivierung in der Schweiz"
- **H1:** "Wir archivieren, lagern und digitalisieren Ihre Dokumente"
- **Subheadline:** "Massgeschneiderte Archivloesungen mit Schweizer Qualitaetsgarantie -- ISO 9001 zertifiziert, FINMA-konform, seit ueber 80 Jahren."
- **Primary CTA:** "Beratung anfordern" (red bg #FA4F19)
- **Secondary CTA:** "Unser Angebot entdecken" (text link with arrow, anchors to services)
- **Sub-CTA text:** "Kostenlose Erstberatung -- persoenlicher Ansprechpartner"
- **3 Trust badges:**
  1. "ISO 9001 zertifiziert" + Zertifikate.svg icon
  2. "FINMA-konform" + Datensicherheit-und-Datschutz.svg icon
  3. "80+ Jahre Erfahrung" + Schweizerkreuz.svg icon
- Trust badge shape: sharp rectangle (0 border-radius per CI)
- **Hero image:** Full-bleed organisierte-strukturierte-Archivierung-von-Dokumenten.jpeg with dark gradient overlay
- **Typography:** Massive uppercase, mixed bold/medium weight, tight letter-spacing (per approved mockup v3)

#### 3. Stats Strip
- Background: #000000 (black, high contrast moment)
- Text: white, maaxbold
- 4 animated counters (scroll-triggered count-up):
  1. **80+** -- "Jahre Erfahrung"
  2. **8** -- "Archivraeueme"
  3. **40** -- "Laufkilometer Akten"
  4. **3.** -- "Generation Familienunternehmen"
- Swiss cross icon between stat 1 and 2

#### 4. Services Section
- **Kicker:** "Unser Angebot"
- **H2:** "Drei Saeulen fuer Ihre Archivierung"
- 3 service cards, each with:
  - SVG icon (physische-Archivierung.svg, Digitalisierung-Scanning-Archivgut.svg, Beratung-durch-Mitarbeitende.svg)
  - Service name (H3)
  - 2-3 sentence description from content.md
  - "Mehr erfahren" link (black text, arrow icon, hover: red bg)
- Layout: 3 columns desktop, single stack mobile
- Background: #F5F5F5

**Service card content:**

1. **Physisches Archivieren**
   "Fachgerechte Archivierung Ihrer Dokumente in klimatisierten, einbruchsicheren Archivraeuemen. Von der Registratur bis zur langfristigen Lagerung -- alles aus einer Hand."

2. **Digitalisieren von Archivgut**
   "Grossvolumen-Digitalisierung und Scanning on Demand. Ihre physischen Dokumente werden professionell digitalisiert und ueber unser Kundenportal jederzeit abrufbar."

3. **Beratung & Konzeption**
   "Individuelle Analyse Ihrer Beduerfnisse, Entwicklung von Ordnungskonzepten und Registraturplaenen. Wir beziehen die spezifischen Anforderungen Ihrer Branche ein."

#### 5. Security & Compliance Section
- **Kicker:** "Sicherheit & Datenschutz"
- **H2:** "Hoechste Sicherheitsstandards fuer Ihre sensiblen Daten"
- **Layout:** Left side: text + certification grid. Right side: Archivmagzin.jpeg (massive concrete archive door -- conveys fortress-level security)
- **Certification grid (2x2):**
  1. ISO 9001:2015 -- "Jaehrlich extern geprueftes Qualitaetsmanagementsystem"
  2. GoodPriv@cy:2018 -- "Zertifiziertes Datenschutzguetesiegel"
  3. FINMA-konform -- "Konform mit FINMA-Rundschreiben 2018/3, geprueft durch BDO AG"
  4. IQNet -- "International anerkannte Zertifizierung"
- **Archive room specs** (key highlights in icon+text format):
  - "Stahlbeton, keine Fenster" (massive construction)
  - "Widerstandsklasse RC3, Fingerprint + Code" (intrusion protection)
  - "Automatische Brandmeldeanlagen" (fire protection)
  - "ISO 27001 zertifizierte Rechenzentren" (IT security)
- CTA: "Sicherheitskonzept anfordern" (secondary style)

#### 6. Process Section
- **Kicker:** "So arbeiten wir"
- **H2:** "In drei Schritten zu Ihrer massgeschneiderten Archivloesung"
- 3 numbered steps (horizontal timeline desktop, vertical stack mobile):
  1. **Analyse** -- "Wir erfassen und analysieren Ihre individuellen Beduerfnisse, pruefen Ihren Bestand und entwickeln ein passendes Ordnungskonzept."
  2. **Loesungen** -- "Von Registratur ueber fachgerechte Archivierung bis zu Digitalisierung und Scanning on Demand -- alles abgestimmt auf Ihre Branche."
  3. **Realisierung** -- "Flexible Umsetzung: Wir uebernehmen komplett, arbeiten gemeinsam mit Ihnen oder beziehen Partner ein. Immer kundenorientiert."
- Image alongside: passende-Ordungssysteme-Struktur-Registratur-Erschliessung.jpeg (workers organizing archive boxes)
- CTA after steps: "Jetzt Beratung anfordern"

#### 7. Wow Feature Section
- See "Wow Feature" section below
- Placement: after process, before case studies
- Purpose: answers "Will this work for MY specific industry/situation?"

#### 8. Case Studies + References
- **Kicker:** "Unsere Referenzen"
- **H2:** "Vertrauen regulierter Branchen -- seit Jahren"
- **2 featured case studies:**

  **AJB Kanton Zuerich:**
  - Tag: "Oeffentliche Verwaltung"
  - H3: "Zentrale Archivloesung fuer 25 Standorte"
  - Key metrics: "25 Standorte | 2000+ Laufmeter | 24h Lieferung | Seit 2016"
  - 2-3 sentence summary
  - Image: Archivierungsprozesse-und-zentrale-Archivloesungen.jpeg

  **Viseca:**
  - Tag: "Finanzdienstleister / FINMA"
  - H3: "FINMA-konforme Neuorganisation der Archivierung"
  - Key metrics: "FINMA-konform | ISO/GoodPriv@cy zertifiziert | Seit 2016"
  - 2-3 sentence summary
  - Image: zentrale-Archivloesungen.jpeg

- **Reference client strip** (below case studies):
  - 5 client names in a horizontal row: AFRY Schweiz AG, Schulthess Klinik, AJB Kanton Zuerich, Viseca, MME Legal Tax Compliance
  - Note: no logos available -- use text-based client strip with industry tags
  - Styled as: company name + 1-line industry descriptor

- CTA: "Werden Sie Teil unserer Referenzkunden"

#### 9. About / Heritage Section
- **Kicker:** "Ueber Bububox"
- **H2:** "Ein Familienunternehmen seit 1941"
- **Left:** Company history timeline (4 milestones):
  1. 1941 -- Gruendung Bubu AG (Anfaenge-der-Bubu-AG.jpeg)
  2. 2010 -- Gruendung archivzuerich
  3. 2016 -- Rebranding zu archivsuisse
  4. 2025 -- Namenswechsel zu Bububox (Schritt-in-die-Selbststaendigkeit.jpeg)
- **Right:** Team grid (CEO + CFO + CTO -- 3 key leadership)
  - B&W photos, name, role, direct phone
  - Christian Burkhardt (CEO), Monika Knecht (CFO), Tom Ballaman (CTO)
- **Sustainability mention:** Brief note + Nachhaltigkeit.jpeg (solar panels)
- **Vision quote:** "Wir bewahren nicht nur Ihre Daten, sondern auch das, was diese fuer Sie bedeuten."

#### 10. FAQ Section
- **H2:** "Haeufig gestellte Fragen"
- Background: #F5F5F5
- 7 questions (accordion format, one open at a time):

1. **"Welche Branchen betreuen Sie?"**
   "Wir arbeiten mit Banken, Anwaltskanzleien, Ingenieurbueros, dem Gesundheitswesen, Immobiliengesellschaften, Finanzdienstleistern, Vereinen und oeffentlich-rechtlichen Institutionen. Unsere Prozesse sind speziell auf regulierte Branchen ausgerichtet."

2. **"Sind Ihre Prozesse FINMA-konform?"**
   "Ja. Wir arbeiten konform mit dem FINMA-Rundschreiben 2018/3. Alle Mitarbeitenden haben eine Vertraulichkeitserklaerung gemaess Bankengesetz Art. 47 unterzeichnet. Die Konformitaet wird regelmaessig durch BDO AG extern geprueft."

3. **"Wie schnell kann ich auf archivierte Dokumente zugreifen?"**
   "Ueber unser verschluesseltes Kundenportal koennen Sie jederzeit Dokumente abrufen. Physische Dossiers liefern wir innerhalb von 24 Stunden an Ihren Standort. Scanning on Demand ist ebenfalls verfuegbar."

4. **"Wie sicher sind Ihre Archivraeueme?"**
   "Unsere 8 Archivraeueme an 3 Standorten im Zuercher Oberland sind in Stahlbetonbauweise ohne Fenster errichtet. Widerstandsklasse RC3, Zutrittskontrolle mit Code und Fingerprint, Videoueberwachung, automatische Brandmeldeanlagen und klimatisierte Bedingungen (7-24 Grad C, 40-60% Luftfeuchtigkeit)."

5. **"Bieten Sie auch Digitalisierung an?"**
   "Ja. Wir digitalisieren Grossvolumen und bieten Scanning on Demand. Ihre Dokumente sind danach ueber unser sicheres Kundenportal jederzeit digital abrufbar."

6. **"Was kostet die Archivierung?"**
   "Die Kosten haengen von Ihrem individuellen Bedarf ab -- Volumen, Sicherheitsanforderungen, Zugriffsfrequenz und gewuenschte Dienstleistungen. Kontaktieren Sie uns fuer ein unverbindliches Erstgespraech, in dem wir eine massgeschneiderte Loesung fuer Sie entwickeln."

7. **"Wie lange ist die Mindestvertragslaufzeit?"**
   "Die Mindestlaufzeit betraegt 18 Monate. Danach verlaengert sich der Vertrag automatisch mit einer Kuendigungsfrist von 6 Monaten zum Jahresende."

#### 11. Final CTA Section
- **Background:** sichere-Archivierung-von-Archivalien-Dokumenten.jpeg with dark overlay (70% black)
- **H2:** "Ihre Dokumente verdienen den besten Schutz"
- **Subtext:** "Lassen Sie uns gemeinsam die passende Archivloesung fuer Ihr Unternehmen finden. Persoenlich, massgeschneidert und mit Schweizer Qualitaetsgarantie."
- **Primary CTA:** "Beratung anfordern" (red bg #FA4F19)
- **Secondary:** "Oder rufen Sie uns an: +41 44 940 35 70" (tel: link)
- **Contact person:** Christian Burkhardt, CEO -- with photo thumbnail
- **Trust line:** "ISO 9001 | GoodPriv@cy | FINMA-konform | Seit 1941"

#### 12. Footer
- Per CI: black bg (#000000), white text, maaxmedium
- 3 columns:
  1. Address, phone (tel: link), email (mailto: link)
  2. Impressum, Datenschutzerklaerung, Jobs links
  3. ISO 9001, GoodPriv@cy certifications
- Stacked bububox logo SVGs filling remaining space (CI signature pattern)

---

## 7. CTA Strategy

### Button Specs
- Background: #FA4F19 (brand red/orange -- ONLY used on CTAs)
- Text: white, maaxbold
- Border-radius: 0 (per CI -- zero border-radius everywhere)
- Height: 52px mobile, 56px desktop
- No shadow (per CI -- zero shadows)
- Hover: background darkens to ~#E04515, transition 0.15s cubic-bezier(0.4, 0, 0.2, 1)
- Arrow SVG icon appended (per CI CTA pattern)

### CTA Text
- **Primary:** "Beratung anfordern" (Request consultation)
- **Secondary:** "Jetzt Kontakt aufnehmen" (Get in touch now)
- **Header:** "Kontakt" (short, fits header)
- **After services:** "Mehr erfahren" (Learn more -- per CI pattern)
- **Final:** "Beratung anfordern" (restates primary)

### Placement (5 touchpoints)
1. **Header** -- "Kontakt" button (always visible)
2. **Hero** -- "Beratung anfordern" + "Unser Angebot entdecken" anchor
3. **After process section** -- "Jetzt Beratung anfordern"
4. **After case studies** -- "Werden Sie Teil unserer Referenzkunden"
5. **Final CTA block** -- "Beratung anfordern" + phone number

### Friction Reducers
- Hero: "Kostenlose Erstberatung -- persoenlicher Ansprechpartner"
- Process: "Unverbindlich und kostenlos"
- Final CTA: "Ihr Ansprechpartner: Christian Burkhardt, CEO" + photo
- Near all CTAs: "ISO 9001 | FINMA-konform" micro-badges

### Sticky Mobile CTA Bar
- Appears after scrolling past hero CTA
- Height: 56px
- Content: "Beratung anfordern" (full-width red button)
- Background: white with subtle top border
- z-index above content, below header

---

## 8. Trust & Proof Strategy

### Trust Foundation (no reviews exist -- certifications + heritage carry the weight)

Since zero external reviews or testimonials exist, trust is built entirely through:

1. **Certifications** (strongest available signal) -- ISO 9001, GoodPriv@cy, IQNet, FINMA. Displayed prominently in:
   - Hero trust badges (3 badges)
   - Dedicated security section (certification grid)
   - Final CTA trust line
   - Footer

2. **Named reference clients** (second strongest) -- AFRY, Schulthess Klinik, AJB, Viseca, MME. Displayed in:
   - Case studies section (AJB + Viseca with details)
   - Reference client strip (all 5 names)

3. **Heritage** (third strongest) -- 80+ years, 3rd generation, family-owned. Displayed in:
   - Stats strip (animated counters)
   - About section (history timeline)
   - Hero subheadline

4. **Specificity** (trust through detail) -- archive room specs, exact security measures, exact team contacts with direct phone numbers. The more specific, the more credible.

### What We Don't Have (flagged for client)
- **No external reviews** on any platform (Google, Trustpilot, ProvenExpert, Kununu)
- **No customer testimonials/quotes** anywhere on the site
- **No client logos** available (text names only)
- **Recommendation:** Client should actively collect testimonials from AJB and Viseca contacts, and establish Google Business listing

---

## 9. Form Strategy

### Contact Form (Final CTA section)
- **Type:** Single-step, minimal
- **Fields:**
  1. Name (required)
  2. Unternehmen / Company (required)
  3. E-Mail (required)
  4. Telefon (optional)
  5. Nachricht / Message (optional, textarea)
- **Submit button:** "Beratung anfordern" (red, full-width)
- **Below form:** "Oder rufen Sie uns direkt an: +41 44 940 35 70"
- **Labels:** Above fields (not placeholder text)
- **Field height:** 48px mobile, 44px desktop
- **Single column layout**

---

## 10. Mobile-Specific Decisions

- Single-column layout throughout
- Hero: image stacks below text, CTA full-width
- Stats strip: 2x2 grid instead of 4 columns
- Services: single stack cards
- Security section: text above image
- Process: vertical timeline
- Case studies: single stack
- Team grid: horizontal scroll or single stack
- FAQ: accordion (native, thumb-friendly)
- Sticky CTA bar after hero scroll
- All phone numbers as tel: links
- Body text: min 16px (text-sm = 15px in CI -- adjust to 16px for mobile accessibility)
- Touch targets: all interactive elements min 48px

---

## 11. Wow Feature

### Visitor's #1 Unanswered Question

"Will this work for MY specific industry and regulatory requirements?"

The visitor is a compliance officer or operations manager at a regulated company. They've read the page, they see the certifications, they see the case studies. But they're still thinking: "My bank has FINMA requirements. My hospital has patient data regulations. My law firm has attorney-client privilege concerns. Does Bububox actually handle MY industry?"

The current site lists industries served but doesn't connect the dots between a specific industry and the specific Bububox capabilities that serve it.

### Wow Feature Proposal

**The client:** Bububox is a document archiving service (physical + digital) for regulated Swiss businesses. Division of Bubu AG, 80+ years, family-owned.

**The page:** A landing page targeting decision-makers at regulated Swiss companies who need compliant document archiving. Found via search or referral. Goal: request a consultation.

**The visitor:** A compliance officer at a Zurich cantonal bank. She needs to outsource document archiving but her CEO won't sign off unless the provider demonstrably meets FINMA requirements. She's comparing 3 providers this week.

**The visitor's problem:** She reads the page, sees "FINMA-konform" mentioned, sees the certifications. But she has specific questions: Does Bububox handle bank customer data? Do their employees sign Art. 47 confidentiality? What security level applies to financial documents? She'd have to read through the entire security page, cross-reference with the FINMA compliance PDF, and hope she finds the answers. She doesn't have time for that. She bookmarks the page and moves on to the next provider.

**The wow feature: "Ihre Branche, Ihre Loesung"** -- an interactive industry solution finder.

```
+----------------------------------------------------------+
|                                                          |
|  Ihre Branche, Ihre Loesung                             |
|                                                          |
|  Waehlen Sie Ihre Branche:                              |
|                                                          |
|  [Banken]  [Anwaltskanzleien]  [Gesundheitswesen]       |
|  [Oeffentliche Institutionen]  [Weitere Branchen]        |
|                                                          |
|  --- after selecting "Banken" ---                        |
|                                                          |
|  +----------------------------------------------------+ |
|  |  Archivierung fuer Banken                          | |
|  |                                                    | |
|  |  Ihre Anforderungen          Unsere Loesung        | |
|  |  ----------------------      ------------------    | |
|  |  FINMA 2018/3 konform    ->  Extern geprueft       | |
|  |                              durch BDO AG          | |
|  |                                                    | |
|  |  Art. 47 Bankgeheimnis   ->  Alle Mitarbeitenden   | |
|  |                              haben unterzeichnet   | |
|  |                                                    | |
|  |  Kundendaten-Schutz      ->  Pseudonymisierung,    | |
|  |                              SSL/VPN, ISO 27001    | |
|  |                              Server                | |
|  |                                                    | |
|  |  Sichere Raeueme         ->  RC3, Code+Fingerprint | |
|  |                              Videoueberwachung     | |
|  |                                                    | |
|  |  Referenz: Viseca -- FINMA-konforme Zentralisierung| |
|  |                                                    | |
|  |  [Beratung fuer Banken anfordern ->]               | |
|  +----------------------------------------------------+ |
|                                                          |
+----------------------------------------------------------+
```

The visitor taps "Banken." Instantly, the section transforms to show a two-column requirements-to-solutions mapping specific to banking. Every FINMA requirement she's worried about is listed on the left, with Bububox's specific capability on the right. A reference client from her industry (Viseca) appears at the bottom. The CTA is personalized: "Beratung fuer Banken anfordern."

She taps "Gesundheitswesen" -- the content changes entirely: patient data regulations, Pseudonymisierung bei Patientendossiers, Schulthess Klinik as reference. Each industry shows different requirements, different capabilities, different reference clients.

**What happens:** Instead of reading a generic security page and hoping to find banking-specific answers, she gets a personalized briefing in 3 seconds. Every requirement she'd ask about in a consultation is already answered. She doesn't need to download the FINMA PDF. The CTA says "Beratung fuer Banken anfordern" -- she knows they understand her world.

**Why this is wow:** She expected a generic "we serve many industries" list. Instead she got a tool that speaks her language, maps her specific regulatory requirements to specific solutions, shows a reference from her industry, and personalizes the CTA. The page understood her before she said a word.

**Why an industry list is NOT this:** A list says "We work with banks." The finder shows: "Here's exactly how we meet your FINMA requirements, here's the Art. 47 confidentiality we've signed, here's a bank that already trusts us, and here's a button that says we're ready to talk to you specifically." One is a claim. The other is evidence.

**Technical approach:** React component with 5 industry data objects (from content.md -- all data exists). Each object: industry name, 4-5 requirement/solution pairs, 1 reference client, personalized CTA text. Tab buttons switch active industry. Smooth CSS transition on content swap (opacity + translateY). ~120 lines of JSX. All data from content.md (FINMA details, archive room specs, case studies, reference clients). No API calls.

**Fallback (no JS):** Static grid showing all 5 industries with their key compliance points, each with a generic "Beratung anfordern" CTA.

---

## 12. Media Gap Analysis

| Section | What Strategy Needs | What analysis.md Has | Gap |
|---------|-------------------|---------------------|-----|
| Hero | Service action shot, Layout A (text left, image right) | organisierte-strukturierte-Archivierung-von-Dokumenten.jpeg (4096x2732, strong, ready) | NONE |
| Stats Strip | Background treatment only (black bg with white text) | N/A -- pure text/numbers section | NONE |
| Services | 3 service icons | physische-Archivierung.svg, Digitalisierung-Scanning-Archivgut.svg, Beratung-durch-Mitarbeitende.svg (all ready) | NONE |
| Security | Archive room photo + certification badges | Archivmagzin.jpeg (4096x2732, strong, ready) + Zertifikate.svg | NONE for photo. **GAP: need SQS/IQNet certification logos** |
| Process | Process/organizing image | passende-Ordungssysteme-Struktur-Registratur-Erschliessung.jpeg (2700x1801, strong, ready) | NONE |
| Wow Feature | No images needed (text/data interactive component) | N/A | NONE |
| Case Study: AJB | Archive/logistics photo | Archivierungsprozesse-und-zentrale-Archivloesungen.jpeg (3100x2068, strong, ready) | NONE |
| Case Study: Viseca | Archive/logistics photo | zentrale-Archivloesungen.jpeg (2700x1801, adequate, ready) | NONE |
| Reference Client Strip | 5 client logos | NONE -- no client logos available | **GAP: 5 client logos needed OR use text-only strip** |
| About: History | Historical + current photos | Anfaenge-der-Bubu-AG.jpeg + Schritt-in-die-Selbststaendigkeit.jpeg (both ready) | NONE |
| About: Team | 3 leadership headshots | Christian-Burkhardt.jpg + Monika-Knecht.jpg (both 1440x1597, ready). Tom-Ballaman.png (317x372, **needs enhancement**) | **GAP: Tom Ballaman photo needs upscale (317px -> 1440px)** |
| About: Sustainability | Aerial photo | Nachhaltigkeit.jpeg (4096x2304, ready) | NONE |
| Final CTA | Background image with dark overlay | sichere-Archivierung-von-Archivalien-Dokumenten.jpeg (1799x1200, **needs upscale to 1920px+**) | **GAP: hero image needs upscale from 1799 to 1920+** |
| Footer | Logo SVG | bububox-logo.svg (currentColor, ready) | NONE |

### Gap Summary

- **Images to enhance:** 2
  1. Tom-Ballaman.png -- upscale from 317x372 to ~1440x1597 (match other team photos)
  2. sichere-Archivierung-von-Archivalien-Dokumenten.jpeg -- upscale from 1799x1200 to 1920x1280+

- **Images to generate:** 0 (all sections covered by existing real photos)

- **Videos to generate:** 1 (optional, not blocking)
  1. Hero background video showing archive operations (workers, forklifts, scanning) -- would significantly upgrade hero. Optional -- Layout A works without video.

- **Logos to source:** 5 reference client logos (AFRY, Schulthess Klinik, AJB, Viseca, MME) -- **DECISION: use text-based client strip instead** (logos not available, sourcing would require client cooperation)

- **Certification logos to source:** 2
  1. SQS (Schweizerische Vereinigung fuer Qualitaets- und Managementsysteme) logo
  2. IQNet logo

- **Content gaps:**
  - No testimonials/customer quotes (strategy adapts by using certifications + case studies as primary trust)
  - No pricing (by design -- consultation model)
  - No FAQs on original site (strategy creates 7 from content.md data)

---

## 13. Urgency / Offer Strategy

**Real urgency available:** None. This is an evergreen B2B service with no seasonal pricing, no limited capacity, no time-bound offers.

**Approach:** Do NOT manufacture urgency. Instead, use:
- **Cost of inaction framing:** "Jedes Jahr ohne professionelle Archivierung ist ein Compliance-Risiko"
- **Personal service scarcity (soft):** "Persoenliche Erstberatung durch unsere Geschaeftsleitung"
- **Specificity as urgency:** Named contact person (Christian Burkhardt, CEO) creates accountability and implies limited capacity at the leadership level

---

## 14. Performance Targets

- LCP: <= 2.5s (hero image must be preloaded, not lazy-loaded)
- INP: <= 200ms
- CLS: <= 0.1 (all images need explicit width/height)
- Hero image: serve WebP, max 200KB
- All below-fold images: lazy-loaded
- Fonts: self-hosted WOFF2 (already available), font-display: swap
- Critical CSS inlined
- JS: async/defer, progressive enhancement
