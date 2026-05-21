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
          body="The rules only apply to new purchases from July 2026. Existing investment properties are unaffected."
        />
      </Sequence>

      <Sequence from={360} durationInFrames={210}>
        <PointScene
          number={2}
          heading="Who it affects"
          body="New builds still qualify for negative gearing. The change only targets established properties purchased from July 2026."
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
