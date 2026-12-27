---
name: Modern African Corporate
colors:
  surface: '#f8f9fa'
  surface-dim: '#d8dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f5'
  surface-container: '#eceeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#4e4632'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#eff1f2'
  outline: '#80765f'
  outline-variant: '#d2c5ab'
  surface-tint: '#745b00'
  primary: '#745b00'
  on-primary: '#ffffff'
  primary-container: '#ffcc00'
  on-primary-container: '#6f5700'
  inverse-primary: '#f1c100'
  secondary: '#5e5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e2e2e2'
  on-secondary-container: '#646464'
  tertiary: '#006b53'
  on-tertiary: '#ffffff'
  tertiary-container: '#67e8c0'
  on-tertiary-container: '#006750'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffe08b'
  primary-fixed-dim: '#f1c100'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#584400'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c6'
  on-secondary-fixed: '#1b1b1b'
  on-secondary-fixed-variant: '#474747'
  tertiary-fixed: '#79f9d0'
  tertiary-fixed-dim: '#59dcb5'
  on-tertiary-fixed: '#002117'
  on-tertiary-fixed-variant: '#00513e'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
  sun-yellow: '#FFCC00'
  sun-yellow-container: '#584400'
  pure-black: '#000000'
  verified-green: '#00A884'
  bogolan-clay: '#4A3728'
  status-pending: '#FFB800'
  status-failed: '#EA0038'
  bg-canvas: '#F8F9FA'
  surface-card: '#FFFFFF'
  surface-border: '#E0E0E0'
  text-primary: '#191C1D'
  text-secondary: '#636769'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-sm:
    fontFamily: Montserrat
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.015em
  display-sm-mobile:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Montserrat
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 30px
  headline-sm:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  title-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  transaction-amount:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.01em
  label-caps:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.08em
  label-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 18px
  caption:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '400'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 0.75rem
  margin: 2rem
  margin-mobile: 1rem
  space-3xs: 0.125rem
  space-2xs: 0.25rem
  space-xs: 0.375rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
  space-2xl: 3rem
---

## Brand & Style

This design system embodies "Social Finance" — merging the institutional rigor, regulatory dependability, and audit-grade trust of a modern corporate financial platform with the natural warmth, immediacy, and low-friction ergonomics of group messaging. Designed for community savings (tontines), group treasuries, and social financial collectives across Africa, it replaces sterile banking forms with conversational streams and tactile financial cards.

