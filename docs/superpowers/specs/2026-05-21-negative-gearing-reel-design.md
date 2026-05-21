# Negative Gearing Reel — Design Spec

**Date:** 2026-05-21
**Project:** my-reels (Remotion)
**Platform:** Instagram Reels

---

## Overview

A 30-second Instagram Reel for Conrad Palmer Finance (Gold Coast mortgage broker) covering the new negative gearing rules. Tone: calm reassurance — "Everyone's panicking. Here's what actually changes for you."

---

## Technical Specs

- **Dimensions:** 1080 × 1920 (9:16 vertical)
- **Frame rate:** 30 fps
- **Duration:** 900 frames (30 seconds)
- **Visual style:** Blue gradient (`#1a3a5c → #0d2137`) with `#4da6ff` accent, white text

---

## Scene Breakdown

| Scene | Frames | Duration | Content |
|-------|--------|----------|---------|
| Hook | 0–90 | 3s | "Everyone's panicking about negative gearing." |
| Subhook | 90–150 | 2s | "Here's what actually changes for you." |
| Point 1 | 150–360 | 7s | ① What actually changed |
| Point 2 | 360–570 | 7s | ② Who it affects (existing vs new builds) |
| Point 3 | 570–780 | 7s | ③ What to do about your loan structure |
| CTA | 780–900 | 4s | "Save this. DM me GEARING." |

---

## Copy

**Hook:** "Everyone's panicking about negative gearing."
**Subhook:** "Here's what actually changes for you."

**① What actually changed**
The rules only apply to new purchases after the policy start date. Existing investment properties are unaffected.

**② Who it affects**
New builds still qualify for negative gearing. The change targets established properties — bought new from the cut-off date.

**③ What to do about your loan structure**
If you're buying new, structure matters more than ever. 60+ lenders assess this differently.

**CTA:** "Save this. DM me GEARING for the full breakdown."
Conrad Palmer · Finance Broker · Gold Coast

> **Note:** Fill in the exact policy cut-off date and new build definition before publishing.

---

## Component Architecture

```
src/
  compositions/
    NegativeGearingReel.tsx   # Root composition, 1080×1920, 900 frames
  scenes/
    HookScene.tsx             # Hook + subhook text animations
    PointScene.tsx            # Reusable numbered point (props: number, heading, body)
    CTAScene.tsx              # CTA + handle badge
  components/
    Background.tsx            # Blue gradient, shared across scenes
```

### Animation Approach

- `spring({ damping: 18, stiffness: 120 })` — snappy entrances throughout
- Hook: text punches in with spring scale
- Subhook: `interpolate()` opacity fade
- PointScene: number circle scales in → heading slides up → body fades in (10-frame stagger)
- CTA: "Save this." fades in, badge slides up from bottom

### Root Composition Registration

Register `NegativeGearingReel` in `src/Root.tsx` alongside the existing blank `MyComp`. Set `id="NegativeGearingReel"`, `width={1080}`, `height={1920}`, `fps={30}`, `durationInFrames={900}`.

---

## Out of Scope

- Audio/music track (can be added in post or via Remotion's `<Audio>` if needed later)
- Talking-head video overlay
- Multiple language versions
