import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1C1C1E",
          borderRadius: 40,
          color: "#FFFFFF",
          fontSize: 72,
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        SL
      </div>
    ),
    { ...size }
  );
}
