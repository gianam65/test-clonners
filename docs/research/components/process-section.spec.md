# ProcessSection Specification

## Overview
- **Target file:** `src/components/ProcessSection.tsx`
- **Interaction model:** static

## DOM Structure
- Section (white bg, ~1323px)
  - "Our process" label
  - Main heading
  - 3 process steps in a row

## Computed Styles

### Section
- backgroundColor: rgb(255, 255, 255)
- padding: ~80px 40px

### "Our process" label
- fontSize: 16px, fontWeight: 600, color: black

### Main heading
- text: "Great design isn't just made— it's built step by step. Your journey to digital success starts here"
- fontSize: 64px
- fontWeight: 500
- color: rgb(0, 0, 0)

### Process steps (3 items in row)
Each step:
- Step title: fontSize 32px, fontWeight 500, color black
- Step description: fontSize 16px, fontWeight 400, color black
- Possibly with a small image/icon

### Step data:
1. **Meet us online** - "Let's connect! Share your vision, ideas, and goals with us, and we'll explore how we can bring them to life."
2. **Free estimation** - "We'll outline the scope, timeline, and investment needed to turn your ideas into stunning digital experiences"
3. **Work together** - "Once we're aligned, we dive in—crafting, refining, and building something extraordinary, together"

## Assets
- Process images: `/images/process-01.png`, `/images/process-02.png`

## Responsive Behavior
- Desktop: 3-column layout
- Mobile: stacked single column
