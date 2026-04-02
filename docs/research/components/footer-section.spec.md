# FooterSection Specification

## Overview
- **Target file:** `src/components/FooterSection.tsx`
- **Interaction model:** static

## DOM Structure
- Section (dark bg #000, tall)
  - CTA area with large heading
  - "Book a call" button
  - Team description
  - Navigation links grid
  - Social links
  - Bottom bar with copyright

## Computed Styles

### Section
- backgroundColor: rgb(0, 0, 0)
- color: rgb(255, 255, 255)
- padding: ~80px 40px

### CTA heading
- Large text inviting contact
- fontSize: ~64-80px
- fontWeight: 500
- color: white

### "Book a call" button
- fontSize: 16px
- fontWeight: 600
- Background: white or #E33817
- Color: black
- borderRadius: full (pill shape)
- padding: ~12px 24px

### Team description
- Paragraph about the multidisciplinary team
- fontSize: 16px, color: white/light gray

### Navigation links
- Columns: Contact, About, Services, Works
- fontSize: 16px
- color: white with hover underline

### Social links
- Twitter/X, Instagram, LinkedIn, Behance
- fontSize: 16px

### Bottom bar
- Copyright text
- Legal links: Terms, Privacy
- fontSize: 14px
- color: #A1A1A8

## Responsive Behavior
- Desktop: multi-column footer layout
- Mobile: stacked single column
