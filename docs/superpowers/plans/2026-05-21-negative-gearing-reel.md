# Negative Gearing Reel Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 30-second Instagram Reel (1080×1920) for Conrad Palmer Finance covering the new negative gearing rules, using animated kinetic typography in a blue gradient style.

**Architecture:** Six scenes (Hook, Subhook, three PointScenes, CTA) composed into a single `NegativeGearingReel` root composition. A shared `Background` component provides the gradient. `PointScene` is a reusable component that takes props — instantiated three times with different content.

**Tech Stack:** Remotion 4.0, React 19, TypeScript, Tailwind v4, `remotion` spring/interpolate APIs

---

## File Map

| Action | Path | Responsibility |
|--------|------|---------------|
| Create | `src/components/Background.tsx` | Blue gradient backdrop, full-bleed, shared by all scenes |
| Create | `src/scenes/HookScene.tsx` | Hook text + subhook text with spring/fade animations |
| Create | `src/scenes/PointScene.tsx` | Reusable numbered point (number, heading, body props) |
| Create | `src/scenes/CTAScene.tsx` | "Save this. DM me GEARING." badge + handle |
| Create | `src/compositions/NegativeGearingReel.tsx` | Root composition, assembles all scenes via `<Sequence>` |
| Modify | `src/Root.tsx` | Register `NegativeGearingReel` alongside existing `MyComp` |

---

## Task 1: Background component

**Files:**
- Create: `src/components/Background.tsx`

- [ ] **Step 1: Create the file**

```tsx
// src/components/Background.tsx
export const Background: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(145deg, #1a3a5c, #0d2137)",
      }}
    />
  );
};
```

- [ ] **Step 2: Verify in Studio**

Make sure `npm run dev` is running. Open http://localhost:3000. You won't see this component yet — that's fine. Proceed to Task 2.

- [ ] **Step 3: Commit**

```bash
cd my-reels
git add src/components/Background.tsx
git commit -m "feat: add Background gradient component"
```

---

## Task 2: HookScene

**Files:**
- Create: `src/scenes/HookScene.tsx`

The hook text punches in with a spring scale. The subhook fades in 60 frames later (2 seconds). This scene spans frames 0–150 in the final composition, but is written as if it starts at frame 0 — Remotion's `<Sequence>` handles the offset.

- [ ] **Step 1: Create the file**

```tsx
// src/scenes/HookScene.tsx
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { Background } from "../components/Background";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hookScale = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
    durationInFrames: 20,
  });

  const subhookOpacity = interpolate(frame, [60, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Background />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "0 64px",
          gap: 24,
        }}
      >
        {/* Hook */}
        <div
          style={{
            transform: `scale(${hookScale})`,
            transformOrigin: "left center",
          }}
        >
          <p
            style={{
              color: "#ffffff",
              fontSize: 72,
              fontWeight: 900,
              lineHeight: 1.1,
              margin: 0,
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            }}
          >
            Everyone's panicking about negative gearing.
          </p>
        </div>

        {/* Subhook */}
        <div style={{ opacity: subhookOpacity }}>
          <p
            style={{
              color: "#4da6ff",
              fontSize: 44,
              fontWeight: 600,
              lineHeight: 1.3,
              margin: 0,
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            }}
          >
            Here's what actually changes for you.
          </p>
        </div>
      </div>
    </div>
  );
};
```

- [ ] **Step 2: Wire it into Root temporarily for visual check**

Open `src/Root.tsx` and add a temporary composition to preview:

```tsx
import "./index.css";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { HookScene } from "./scenes/HookScene";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MyComp"
        component={MyComposition}
        durationInFrames={60}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="HookPreview"
        component={HookScene}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
```

- [ ] **Step 3: Verify in Studio**

In the Studio at http://localhost:3000, select `HookPreview`. Scrub through frames 0–150:
- Frame 0–20: hook text scales in from 0 → 1
- Frame 60–90: subhook fades in
- Frame 90+: both texts fully visible

- [ ] **Step 4: Commit**

```bash
git add src/scenes/HookScene.tsx src/Root.tsx
git commit -m "feat: add HookScene with spring + fade animations"
```

---

## Task 3: PointScene (reusable)

**Files:**
- Create: `src/scenes/PointScene.tsx`

Each numbered point animates in three stages: number circle scales in → heading slides up → body text fades in 10 frames after heading. This component renders relative to its own frame 0 — the offset is handled by `<Sequence>` in the composition.

- [ ] **Step 1: Create the file**

