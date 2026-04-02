# Header Specification

## Overview
- **Target file:** `src/components/Header.tsx`
- **Interaction model:** static (fixed position)

## DOM Structure
Fixed header with three sections: logo dots grid (right), "Base on / United Kingdom", "Currently / TIME"

## Computed Styles
### Container (header)
- position: fixed
- top: 12px
- z-index: 9
- width: 100%
- display: flex
- justify-content: flex-end
- align-items: center
- gap: ~32px
- padding: 0 40px

### Text labels
- fontSize: 16px
- fontWeight: 600 (labels like "Base on", "Currently")
- fontWeight: 400 (values like "United Kingdom", time)
- color: rgb(255, 255, 255) on dark sections, rgb(0,0,0) on light sections
- Note: text color appears to change based on scroll position / section background

### Dots grid icon (top right)
- 3x3 grid of dots
- Size: ~44px square
- Color: white (on dark bg)

## Text Content
- "Base on" / "United Kingdom"
- "Currently" / "HH:MM:SS AM" (live clock)

## Responsive Behavior
- Desktop: all elements visible, right-aligned
- Mobile: simplified or hidden
