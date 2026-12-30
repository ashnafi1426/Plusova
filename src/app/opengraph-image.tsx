import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Plusova Media Solution";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          backgroundColor: "#0A5666",
          color: "#F6F2E9",
          padding: "80px",
        }}
      >
        <div style={{ fontSize: 78, fontWeight: 700, color: "#F6F2E9" }}>Plusova</div>
        <div
          style={{
            width: 340,
            height: 8,
            borderRadius: 4,
            backgroundColor: "#F6F2E9",
            marginTop: 14,
          }}
        />
        <div style={{ fontSize: 32, fontWeight: 500, marginTop: 18, color: "#BFE3EA" }}>
          Media Solution
        </div>
      </div>
    ),
    { ...size }
  );
}
