# HeroSection Specification

## Overview
- **Target file:** `src/components/HeroSection.tsx`
- **Interaction model:** static + auto-scrolling ticker at bottom

## DOM Structure
- Section container (black bg, full viewport height, overflow hidden)
  - Background image (woman portrait, absolute positioned, covers section)
  - Content overlay with flex column layout
    - Large heading "NESTIVE" (line 1)
    - Large heading "STUDIO.@20" (line 2)
    - Bottom area with description text and links
    - Ticker/marquee bar at very bottom

## Computed Styles

### Section container
- display: flex
- flexDirection: row
- justifyContent: center
- alignItems: center
- width: 100%
- height: 100vh (approximately 1750px)
- position: relative
- overflow: hidden
- backgroundColor: rgb(0, 0, 0)

### Background image
- position: absolute
- width: 100%
- height: 100%
- objectFit: cover
- Image: `/images/hero-portrait.jpeg`

### H1 "NESTIVE" (first line)
- fontSize: 175px
- fontWeight: 600
- lineHeight: 157.5px (0.9em)
- letterSpacing: -5.25px
- color: rgb(255, 255, 255)
- textTransform: uppercase
- The text has a mix-blend-mode or semi-transparency effect over the image

### H1 "STUDIO.@20" (second line)
- Same styles as first H1
- Positioned below, slightly indented right

### Description paragraph
- text: "At Nestive, we craft bold visuals and unforgettable experiences. Design that stands out, creativity that flows— let's bring your brand to life!"
- fontSize: 24px
- fontWeight: 500
- lineHeight: 28.8px (1.2em)
- color: rgb(255, 255, 255)
- maxWidth: ~500px
- Positioned bottom-right area

### "Show reel" button area
- fontSize: 16px
- fontWeight: 600
- color: white
- Has a play triangle icon (▶) before text

### "@nestive.studio" text
- fontSize: 16px
- fontWeight: 600
- color: white

### Bottom ticker/marquee
- Contains: "Helping with", "Website Design", "Framer Development", "Product Design", "Branding and Strategy", "Motion and Graphics"
- fontSize: 16px
- fontWeight: 600
- color: white on dark pill/button backgrounds
- Auto-scrolling horizontally (CSS animation or JS-based marquee)
- Background: rgba(255,255,255,0.15) pill shapes

## Assets
- Background image: `/images/hero-portrait.jpeg`

## Text Content (verbatim)
- "NESTIVE"
- "STUDIO.@20"
- "At Nestive, we craft bold visuals and unforgettable experiences. Design that stands out, creativity that flows— let's bring your brand to life!"
- "Show reel"
- "@nestive.studio"
- Ticker items: "Helping with", "Website Design", "Framer Development", "Product Design", "Branding and Strategy", "Motion and Graphics"

## Responsive Behavior
- Desktop (1440px): Full layout as described
- Mobile (390px): Heading scales down significantly, stacked layout