```tsx
// src/scenes/PointScene.tsx
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { Background } from "../components/Background";

interface PointSceneProps {
  number: number;
  heading: string;
  body: string;
}

export const PointScene: React.FC<PointSceneProps> = ({ number, heading, body }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const numberScale = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
    durationInFrames: 20,
  });

  const headingY = interpolate(
    spring({ frame: frame - 15, fps, config: { damping: 18, stiffness: 120 }, durationInFrames: 20 }),
    [0, 1],
    [40, 0]
  );

  const headingOpacity = interpolate(frame, [15, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bodyOpacity = interpolate(frame, [25, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Background />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 64px",
          gap: 32,
        }}
      >
        {/* Number circle */}
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: "50%",
            border: "4px solid #4da6ff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${numberScale})`,
          }}
        >
          <span
            style={{
              color: "#4da6ff",
              fontSize: 52,
              fontWeight: 900,
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            }}
          >
            {number}
          </span>
        </div>

        {/* Heading */}
        <div
          style={{
            opacity: headingOpacity,
            transform: `translateY(${headingY}px)`,
          }}
        >
          <p
            style={{
              color: "#ffffff",
              fontSize: 60,
              fontWeight: 800,
              lineHeight: 1.2,
              margin: 0,
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            }}
          >
            {heading}
          </p>
        </div>

        {/* Body */}
        <div style={{ opacity: bodyOpacity }}>
          <p
            style={{
              color: "#9ab8d4",
              fontSize: 38,
              fontWeight: 400,
              lineHeight: 1.5,
              margin: 0,
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            }}
          >
            {body}
          </p>
        </div>
      </div>
    </div>
  );
};
```

- [ ] **Step 2: Add a preview composition to Root.tsx**

```tsx
import "./index.css";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { HookScene } from "./scenes/HookScene";
import { PointScene } from "./scenes/PointScene";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MyComp"
        component={MyComposition}
        durationInFrames={60}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="HookPreview"
        component={HookScene}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PointPreview"
        component={PointScene}
        durationInFrames={210}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          number: 1,
          heading: "What actually changed",
          body: "The rules only apply to new purchases after the policy start date. Existing investment properties are unaffected.",
        }}
      />
    </>
  );
};
```

- [ ] **Step 3: Verify in Studio**

Select `PointPreview`. Scrub through:
- Frame 0–20: number circle scales in
- Frame 15–30: heading slides up and fades in
- Frame 25–45: body text fades in
- Frame 45+: all three elements fully visible

- [ ] **Step 4: Commit**

```bash
git add src/scenes/PointScene.tsx src/Root.tsx
git commit -m "feat: add reusable PointScene with staggered animations"
```

---

## Task 4: CTAScene

**Files:**
- Create: `src/scenes/CTAScene.tsx`

"Save this." fades in first. The blue CTA badge slides up from below 20 frames later. The handle line fades in last.

- [ ] **Step 1: Create the file**

```tsx
// src/scenes/CTAScene.tsx
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { Background } from "../components/Background";

export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const saveOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgeY = interpolate(
    spring({ frame: frame - 20, fps, config: { damping: 18, stiffness: 120 }, durationInFrames: 20 }),
    [0, 1],
    [80, 0]
  );

  const badgeOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const handleOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Background />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "0 64px",
          gap: 32,
        }}
      >
        {/* "Save this." */}
        <div style={{ opacity: saveOpacity }}>
          <p
            style={{
              color: "#ffffff",
              fontSize: 72,
              fontWeight: 900,
              margin: 0,
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            }}
          >
            Save this.
          </p>
        </div>

        {/* CTA badge */}
        <div
          style={{
            opacity: badgeOpacity,
            transform: `translateY(${badgeY}px)`,
            background: "#4da6ff",
            borderRadius: 12,
            padding: "20px 32px",
          }}
        >
          <p
            style={{
              color: "#ffffff",
              fontSize: 44,
              fontWeight: 700,
              margin: 0,
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            }}
          >
            DM me GEARING for the full breakdown.
          </p>
        </div>

        {/* Handle */}
        <div style={{ opacity: handleOpacity }}>
          <p
            style={{
              color: "#9ab8d4",
              fontSize: 32,
              fontWeight: 500,
              margin: 0,
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            }}
          >
            Conrad Palmer · Finance Broker · Gold Coast
          </p>
        </div>
      </div>
    </div>
  );
};
```

- [ ] **Step 2: Add preview to Root.tsx**

```tsx
import "./index.css";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { HookScene } from "./scenes/HookScene";
import { PointScene } from "./scenes/PointScene";
import { CTAScene } from "./scenes/CTAScene";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MyComp"
        component={MyComposition}
        durationInFrames={60}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="HookPreview"
        component={HookScene}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PointPreview"
        component={PointScene}
        durationInFrames={210}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          number: 1,
          heading: "What actually changed",
          body: "The rules only apply to new purchases after the policy start date. Existing investment properties are unaffected.",
        }}
      />
      <Composition
        id="CTAPreview"
        component={CTAScene}
        durationInFrames={120}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
