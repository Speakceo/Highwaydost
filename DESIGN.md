---
name: Highway Radar
description: Toll-plaza marketing site for ranked highway dhabas and the geofence clock.
colors:
  canopy: "#1c4d7a"
  canopy-deep: "#123552"
  canopy-ink: "#d7e4ef"
  concrete: "#d4cdc0"
  concrete-2: "#e8e2d6"
  paper: "#f4f0e7"
  green: "#1f8a4c"
  green-deep: "#176b3a"
  green-ink: "#ffffff"
  amber: "#e0b000"
  amber-ink: "#1a1a18"
  ink: "#1a1a18"
  closed: "#b3ada2"
  closed-ink: "#2c2a26"
  lamp-off: "#8a1f1f"
  lamp-on: "#d8ff7a"
  line: "color-mix(in srgb, #1a1a18 16%, transparent)"
  focus: "#e0b000"
  danger: "#8a1f1f"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.3rem, 5vw, 4.4rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.2rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Source Sans 3, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  lede:
    fontFamily: "Source Sans 3, Segoe UI, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.5
  letter:
    fontFamily: "Source Sans 3, Segoe UI, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    letterSpacing: "0.05em"
  mark:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 700
    letterSpacing: "0.04em"
  meter:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
  nav:
    fontFamily: "Source Sans 3, Segoe UI, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
  board-head:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    letterSpacing: "0.06em"
rounded:
  none: "0"
  lamp: "50%"
spacing:
  unit: "8px"
  gutter: "28px"
  band: "72px"
  header: "72px"
  wrap: "1120px"
  measure: "68ch"
components:
  button-primary:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.amber-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
    height: "44px"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
    height: "44px"
  button-disabled:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.amber-ink}"
    rounded: "{rounded.none}"
    height: "44px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
    height: "44px"
  nav-link:
    textColor: "{colors.canopy-ink}"
    typography: "{typography.nav}"
  nav-link-current:
    textColor: "{colors.paper}"
    typography: "{typography.nav}"
  filter:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
    height: "40px"
  filter-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
    height: "40px"
  panel:
    backgroundColor: "{colors.concrete-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "24px"
  canopy:
    backgroundColor: "{colors.canopy}"
    textColor: "{colors.paper}"
    height: "72px"
    padding: "12px 28px"
  gantry:
    backgroundColor: "{colors.canopy-deep}"
    textColor: "{colors.paper}"
    padding: "18px 28px 16px"
  lane-open:
    backgroundColor: "{colors.green}"
    textColor: "{colors.green-ink}"
    padding: "18px 20px 148px"
  lane-closed:
    backgroundColor: "{colors.closed}"
    textColor: "{colors.closed-ink}"
    padding: "18px 20px 28px"
  lane-rank:
    backgroundColor: "{colors.concrete-2}"
    textColor: "{colors.ink}"
    padding: "18px 20px 28px"
---

# Design System: Highway Radar

## Overview

**Creative North Star: "The Toll Plaza"**

The homepage is a working plaza. A sticky canopy holds the wordmark and the sign action. A deeper gantry posts the headline and the sample clock. Three lanes sit under that gantry: unlisted concrete, committed green, and the rank board. A green lane means the kitchen signed the geofence clock. Interior pages keep the same canopy, then open with a deep-canopy page hero and plaza-concrete bands.

The materials are plaza concrete, canopy steel-blue, committed green, barrier amber, and near-black ink. Display type is condensed plaza caps. Controls are square. The boom-barrier stripe is the repeating ornament on lanes and the footer. Depth is overhead and inset, like a roof and a lane well, not like floating cards.

The site refuses the dark-road, phone-mockup, red-pill highway food landing.

**Key Characteristics:**
- Sticky canopy blue over plaza concrete, with a deeper gantry for headlines
- Three full-bleed lanes; committed green is the open lane
- Condensed uppercase display; Source Sans 3 for reading copy
- Square amber and ink controls, 44px minimum height
- Boom-barrier stripe of ink and amber as lane and footer ornament
- Sample clocks, ranks, and corridors labeled as illustrative

## Colors

Canopy blue structures the site, plaza concrete is the ground, committed green marks a signed lane, and barrier amber is the control and focus color.

### Primary
- **Canopy Blue** (`#1c4d7a`): Sticky header fill, meter tiles, and canopy bands. Paper (`#f4f0e7`) and canopy-ink (`#d7e4ef`) sit on it.
- **Canopy Deep** (`#123552`): Gantry, page heroes, open mobile nav, footer, and panels on canopy bands.

