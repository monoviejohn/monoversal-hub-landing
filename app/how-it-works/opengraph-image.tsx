import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "How it works — Monoversal Hub";
export const size = { width: 1200, height: 630 };
export const type = "image/png";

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
            How it works{" "}
            <span style={{ color: "#F04D23" }}>
              — Assessment first, then a focused page.
            </span>
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#CBBFAE",
              maxWidth: "880px",
              lineHeight: 1.35,
            }}
          >
            A clear process. No package theatre. We start by helping you see the gap.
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

