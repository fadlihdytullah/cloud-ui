---
name: Cloud UI
colors:
  background: '#ffffff'
  on-background: '#161616'
  surface: '#ffffff'
  surface-dim: '#f5f5f5'
  surface-container-lowest: '#ffffff'
  inset: '#ffffff'
  surface-container-low: '#fafafa'
  surface-container: '#fafafa'
  surface-container-high: '#f0f0f0'
  surface-container-highest: '#eeeeee'
  surface-variant: '#eeeeee'
  on-surface: '#161616'
  on-surface-variant: '#5c5c5c'
  inverse-surface: '#242424'
  inverse-on-surface: '#fafafa'
  outline: '#00000033'
  outline-variant: '#0000001a'
  primary: '#3b5cf6'
  on-primary: '#ffffff'
  solid: '#2e2e2e'
  on-solid: '#ffffff'
  tonal: '#0000000d'
  tonal-hover: '#0000001a'
  hover: '#0000000a'
  pressed: '#00000014'
  shade: '#0000001f'
  error: '#d92e3c'
  on-error: '#ffffff'
  success: '#2eaf5a'
  on-success: '#ffffff'
  warning: '#e7af36'
  on-warning: '#161616'
  focus-ring: '#3b5cf6'
  scrim: '#00000066'
colors-dark:
  background: '#161616'
  on-background: '#fafafa'
  surface-dim: '#080808'
  surface-container: '#242424'
  inset: '#2a2a2a'
  surface-container-high: '#2e2e2e'
  surface-variant: '#3a3a3a'
  on-surface-variant: '#aeaeae'
  outline: '#ffffff33'
  outline-variant: '#ffffff1a'
  primary: '#3b5cf6'
  solid: '#5c5c5c'
  tonal: '#ffffff1a'
  tonal-hover: '#ffffff26'
  hover: '#ffffff0f'
  pressed: '#ffffff1a'
  shade: '#00000066'
  error: '#f17471'
  on-error: '#161616'
  success: '#6bd586'
  warning: '#f2cf76'
  scrim: '#00000099'
typography:
  page-title:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.025em
  stat:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.025em
  section-heading:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '600'
    lineHeight: 22px
    letterSpacing: '0'
  card-title:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: '0'
  body:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '440'
    lineHeight: 20px
    letterSpacing: '0'
  label:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '530'
    lineHeight: 20px
    letterSpacing: -0.04px
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '440'
    lineHeight: 16px
    letterSpacing: '0'
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 6px
  lg: 8px
  xl: 12px
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  control-sm: 24px
  control: 28px
  control-lg: 32px
  control-touch: 40px
  content-max: 1024px
  content-max-wide: 1280px
  control-comfortable: 36px
  form-max: 672px
  auth-max: 384px
---

# Design System: Cloud UI

## 1. Visual Theme & Atmosphere

Cloud UI is a quiet, desk-grade interface for cloud and back-office products: deploy dashboards, billing, customer records, settings. It reads like a well-made tool rather than a marketing page. Neutral greys carry almost everything, surfaces step up in barely visible increments, and edges are drawn with hairline borders at 10% ink instead of shadows. The density is deliberately compact (13px body text, 28px buttons and fields on desktop), so a screen holds real work without feeling cramped, because whitespace is spent between groups rather than inside them.

Colour is rationed. A single cobalt blue marks focus, switches and links; the one main action on a screen is a solid graphite button with a soft top sheen, not a coloured one. Status colours (green, amber, red) appear only to report state. Light and dark themes are equal citizens: every value is a token that flips with the theme, so dark mode is a sibling, not an inversion. The brand mark (three rounded squares stepping up at 30, 60 and 100% of one ink) mirrors the system's core idea of layered surfaces.

## 2. Color Palette & Roles