### Secondary
- **Committed Green** (`#1f8a4c`): Open lane fill. White (`#ffffff`) is the lane ink.
- **Green Deep** (`#176b3a`): Green bands and the caret on form fields.

### Tertiary
- **Barrier Amber** (`#e0b000`): Primary buttons, skip link, focus ring, checkbox accent, selection fill, and the amber half of the boom stripe.
- **Lamp Off** (`#8a1f1f`): Closed-lane lamp and danger text on paper and concrete panels.
- **Lamp On** (`#d8ff7a`): Open-lane lamp.

### Neutral
- **Plaza Concrete** (`#d4cdc0`): Page ground and the 10px lane dividers.
- **Lane Concrete** (`#e8e2d6`): Rank lane, panels, empty and status blocks.
- **Plaza Paper** (`#f4f0e7`): Form fields, canopy text, success notes, skip-link pairing with ink.
- **Plaza Ink** (`#1a1a18`): Body text, ink buttons, boom stripe, filter press.
- **Closed Lane** (`#b3ada2`) with **Closed Ink** (`#2c2a26`): Unlisted lane.
- **Canopy Ink** (`#d7e4ef`): Nav links, lede, meter captions, page-hero copy, footer body.
- **Hairline** (`color-mix(in srgb, #1a1a18 16%, transparent)`): Rank-list, chain, and board rules.

### Named Rules
**The Green Lane Rule.** Committed green fills the open lane and green bands. Amber is the control, the focus ring, and the boom stripe, never the lane itself.

**The Plaza Ground Rule.** Pages sit on plaza concrete. Canopy blue is overhead structure: header, gantry, page hero, canopy bands, and footer.

## Typography

**Display Font:** Barlow Condensed (with Arial Narrow, sans-serif)
**Body Font:** Source Sans 3 (with Segoe UI, sans-serif)

Barlow Condensed is self-hosted at 400 and 700. It carries the wordmark, headings, buttons, meters, rank numerals, chain labels, board headers, and filter chips, almost always uppercase. Source Sans 3 is self-hosted as a 400–700 variable face and carries body, nav, lede, letter, labels, and notes. Headings use tight 0.92 leading, −0.02em tracking, and balanced wrap. Clock and rank figures use tabular numerals.

### Hierarchy
- **Display** (700, `clamp(2.3rem, 5vw, 4.4rem)`, 0.92, −0.02em, uppercase): Gantry and page-hero `h1`. At 920px and below the gantry `h1` locks to 2.15rem.
- **Headline** (700, `clamp(2rem, 4vw, 3.2rem)`, 0.92, −0.02em, uppercase): Section and lane `h2`.
- **Title** (700, 1.7rem, 0.92, −0.02em, uppercase): Panel and form `h3`.
- **Body** (400, 1.0625rem, 1.5): Default reading size. Letter copy steps up to 1.15rem on a 68ch measure. Lede is 1.05rem in canopy-ink.
- **Label** (700, 1.15rem, 0.05em, uppercase, condensed): Buttons. Board headers are 0.95rem with 0.06em tracking. The wordmark is 1.7rem with 0.04em tracking.
- **Meter** (700, 1.6rem, tabular nums, condensed): Gantry clock figures.

### Named Rules
**The Plaza Caps Rule.** Names, lanes, headings, and controls speak in condensed uppercase. Sentences stay in Source Sans 3.

## Layout

The canopy is a sticky 72px bar with 12px 28px padding. The gantry is a 1.4fr / 0.8fr grid. The plaza is three columns, 1fr 1.2fr 1fr, divided by 10px concrete. Content bands use 72px 28px padding and a 1120px wrap. Split layouts are 0.9fr / 1.1fr with a 40px gap. Two-up panels use a 24px gap. The chain is a 140px label column plus copy, with 18px 0 padding and a hairline above each row. Footer columns are 1.2fr 1fr 1fr.

The spacing unit is 8px. Recurring gaps are 6–8px in meters, forms, and filters; 16–20px in lanes and gantry; 24–40px in panels and splits. Body measure is 68ch. Lane copy caps at 36ch. Footer blurbs cap at 42ch.

At 920px and below, nav collapses behind a Menu toggle, gantry meters hide, a clock line appears, grids stack to one column, lanes divide with a 10px concrete base, and the open lane orders first. The rank board keeps a 640px minimum width and scrolls horizontally.

