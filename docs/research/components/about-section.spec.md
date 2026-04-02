# AboutSection Specification

## Overview
- **Target file:** `src/components/AboutSection.tsx`
- **Interaction model:** sticky scroll reveal

## DOM Structure
- Section (white bg, ~2200px tall)
  - Top content block (z-index 2, white bg)
    - "About us" label
    - Large heading
    - 3 stat cards in a row
  - Sticky reveal block (z-index 1, dark bg #1C1C1C, 100vh, sticks at top)
    - Large quote text (white)

## Computed Styles

### Section container
- backgroundColor: rgb(255, 255, 255)
- display: flex
- flexDirection: column
- width: 100%
- height: ~2200px
- position: relative

### "About us" label
- fontSize: 16px
- fontWeight: 600
- color: rgb(0, 0, 0)
- textTransform: none

### Main heading
- text: "We believe in pushing boundaries, breaking the ordinary, and turning ideas into stunning digital masterpieces."
- fontSize: 64px
- fontWeight: 500
- color: rgb(0, 0, 0)
- lineHeight: ~1.1

### Stats row (3 items)
Stats have large numbers with descriptions below:

1. **98** → "Projects that leave a lasting impression. We don't just design; we create experiences that stick"
2. **7** → "The time it takes to craft a bold, unforgettable brand identity. Fast, but never rushed — intentional, refined, impactful."
3. **100** → "Brands transformed with stunning visuals and seamless digital experiences. Yours could be next!"

- Number: fontSize 110px, fontWeight 600, color black
- Description: fontSize 16px, fontWeight 400, color rgb(58, 58, 64) (#3A3A40)

### Sticky dark reveal panel
- position: sticky
- top: 0
- width: 100%
- height: 100vh
- backgroundColor: rgb(28, 28, 28)
- z-index: 1
- display: flex, center aligned
- padding: ~80px

### Sticky panel heading
- text: "We turn ideas into bold digital experiences—where every detail sparks emotion, every design tells a story, and every interaction leaves a lasting impression. This is creativity without limits."
- fontSize: 64px
- fontWeight: 500
- color: rgb(255, 255, 255)

## Responsive Behavior
- Desktop: 3-column stat row, large typography
- Mobile: stacked stats, smaller font sizes
