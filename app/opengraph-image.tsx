import { ImageResponse } from "next/og";

export const alt = "Oleh Shynkaryk, AI & Software Development";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const AREAS = [
  "LLM agents",
  "RAG",
  "Evaluations",
  "Python backends",
  "Security",
];

// Rendered once at build time
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background:
          "radial-gradient(ellipse 55% 60% at 78% 38%, rgba(242,179,61,0.18), transparent 70%), #0f1b2e",
        color: "#e9eef5",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: 9999,
            background: "#f2b33d",
            boxShadow: "0 0 40px 12px rgba(242,179,61,0.45)",
          }}
        />
        <span style={{ fontSize: 28, color: "#8a9ab3" }}>
          Vienna · Computer Science, University of Vienna
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span
          style={{
            fontSize: 112,
            fontWeight: 700,
            letterSpacing: -4,
            lineHeight: 1,
          }}
        >
          Oleh Shynkaryk
        </span>
        <span style={{ fontSize: 44, color: "#f2b33d", marginTop: 20 }}>
          AI & Software Development
        </span>
      </div>
      <div style={{ display: "flex", gap: 14 }}>
        {AREAS.map((a) => (
          <span
            key={a}
            style={{
              fontSize: 26,
              padding: "8px 22px",
              borderRadius: 9999,
              border: "2px solid rgba(127,152,188,0.4)",
              color: "#c9d3e2",
            }}
          >
            {a}
          </span>
        ))}
      </div>
    </div>,
    size,
  );
}