## Elevation & Depth

The plaza is mostly flat color fields. Depth is reserved for the overhead gantry and the lane well.

### Shadow Vocabulary
- **Gantry drop** (`box-shadow: 0 10px 24px color-mix(in srgb, #1a1a18 18%, transparent)`): Separates the gantry from the lanes.
- **Lane well** (`box-shadow: inset 0 16px 20px color-mix(in srgb, #1a1a18 28%, transparent)`): Inset shade across the three-lane band.
- **Lane lip** (`linear-gradient(to bottom, color-mix(in srgb, #1a1a18 30%, transparent), transparent)` over 22px): Soft shade at the top of each lane.

### Named Rules
**The Overhead Shadow Rule.** Shadow belongs to the gantry drop and the lane well. Panels, buttons, and bands stay flat.

## Shapes

Controls, fields, panels, lanes, meters, and bands are square. The only circle is the 16px lane lamp. Lane dividers are 10px concrete bars. The boom is a 16px-tall repeating stripe of 16px ink and 16px amber; the footer boom-line is the same stripe at 12px. On the open lane the boom rotates −16deg from the left edge. Form fields have no border; they sit as paper rectangles on the lane or panel.

## Components

### Buttons
Square steel controls. Primary is barrier amber with ink condensed caps, 10px 16px padding, 44px minimum height, no border. Hover brightens 1.05. Active nudges 1px down. Disabled drops to 0.55 opacity. Ink buttons invert to plaza ink with paper text and appear on interior sign and contact actions. Focus is a 3px amber outline with 3px offset.

### Chips
Corridor filters are square, transparent, 1px ink border, condensed uppercase, 40px minimum height, 8px 12px padding. Pressed state fills ink with paper text.

### Cards / Containers
Panels are lane-concrete blocks with 24px padding and no radius or shadow. On canopy bands they deepen to canopy-deep; on green bands they use committed green. Empty and status blocks use the same lane-concrete fill with 16px padding.

### Inputs / Fields
Paper fill, ink text, no border, 10px 12px padding, 44px minimum height, green-deep caret. Textareas start at 110px. Checkboxes are 18px with amber accent. Labels stack with a 4px gap at 0.92rem. On the green lane, error copy is light; on paper and panels it uses danger (`#8a1f1f`). Success notes sit on paper with ink text.

### Navigation
The canopy holds the uppercase wordmark, Source Sans links in canopy-ink, and the amber Sign this lane button. Hover and `aria-current="page"` lift links to paper. Below 920px a square Menu toggle opens a canopy-deep stack. Skip links are amber with ink text.

### Plaza Lanes
Signature homepage component. Closed lane is closed-concrete with a lamp-off disc and a lowered boom. Open lane is committed green, extra bottom padding for the sign form, lamp-on, and a raised boom. Rank lane is lane-concrete with a three-row tabular list. Each lane carries a lamp, condensed `h2`, short copy, and a boom.

### Rank Board
Full corridor table with condensed uppercase headers, hairline rows, tabular numerals, and right-aligned score columns. Illustrative rows only.

### Boom Stripe
Repeating 90deg ink/amber bars. Used as the lane barrier and the footer cap. Ornament, not a control.

## Do's and Don'ts

### Do:
- **Do** keep the sticky canopy (`#1c4d7a`), gantry (`#123552`), and plaza concrete ground (`#d4cdc0`) as the page structure.
- **Do** mark a signed kitchen with the committed green lane (`#1f8a4c`) and white lane ink.
- **Do** set headings, the wordmark, and controls in Barlow Condensed uppercase, and reading copy in Source Sans 3 at 1.0625rem on a 68ch measure.
- **Do** keep buttons and fields square, at least 44px tall, with a 3px amber focus outline.
- **Do** use the 16px ink-and-amber boom stripe on lanes and as the footer cap.
- **Do** label sample clocks, ranks, and corridors as illustrative.

### Don't:
- **Don't** land the site as a dark-road scene, a phone mockup, or a red-pill highway food page.
- **Don't** round plaza controls, panels, or lanes; circles belong to the 16px lamps.
- **Don't** lift panels or buttons with drop shadows; keep shadow on the gantry and the lane well.
- **Don't** paint the open lane amber or the primary button green.
- **Don't** set body copy in the condensed display face.
- **Don't** present demonstration ranks or geofence timings as live coverage.
