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
    spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 18, stiffness: 120 }, durationInFrames: 20 }),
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
