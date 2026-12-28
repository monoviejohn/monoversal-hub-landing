import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image({ params }: { params: { slug: string } }) {
  const titles: Record<string, string> = {
    "one-destination-not-ten-links":
      "One destination, not ten links",
    "when-interest-stalls": "When someone is interested — and then nothing happens",
  };

  const descriptions: Record<string, string> = {
    "one-destination-not-ten-links":
      "Sending people to a menu of options feels helpful. Often it is the moment focus disappears.",
    "when-interest-stalls":
      "Interest is not the same as a clear next step. A look at the quiet gap between “I’m interested” and “yes”.",
  };

  const title = titles[params.slug] || "Article — Monoversal Hub";
  const description = descriptions[params.slug] || "Practical writing on the conversion gap.";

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
              fontSize: "56px",
              fontWeight: 700,
              lineHeight: 1.08,
              maxWidth: "960px",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#CBBFAE",
              maxWidth: "880px",
              lineHeight: 1.35,
            }}
          >
            {description}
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
