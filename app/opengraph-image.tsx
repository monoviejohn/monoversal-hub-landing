import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "Monoversal Hub — Turn warm interest into one clear next step";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#1F1710",
          color: "#F5EDE0",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "24px",
            color: "#CBBFAE",
          }}
        >
          <div
            style={{
              width: "18px",
              height: "18px",
              borderRadius: "9999px",
              backgroundColor: "#F04D23",
            }}
          />
          <span>Monoversal Hub</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              maxWidth: "960px",
            }}
          >
            Turn warm interest into{" "}
            <span style={{ color: "#F04D23" }}>one clear next step</span>.
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#CBBFAE",
              maxWidth: "880px",
              lineHeight: 1.35,
            }}
          >
            Conversion destinations for experts and local service providers.
          </div>
        </div>

        <div style={{ fontSize: "22px", color: "#8A7D6D" }}>
          One page. One offer. One clear action.
        </div>
      </div>
    ),
    { ...size }
  );
}