The aesthetic philosophy draws on contemporary Afro-minimalism:
- **Tone & Demeanor**: High-clarity, trustworthy, accessible, communal, and culturally anchored.
- **Visual Movement**: A fusion of **Corporate Precision** (inspired by modern fintech clarity such as Wise) and **Conversational Utilitarianism** (reminiscent of WhatsApp's intuitive chat paradigms), elevated by geometric African accents.
- **Cultural Identity**: Subtle, low-opacity **Bogolan** (mud cloth) and **Kente** geometric patterns used exclusively as ambient watermarks (sub-5% opacity) or rhythmic structural dividers — never competing with financial figures, transaction tables, or balances.
- **Emotional Intent**: Removing the anxiety and friction of multi-signature approvals, deposit calculations, and peer collections by framing financial events as transparent group conversations.

## Colors

The palette establishes high chromatic energy balanced against neutral canvas whitespace:

- **Primary (`#FFCC00` — Sun Yellow)**: Radiates prosperity, solar clarity, and optimism. Used for master balance hero cards, high-priority conversion CTAs, and active user chat bubbles. All text and iconography rendered against Sun Yellow must strictly use pure black (`#000000`) for absolute WCAG AAA legibility.
- **Secondary (`#000000` — Pure Black)**: Anchor color used for primary branding contrast, strong CTA borders, active linear steppers, and assertive dark accents.
- **Tertiary / Functional Accent (`#00A884` — Verified Green)**: WhatsApp-inspired functional confirmation green. Exclusively reserved for validated transactions (`SUCCESS`), incoming invitation badges, and positive cash inflows.
- **Cultural Accent (`#4A3728` — Bogolan Clay)**: Grounded earth brown reserved strictly for decorative cultural framing, hairline separators, and geometric watermark accents. It must never be applied to primary transactional text or primary button containers.
- **Functional Semantics**:
  - **Pending / In Flight**: `#FFB800` (Warm Amber) paired with triangular indicator icons.
  - **Critical / Failed**: `#EA0038` (Vivid Crimson) paired with square stop badges.
  - **Success / Settled**: `#00A884` (Verified Green) paired with circular check badges.
- **Surfaces**: Canvas renders on ultra-clean neutral `#F8F9FA`, elevated by pure white (`#FFFFFF`) card containers lined with a subtle `#E0E0E0` border.

## Typography

The typographic hierarchy couples geometric authority with rapid conversational legibility:

- **Display & Financial Scale (Montserrat)**: Delivers geometric clarity and structural weight. Financial balances, group cash totals, and major numbers use Montserrat (`transaction-amount` and display tiers) with tabular figures enabled for rapid calculation across columns.
- **Conversational & System UI (Inter)**: Powers message stream threads, metadata lines, administrative lists, and form fields. Highly legible at compact sizing on mobile screens with optimized x-height.
- **Hierarchy Rules**:
  - Financial balances and contribution amounts are visually dominant, leading the hierarchy in bold Montserrat.
  - Transaction state tokens (`label-caps`) are styled in uppercase with intentional positive tracking (`+0.08em`) to distinguish state tags from running text.
  - Chat bubble timestamps and author metadata are styled in `body-sm` or `caption` using neutral secondary tone to reduce visual clutter.

## Layout & Spacing

The layout architecture shifts responsively based on contextual intent:

- **Mobile Conversational Layout**:
  - Outer screen horizontal margins are locked to `margin-mobile` (16px / `1rem`).
  - Chat stream incorporates an asymmetric offset of 48px from the opposing screen margin: self-originating ("Me") financial events anchor right, while peer and group events anchor left.
  - Timeline grouping applies conversational chunking: "Today", "Yesterday", and grouped date markers act as sticky centered dividers.
- **Desktop Administration Dashboard**:
  - Fixed structural sidebar navigation at 280px width.
  - Main operational area conforms to a 12-column fluid grid system with 24px (`1.5rem`) gutters and 32px (`2rem`) margins.
  - Data-heavy ledger tables occupy a minimum of 8 columns, while group reserve and rotational tontine summary widgets occupy the complementary 4 columns.
- **Rhythm**: Anchored to a strict 8px base unit with 4px sub-intervals for tight chat bubbles and dense transaction rows.

## Elevation & Depth

To maintain institutional banking confidence without heavy skeuomorphic shadows, depth is structured through tonal layering and tactile borders:

- **Level 0 (Canvas)**: Neutral background base (`#F8F9FA`).
- **Level 1 (Card & Stream Containers)**: Pure white (`#FFFFFF`) surfaces defined by a crisp 1px structural border in `#E0E0E0`. Shadows are minimized to preserve digital ledger clarity.
- **Level 2 (Modals, Action Sheets, Floating Drawers)**: High-altitude surfaces utilize an ultra-diffused atmospheric ambient drop shadow: `box-shadow: 0px 4px 20px 0px rgba(0, 0, 0, 0.05)`, paired with a semi-opaque `#000000` backdrop dim at 40%.
- **Tactile Border-Press Interaction**: Primary buttons, quick contribution triggers, and interactive cards reject soft blur shadows in favor of a crisp 2px solid bottom edge offset (`border-bottom: 2px solid #000000` or `#D4AA00`). On active press, the container translates down by 1px to provide instant mechanical feedback.
- **Textural Cultural Watermarks**: Subtle Bogolan and Kente geometric motifs are injected into administrative dashboard panels and banner headers as vector fills at `0.03` opacity, ensuring tabular data readability remains pristine.

## Shapes

The design system employs a rounded shape language (`roundedness: 2`) that balances approachable mobile chat semantics with corporate fintech discipline:

- **Action Buttons & Chips**: Fully pill-shaped (`border-radius: 9999px`) to invite natural touch interaction and mirror mobile messaging paradigms.
- **Conversational Transaction Bubbles**: Specialized directional border radii:
  - **Outgoing / Self ("Me")**: 16px radius on top-left, top-right, and bottom-left; bottom-right is pinched to 4px to form the chat tail.
  - **Incoming / Collective ("Group")**: 16px radius on top-left, top-right, and bottom-right; bottom-left is pinched to 4px.
- **Dashboard Ledger Cards & Tables**: 8px rounded corners for a structured, institutional presentation.
- **Cultural Accent Cuts**: Specific badge and banner containers feature subtle 45-degree chamfered top-right corners, echoing traditional West African geometric patterns.

## Components

### Buttons
- **Primary Action (Deposit / Pay)**: Solid pill-shaped button filled with Sun Yellow (`#FFCC00`), text and iconography in pure black (`#000000`, 700 weight), featuring the 2px dark tactile border-press effect.
- **Secondary Action (Manage / View)**: Pure white background with a 1.5px solid `#000000` or `#E0E0E0` border and pure black text.
- **Functional Confirmation**: Verified Green (`#00A884`) fill with pure white typography, reserved exclusively for accepting group invites or confirming escrow distributions.

### Conversational Transaction Bubbles
- **Self Bubble (Right-aligned)**:
  - Surface: `#FFCC00` (Sun Yellow).
  - Typography: Pure black.
  - Content: Transaction amount rendered in `transaction-amount` (Montserrat Bold), accompanied by "You", timestamp, and checkmark confirmation icon.
- **Group Bubble (Left-aligned)**:
  - Surface: `#FFFFFF` (Pure White) with 1px `#E0E0E0` perimeter border.
  - Visual Anchor: 4px solid left indicator strip in Pure Black or Bogolan Clay.
  - Content: Member avatar (circular, 32px), member name in Inter Semi-bold, contribution amount in Montserrat, timestamp, and transaction verification hash.

### Badges & Status Indicators (Color-Blind Accessible)
- **Verified / Settled**: Circular icon container + `#00A884` badge background + white checkmark.
- **Pending / In Process**: Triangular badge shape + `#FFB800` accent + dark amber watch icon.
- **Failed / Rejected**: Square-corner badge shape + `#EA0038` accent + white cross icon.
- **Role Badges**: Compact pill badges (`label-caps`) identifying organizational hierarchy (e.g., President, Treasurer, Auditor, Member) in tontine or communal organizations.

### Financial Hero & Tontine Round Cards
- **Balance Card**: Yellow Sun or white card featuring large typography (`display-sm`), breakdown of collective group pool, individual paid share, and upcoming payout round.
- **Rotational Beneficiary Banner**: Prominent highlight banner indicating the current round beneficiary ("You are the beneficiary of Round 4!") with an immediate "Withdraw Funds" primary pill CTA.

### Input Fields & Deposit Calculation Controls
- **Phone Number Field (Authentication)**: Single unsegmented input field with pre-filled national country code picker, mimicking the friction-free WhatsApp verification standard.
- **Transaction Amount Input**: Auto-scaling Montserrat numeric input displaying deposit breakdown with mandatory fee transparently calculated (base sum + administrative provision fee) before confirmation.
- **Payment Method Selectors**: Card-style selector displaying Mobile Money carriers. Inactive or depleted channels appear translucent (`opacity: 0.5`) with an explicit textual explanation tag ("Temporarily unavailable").