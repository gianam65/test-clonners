# StatsLogosSection Specification

## Overview
- **Target file:** `src/components/StatsLogosSection.tsx`
- **Interaction model:** static

## DOM Structure
- Section (white/transparent bg, ~1065px tall)
  - Heading area
  - Large "100" number
  - Description text
  - Logo grid (12 client logos)

## Computed Styles

### Section
- backgroundColor: transparent (white page bg)
- padding: ~80px 40px

### Heading
- text: "We've helped over 100+ companies including"
- fontSize: 64px
- fontWeight: 500
- color: rgb(0, 0, 0)

### Large number
- text: "100"
- fontSize: 280px
- fontWeight: 800
- color: rgb(210, 210, 212) (#D2D2D4) - very light gray

### Description
- text: "We've partnered with 100+ brands, crafting bold designs and digital experiences that captivate, inspire, and leave a lasting impact. Your brand could be next!"
- fontSize: 16px
- fontWeight: 400
- color: rgb(0, 0, 0)

### Logo grid
- 12 logos in a row/grid
- Images: `/images/logos/logo-01.svg` through `/images/logos/logo-12.png`
- Logos are grayscale/muted, small (~48-68px wide)
- Evenly spaced in a row with wrapping

## Responsive Behavior
- Desktop: logos in single row, large "100"
- Mobile: logos wrap, smaller number
