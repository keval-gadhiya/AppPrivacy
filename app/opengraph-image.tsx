import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Save Later — Keep what matters. Come back when you're ready.";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFFFFF",
          padding: "72px",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "96px",
            height: "96px",
            borderRadius: "24px",
            background: "#1C1C1E",
            color: "#FFFFFF",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 44,
            fontWeight: 700,
          }}
        >
          SL
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              color: "#1C1C1E",
              lineHeight: 1.05,
            }}
          >
            Save Later
          </div>
          <div
            style={{
              fontSize: 32,
              color: "#3A3A3C",
              lineHeight: 1.35,
              maxWidth: 820,
            }}
          >
            Keep what matters. Come back when you&apos;re ready.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