### Primary Foundation
- **Paper White** (#ffffff; dark: **Graphite Night** #161616) — the page background and inset panels.
- **Mist Frame** (#f5f5f5; dark: **Ink Well** #080808) — the outer app shell that the page sits inside.
- **Soft Card Grey** (#fafafa; dark: **Charcoal Card** #242424) — cards and the outer frame of a framed card.
- **Raised Inset** (#ffffff; dark: #2a2a2a) — the panel of rows inside a framed card, always a step brighter than its frame.
- **Quiet Fill** (#f0f0f0 / #eeeeee; dark: #2e2e2e / #3a3a3a) — muted fills such as skeletons, track backgrounds and secondary chips.
- **Hairline** (10% ink: #0000001a; dark: #ffffff1a) — every border and divider. **Input Edge** (20% ink) — form control borders.

### Accent & Interactive
- **Cobalt** (#3b5cf6) — focus rings, switches, checked states, links. Never a large fill.
- **Graphite Solid** (#2e2e2e; dark: #5c5c5c) with white text — the primary button. A 20% white sheen fades top to bottom, a half-pixel light rim, a 1px soft drop shadow; hover darkens the fill 24%, press 40%.
- **Tonal Glass** (5% ink, hover 10%) — the everyday default button: a translucent fill with a faint top-lit edge.
- **Hover Wash** (4% ink) and **Pressed Wash** (8% ink) — row hover and selected navigation items.

### Typography & Text Hierarchy
- **Near-Black Ink** (#161616; dark: #fafafa) — titles, values, body.
- **Muted Ink** (#5c5c5c; dark: #aeaeae) — descriptions, metadata, secondary columns, placeholder text.

### Functional States
- **Signal Red** (#d92e3c; dark: **Coral** #f17471) — destructive buttons, errors, invalid fields.
- **Leaf Green** (#2eaf5a; dark: #6bd586) — success, "Ready", met password rules.
- **Amber** (#e7af36; dark: #f2cf76) — warnings, "Building", unsaved-changes dot.
- **Scrim** (40% black; dark: 60%) — behind dialogs and sheets.

## 3. Typography Rules

### Hierarchy & Weights
One family: **Inter** (variable), a neutral grotesque with a tall x-height that stays crisp at 12–13px. Weights are tuned slightly off the usual stops for screen rendering: regular is **440**, medium **530**, semibold **600**.

| Role | Size / line | Weight | Use |
|:--|:--|:--|:--|
| Page title | 20 / 28px, tracking -0.025em | 600 | One per page, left aligned with an optional muted description below |
| Stat | 24 / 32px, tracking -0.025em, tabular numbers | 600 | Dashboard numbers, revenue |
| Section heading | 15 / 22px | 600 | Page sections, dialog and sheet titles |
| Card title | 13 / 20px | 600 | Card headers, settings sections |
| Body & controls | 13 / 20px | 440 | Default text, table cells, inputs |
| Label | 13 / 20px | 530 | Buttons, row titles, field labels |
| Caption | 12 / 16px | 440, muted | Descriptions, metadata, timestamps |

### Spacing Principles
Headings use `text-wrap: balance`. Large numbers use tabular figures so columns of money line up. Titles tighten slightly; body text keeps default tracking. Copy is sentence case everywhere, short and literal ("Delete workspace", not "Are you sure?").

## 4. Component Stylings

### Buttons
Gently rounded rectangles (6px; 4px at the small size), 28px tall on desktop and 40px on touch screens, the same height as text fields so a button and an input sit flush. Six variants, each with one job:
- **Primary** — Graphite Solid with a sheen and soft drop; the one main action per screen.
- **Default** — Tonal Glass; everything else.
- **Outline** — a raised neutral surface with a half-pixel ring; for equal actions side by side (sign-in providers, pagination).
- **Ghost** — text only until hovered; toolbars, row actions.
- **Destructive** — the solid recipe in Signal Red, used only for the confirm button inside a deletion dialog. The trigger that opens it is a ghost button with red text.
- **Link** — Cobalt text with an underline on hover.
Every button presses down to 97% scale. Hover colour changes are instant; the press eases back over 150ms.

### Cards & Framed Lists
- **Card** — 8px radius, Soft Card Grey fill, hairline border, no shadow, 16px padding.
- **Framed card** — the signature container for titled lists (settings sections, usage, resources, activity). A 12px-radius outer frame in Soft Card Grey holds the header (title, muted description, an action or total on the right); below it, inset by 4px, sits a raised 8px-radius panel (white in light mode, a step lighter than the frame in dark) with its own hairline border and the faintest shadow, so the panel reads as lifted in both themes. Rows inside are separated by full-width hairlines.
- **Framed table** — the same frame for tables: column headers sit on the 12px outer frame, the rows on the raised inset panel below, separated by hairlines.
- **Item (row)** — 44px minimum height, 16px side padding: a bold-ish title with muted detail, and a right-aligned value or control in tabular figures.
- **Empty state** — centred title, one muted sentence, optional action; inside a framed panel it drops its dashed border.

### Navigation
- **Top-tab shell** — a Mist Frame chrome with brand, workspace switcher and search on top, text tabs below; the active tab gets a Pressed Wash pill. The page floats inside as a white rounded sheet.
- **Sidebar shell** — a 240px left rail with grouped sections, small muted group labels, icons at 16px and counts on the right; the active item uses the Pressed Wash. On phones it becomes a sheet.
- **Account menu** — the signed-in user: avatar, name and email as a row at the foot of the sidebar, or the avatar alone at the right of the top bar. It opens links and Sign out.
- **Settings sub-nav** — a left list of section links in the same pill style; collapses to a menu button on small screens.

### Inputs & Forms
White fields with a 20%-ink border, 6px radius, 28px tall (40px on touch, with 16px text so phones do not zoom). Focus swaps the border to Cobalt with a 1px Cobalt ring; invalid swaps both border and ring to Signal Red. Disabled fields fade to half strength as a whole. Labels sit above in label weight, help text below in caption style. Password fields have a quiet Show/Hide ghost button inside, a checklist of rules (dot → green check), and a four-segment strength meter (Weak, Fair, Good, Strong).

### Compound inputs
A unit, an icon or a button that belongs to a field sits inside one frame (input group): the frame takes the border and the focus ring, the input inside has none. Currency is a muted unit on the left and right-aligned tabular digits. Dates are a button that opens a calendar popover; periods use two months side by side with the range filled in Pressed Wash.

### Overlays & Feedback
Menus, selects and popovers are white (Charcoal Card in dark) with a hairline border and a large soft shadow. They grow from 97% scale out of their trigger in 150ms and leave in 100ms; items inside use a slightly smaller 4px radius so the corners nest. Tooltips appear in 100ms, instantly when moving between them. Dialogs scale from the centre over the scrim (200ms in, 150ms out), sheets slide in on a drawer curve (300ms in, 200ms out), and the search palette opens with no animation at all. Toasts stack at the bottom and fly off in the direction they are swiped. With reduced motion, movement is dropped and only fades remain.

### Charts
Charts sit in a card whose title carries the headline number ("Monthly 86% used") and whose description says what it means ("On pace to hit the limit Dec 18"). Marks are neutral grey by default; one cobalt highlight marks what matters (the peak, the current period, the series that crosses a target). Status colours appear only for state, such as a forecast past the limit, drawn dashed over a hatched area. Gridlines are horizontal hairlines, axes carry no lines, ticks are 12px muted. Lines are 2px, area fills 10%, bars at most 24px with a 4px rounded end, and stacked segments split by a 2px gap. Usage bars and meters show used and left as two pieces with a 2px gap; a request strip shows one small bar per request.

All motion uses one strong ease-out curve (cubic-bezier 0.23, 1, 0.32, 1); nothing runs longer than 300ms. The unsaved-changes bar is always dark, floating at the bottom of a settings form with Cancel and Save.

## 5. Layout Principles

### Grid & Structure
Content is capped at 1024px and centred inside the shell; pages with a wide table (about six columns or more) use the wide cap of 1280px; forms and settings cap at 672px; sign-in and sign-up use a 384px centred column with no card around it. Dashboards use a 4-up stat row, then a 2:1 split (table + activity). Tailwind's default breakpoints apply (640 / 768 / 1024px).

### Whitespace Strategy
A 4px base unit. Inside components spacing is tight (8–12px gaps, 12px row padding); between groups it opens up (24–32px). Cards are separated by 24px, page title to content by 24px. Framed card headers and their rows share a 20px inner edge.

### Alignment & Visual Balance
Everything is left aligned except auth screens, which centre the brand mark, title and form. Destructive confirmations always use an alert dialog with a verb on the button ("Delete workspace", "Keep workspace"). Values, prices and controls align right in rows, giving every list a clean right edge.

### Density
Control height is one token, `--control-h`: 28px by default. A dense back-office app can set `data-density="comfortable"` on the root to grow buttons, text fields, selects and tabs to 36px for easier pointing; table rows (44px) and the 40px touch size do not change.

### Page structure
Every page opens with a page header: breadcrumb above, title (20px), muted description, and the actions on the right with at most one primary button. Long pages make the header sticky. A long form is one 672px column of framed sections with an action bar pinned to the bottom, so Submit never scrolls away. A list page is header, then one toolbar row (search, filters, date range), then the table, then pagination with the "1–10 of 240" count on the left.

### Responsive Behavior & Touch
Desktop-first density with a touch bump: on coarse pointers under 768px, buttons and fields grow from 28 to 40px. Rows wrap their right-hand control under the label on narrow screens. Grids collapse to a single column; navigation moves into sheets.

## 6. Design System Notes for Stitch Generation

### Language to Use
"Quiet, compact, neutral grey tool UI", "hairline borders instead of shadows", "one graphite solid button per screen", "cobalt only for focus and toggles", "framed card with an inset white panel of rows", "13px Inter, sentence case".

### Color References
Paper White #ffffff, Mist Frame #f5f5f5, Soft Card Grey #fafafa, Near-Black Ink #161616, Muted Ink #5c5c5c, Hairline 10% black, Graphite Solid #2e2e2e, Cobalt #3b5cf6, Signal Red #d92e3c, Leaf Green #2eaf5a, Amber #e7af36. Dark: Graphite Night #161616, Ink Well #080808, Charcoal Card #242424, Muted Ink #aeaeae.

### Component Prompts
- "A usage page: page title 'Usage' with a muted period line and an outline 'Invoices' button on the right. Below, a framed card 'Total this month' with the amount and forecast right-aligned, then a framed card 'Servers' with a small grey icon, its total on the right, and an inset white panel of three rows: server name, muted '171 hours at $0.018 per hour', and right-aligned price with a muted forecast underneath."
- "A settings page in a 672px column: left sub-nav with a grey pill on 'General'; framed sections 'Workspace' and 'Preferences' whose inset rows have a label and muted description on the left and an input, select or switch on the right; a 'Danger zone' framed card whose row ends in a quiet red-text 'Delete workspace' button that opens a confirmation dialog."
- "A centred sign-in screen with no card: a three-square layered logo, 'Sign in to Harbor' at 20px semibold, a muted line, 'Continue with Google' and 'Continue with GitHub' outline buttons, an 'or with email' hairline divider, email and password fields with a Show button, and a full-width graphite primary 'Sign in' button."

### Incremental Iteration
Start from neutral surfaces and hairlines, then add exactly one primary button. Add colour last and only for state. If a screen feels heavy, remove shadows and fills before reducing spacing. Check every screen in dark mode before calling it done.
