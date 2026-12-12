---
name: "Ayadi Shop — Athletic Retail Design System"
description: "Minimalist, high-contrast sportswear retail design system for Ayadi Shop's customer storefront and practical COD admin dashboard."
---

## Overview

Ayadi Shop is a modern Algerian athletic sportswear brand built for practicality, speed, and retail authority. The design system pairs crisp white retail surfaces with deep emerald green (`#006233`) primary actions and bold crimson red (`#D21034`) accents, inspired by Algerian athletic heritage and Nike-style editorial clarity. Generous white space, strong contrast, and neutral gray product tiles create immediate visual hierarchy without decorative clutter, glassmorphism, or excessive gradients.

## Colors

The palette pairs pure white (`#FFFFFF`) and cool neutral gray product surfaces with deep emerald green (`#006233`) primary actions and crimson red (`#D21034`) accents.

- **White Surfaces:** Pure `#FFFFFF` canvas and `#F6F6F7` product tiles for clean retail breathing room.
- **Green Primary:** Deep emerald green (`#006233`) for primary buttons, active navigation states, and brand authority.
- **Red Accent:** Crimson red (`#D21034`) for sale badges, promotional highlights, notification indicators, and sale pricing.
- **Status:** High-contrast semantic greens, ambers, and reds for Cash on Delivery order statuses and inventory alerts.

```yaml
colors:
  accent: "#D21034"
  on-accent: "#FFFFFF"
  accent-text: "#B80D2C"
  success: "#006233"
  on-success: "#FFFFFF"
  success-container: "#E3F5E9"
  on-success-container: "#00391B"
  warning: "#A34800"
  on-warning: "#FFFFFF"
  warning-container: "#FFF0E0"
  on-warning-container: "#5C2600"
  light:
    primary: "#006233"
    on-primary: "#FFFFFF"
    primary-container: "#0D2619"
    on-primary-container: "#E2EBE5"
    secondary: "#5A5F62"
    on-secondary: "#FFFFFF"
    secondary-container: "#DCE0E4"
    on-secondary-container: "#171C1F"
    tertiary: "#D21034"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFDAD9"
    on-tertiary-container: "#680013"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFFFFF"
    on-background: "#1A1C1D"
    surface: "#FFFFFF"
    surface-dim: "#DADADB"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F6F6F7"
    surface-container: "#EEEEEF"
    surface-container-high: "#E8E8E9"
    surface-container-highest: "#E2E2E3"
    on-surface: "#1A1C1D"
    surface-variant: "#E0E3E5"
    on-surface-variant: "#444749"
    outline: "#747779"
    outline-variant: "#D4D7D9"
    inverse-surface: "#0D2619"
    inverse-on-surface: "#F1F5F2"
    inverse-primary: "#86D89D"
  dark:
    primary: "#86D89D"
    on-primary: "#00391B"
    primary-container: "#006233"
    on-primary-container: "#E2EBE5"
    secondary: "#C3C7CA"
    on-secondary: "#2C3134"
    secondary-container: "#42474A"
    on-secondary-container: "#E2E2E3"
    tertiary: "#FFB3B2"
    on-tertiary: "#680013"
    tertiary-container: "#92001F"
    on-tertiary-container: "#FFDAD9"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121415"
    on-background: "#E2E2E3"
    surface: "#121415"
    surface-dim: "#121415"
    surface-bright: "#38393A"
    surface-container-lowest: "#0C0E0F"
    surface-container-low: "#1A1C1D"
    surface-container: "#1E2021"
    surface-container-high: "#282A2B"
    surface-container-highest: "#333536"
    on-surface: "#E2E2E3"
    surface-variant: "#444749"
    on-surface-variant: "#C4C7C9"
    outline: "#8E9193"
    outline-variant: "#444749"
    inverse-surface: "#E2E2E3"
    inverse-on-surface: "#1A1C1D"
    inverse-primary: "#006233"
```

## Typography

A bold, athletic display voice paired with crisp geometric legibility. **Passion One** drives oversized hero headlines and campaign banners with condensed retail punch, while **Sora** handles all UI navigation, product details, and admin tables cleanly. **Source Code Pro** is used for order IDs, SKUs, and tabular Algerian Dinar (DA) figures.

```yaml
typography:
  display-lg:
    fontFamily: "Passion One"
    fontSize: 72px
    fontWeight: 700
    lineHeight: 68px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Passion One"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Passion One"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 50px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Passion One"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Passion One"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: 0px
  headline-lg-mobile:
    fontFamily: "Passion One"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Sora"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Sora"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Sora"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Sora"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Sora"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Sora"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Sora"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Sora"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Sora"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Sora"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The storefront uses a **12-column responsive grid** capped at `1440px` for editorial imagery and `1280px` for product grids, with generous vertical section breathing room (`64px`–`80px` on desktop, `40px` on mobile). The admin dashboard uses a **fixed 240px left sidebar** on desktop (collapsible drawer on mobile) paired with a `light-surface-container-low` canvas and crisp white content panels. All spacing follows a strict 4px/8px grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Ayadi Shop relies on **tonal contrast and crisp hairline borders** rather than drop shadows or glassmorphism. Product photography sits directly on `light-surface-container-low` (`#F6F6F7`) without card borders or shadows. In the admin dashboard, white `light-surface` panels sit on `light-surface-container-low` backgrounds separated by `1px` `light-outline-variant` hairlines. Never use `backdrop-blur` or heavy ambient shadows.

## Shapes

Sharp, athletic, and disciplined. Product tiles and editorial banners use `0px` or `4px` corners (`sm`) for a genuine retail lookbook feel. Primary pill buttons use `full` (`9999px`) in the storefront for Nike-inspired CTAs, while admin controls, inputs, and data panels use crisp `4px` (`DEFAULT`) or `8px` (`md`) radii. Avoid overly bubbly rounded cards.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is immediate, athletic, and understated. Hover states on product cards gently scale the image (`scale-105` inside `overflow-hidden`) or shift button fill within `150ms`. No bouncing, no decorative loops, and no layout-thrashing animations.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Direct, confident, and practical. Storefront copy is punchy and active ("MOVE WITH CONFIDENCE.", "Shop Now", "Add to Cart"). Admin copy is concise and task-oriented ("Confirm Order", "Add Product", "Pending"). All prices are formatted in Algerian Dinars with a space separator and `DA` suffix (e.g., `12,500 DA`). Phone numbers use realistic Algerian mobile formats (`0550 12 34 56`, `0661 48 92 10`, `0770 83 19 44`), and addresses reference real Algerian Wilayas and communes (Alger, Oran, Constantine, Sétif, Béjaïa, Blida).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
