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
    spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 18, stiffness: 120 }, durationInFrames: 20 }),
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
              lineHeight: 1.2,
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
