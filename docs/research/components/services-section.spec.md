# ServicesSection Specification

## Overview
- **Target file:** `src/components/ServicesSection.tsx`
- **Interaction model:** static

## DOM Structure
- Section (dark bg #1C1C1C, ~1400px tall)
  - List of 5 service items, each with:
    - Number (001-005)
    - Title
    - Description

## Computed Styles

### Section container
- backgroundColor: rgb(28, 28, 28)
- display: flex
- padding: ~80px 40px
- width: 100%

### Service items (repeated 5x)
Each item is a row with number, title, and description:

- **Number**: fontSize ~16px, fontWeight 400, color white, monospace/tabular feel
- **Title**: fontSize 48px, fontWeight 500, color rgb(255, 255, 255)
- **Description**: fontSize 18px, fontWeight 400, color rgb(161, 161, 168) (#A1A1A8)
- Items separated by subtle border (rgba(255,255,255,0.15))

### Service data:
1. **001** / "Website Design" / "We craft visually stunning, user-friendly websites that captivate and engage, ensuring every click feels seamless and intuitive."
2. **002** / "Framer Development" / "Bringing designs to life with smooth animations, high-performance interactions, and a pixel-perfect experience"
3. **003** / "Digital Product Design" / "From apps to dashboards, we design digital experiences that are not just beautiful but also functional, intuitive, and user-focused."
4. **004** / "Branding & Strategy" / "We build brands that resonate—crafting identities, strategies, and visual languages that make your business unforgettable."
5. **005** / "Motion & Graphics" / "Dynamic animations and stunning visuals that bring your brand to life, creating experiences that move, engage, and inspire."

## Responsive Behavior
- Desktop: horizontal layout with number left, title center, description right
- Mobile: stacked vertically
