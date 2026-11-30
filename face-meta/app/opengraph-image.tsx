import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Face-Meta — Calm, Ingredient-Led Skin Analysis";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F5F1EB",
          padding: "72px",
          border: "2px solid #DDD7CC",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#234B3A",
          }}
        >
          Face-Meta · Private Skin Companion
        </div>
        <div
          style={{
            fontSize: 64,
            color: "#252525",
            lineHeight: 1.1,
            maxWidth: "85%",
          }}
        >
          Understand what your skin is asking for today.
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #DDD7CC",
            paddingTop: "24px",
            fontSize: 24,
            color: "#5B5B55",
          }}
        >
          <span>In-browser analysis · Zero image storage</span>
          <span style={{ color: "#234B3A", fontWeight: 600 }}>face-meta</span>
        </div>
      </div>
    ),
    { ...size }
  );
}