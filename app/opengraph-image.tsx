import { ImageResponse } from "next/og";

export const alt = "Joshua JJ Wonder, backend developer building systems for street-level imagery";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#F6F7F5",
          color: "#16202E",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#4A5567" }}>
          Joshua JJ Wonder, backend developer in Chennai
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 900 }}>
          I build backend systems for street-level imagery
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 28, color: "#4A5567" }}>
            Python, FastAPI, PostgreSQL and PostGIS, Docker, computer vision
          </div>
          <svg width="160" height="80" viewBox="0 0 160 80">
            <path d="M8 72 L8 40 L80 40 L80 8 L152 8" fill="none" stroke="#2448C8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="80" cy="40" r="10" fill="#2448C8" stroke="#FFFFFF" strokeWidth="4" />
          </svg>
        </div>
      </div>
    ),
    size,
  );
}
