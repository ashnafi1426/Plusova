import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Key Digital Marketing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// TODO: Enhance dynamic Open Graph image with brand logo and typography.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          backgroundColor: "#111111",
          color: "#FFFFFF",
          padding: "80px",
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 800, color: "#D9A441" }}>KEY</div>
        <div style={{ fontSize: 36, fontWeight: 500, marginTop: 12 }}>Digital Marketing</div>
      </div>
    ),
    { ...size }
  );
}
