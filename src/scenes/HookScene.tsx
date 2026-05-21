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
            Everyone&apos;s panicking about negative gearing.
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
            Here&apos;s what actually changes for you.
          </p>
        </div>
      </div>
    </div>
  );
};