```

- [ ] **Step 3: Verify in Studio**

Select `CTAPreview`. Scrub through:
- Frame 0–20: "Save this." fades in
- Frame 20–40: CTA badge slides up from below and fades in
- Frame 50–70: handle line fades in
- Frame 70+: all elements fully visible

- [ ] **Step 4: Commit**

```bash
git add src/scenes/CTAScene.tsx src/Root.tsx
git commit -m "feat: add CTAScene with staggered fade and slide animations"
```

---

## Task 5: Assemble NegativeGearingReel composition

**Files:**
- Create: `src/compositions/NegativeGearingReel.tsx`
- Modify: `src/Root.tsx`

This is where all scenes are sequenced together using Remotion's `<Sequence>` component. Each `<Sequence from={N}>` offsets the child component's frame counter so it starts at 0 internally.

Scene offsets (from the spec):
- Hook: frames 0–150
- Point 1: frames 150–360 (210 frames)
- Point 2: frames 360–570 (210 frames)
- Point 3: frames 570–780 (210 frames)
- CTA: frames 780–900 (120 frames)

- [ ] **Step 1: Create the composition**

```tsx
// src/compositions/NegativeGearingReel.tsx
import { Sequence } from "remotion";
import { HookScene } from "../scenes/HookScene";
import { PointScene } from "../scenes/PointScene";
import { CTAScene } from "../scenes/CTAScene";

export const NegativeGearingReel: React.FC = () => {
  return (
    <>
      <Sequence from={0} durationInFrames={150}>
        <HookScene />
      </Sequence>

      <Sequence from={150} durationInFrames={210}>
        <PointScene
          number={1}
          heading="What actually changed"
          body="The rules only apply to new purchases after the policy start date. Existing investment properties are unaffected."
        />
      </Sequence>

      <Sequence from={360} durationInFrames={210}>
        <PointScene
          number={2}
          heading="Who it affects"
          body="New builds still qualify for negative gearing. The change targets established properties bought new from the cut-off date."
        />
      </Sequence>

      <Sequence from={570} durationInFrames={210}>
        <PointScene
          number={3}
          heading="What to do about your loan structure"
          body="If you're buying new, structure matters more than ever. 60+ lenders assess this differently."
        />
      </Sequence>

      <Sequence from={780} durationInFrames={120}>
        <CTAScene />
      </Sequence>
    </>
  );
};
```

- [ ] **Step 2: Register it in Root.tsx and clean up preview compositions**

Replace `src/Root.tsx` entirely:

```tsx
import "./index.css";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { NegativeGearingReel } from "./compositions/NegativeGearingReel";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MyComp"
        component={MyComposition}
        durationInFrames={60}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="NegativeGearingReel"
        component={NegativeGearingReel}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
```

- [ ] **Step 3: Verify the full reel in Studio**

Select `NegativeGearingReel` in the Studio. Scrub through the full 900 frames and verify:

| Frame range | Expected |
|-------------|----------|
| 0–90 | Hook text scales in |
| 90–150 | Subhook fades in below hook |
| 150–360 | Point 1 animates in (circle → heading → body) |
| 360–570 | Point 2 animates in fresh from frame 0 |
| 570–780 | Point 3 animates in fresh from frame 0 |
| 780–900 | "Save this." → CTA badge → handle |

- [ ] **Step 4: Commit**

```bash
git add src/compositions/NegativeGearingReel.tsx src/Root.tsx
git commit -m "feat: assemble NegativeGearingReel composition with all scenes"
```

---

## Task 6: Fill in policy details and render

**Files:**
- Modify: `src/compositions/NegativeGearingReel.tsx`

The copy in Task 5 uses placeholder policy details. Before rendering, replace them with the actual figures.

- [ ] **Step 1: Update the copy in NegativeGearingReel.tsx**

In `src/compositions/NegativeGearingReel.tsx`, update the three `PointScene` body props with the real policy details:

- Point 1 body: replace "the policy start date" with the actual date
- Point 2 body: replace "the cut-off date" with the actual date
- Point 3 body: keep as-is (already accurate)

- [ ] **Step 2: Render the video**

```bash
cd my-reels
npx remotion render NegativeGearingReel out/negative-gearing-reel.mp4
```

Expected output: a progress bar, then:
```
✅ Rendered NegativeGearingReel
Output: out/negative-gearing-reel.mp4
```

- [ ] **Step 3: Review the output**

Open `out/negative-gearing-reel.mp4` and watch the full 30 seconds. Check:
- All animations play smoothly with no jumps
- Text is readable at each scene
- CTA is visible and correct

- [ ] **Step 4: Commit**

```bash
git add src/compositions/NegativeGearingReel.tsx
git commit -m "content: fill in negative gearing policy details"
```
