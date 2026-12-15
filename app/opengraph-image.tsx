import { ImageResponse } from "next/og";

export const alt = "Joshua JJ Wonder, software engineer focused on backend development";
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
          background: "#F1F3EE",
          color: "#10231C",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#44564D" }}>
          Hi, I&apos;m Joshua JJ Wonder
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 88, fontWeight: 700, lineHeight: 1.04, letterSpacing: -3 }}>
          <span>Software engineer</span>
          <span style={{ color: "#0F6B4B" }}>Backend, DevOps &amp; AI</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 28, color: "#44564D" }}>
            Python, FastAPI, PostgreSQL, Docker, computer vision
          </div>
          <svg width="96" height="96" viewBox="0 0 32 32">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#0F6B4B" />
                <stop offset="1" stopColor="#B8891C" />
              </linearGradient>
            </defs>
            <rect width="32" height="32" rx="9" fill="url(#g)" />
            <path d="M11.5 10.5 7 16l4.5 5.5" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18.25 9.5 13.75 22.5" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20.5 10.5 25 16l-4.5 5.5" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    ),
    size,
  );
}
