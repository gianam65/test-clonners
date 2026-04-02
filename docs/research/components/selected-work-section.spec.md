# SelectedWorkSection Specification

## Overview
- **Target file:** `src/components/SelectedWorkSection.tsx`
- **Interaction model:** static (scroll through projects)

## DOM Structure
- Section (dark bg #1C1C1C, ~4275px tall)
  - "Selected work" label at top
  - 5 project blocks stacked vertically, each with:
    - Large project title
    - Category tags
    - Description
    - "View Project" link
    - Project image

## Computed Styles

### Section container
- backgroundColor: rgb(28, 28, 28)
- padding: ~80px 40px
- width: 100%

### "Selected work" label
- fontSize: 16px, fontWeight: 600, color: white

### Project title
- fontSize: 150px
- fontWeight: 500
- color: rgb(255, 255, 255)
- lineHeight: ~0.9

### Category/tags
- fontSize: 16px
- fontWeight: 400
- color: rgb(255, 255, 255)

### Description
- fontSize: 16px
- fontWeight: 400
- color: rgb(255, 255, 255)

### "View Project" link
- fontSize: 16px
- fontWeight: 600
- color: rgb(255, 255, 255)
- Has arrow icon

### Project image
- width: 100% of container
- borderRadius: ~16px
- objectFit: cover
- aspect-ratio: ~4:5

## Project Data:
1. **Zyver** - "A vibrant motion and graphics project for a next-gen audio brand, turning sound into visual storytelling." - Category: "Motion and Graphics" - Image: `/images/project-zyver.png`
2. **Lysten** - Category: "Motion and Graphics / Branding and Strategy" - Image: `/images/project-lysten.png`
3. **Nexura** - Category: "Website Design / Branding and Strategy" - Image: `/images/project-nexura.png`
4. **VividFrame** - Category: "Branding and Strategy / Website Design" - Image: `/images/project-vividframe.png`
5. **Entuitive** - Category: "Framer Development / Motion and Graphics" - Image: `/images/project-entuitive.png`

## Responsive Behavior
- Desktop: large titles, images at full width
- Mobile: smaller titles (~60px), stacked layout
