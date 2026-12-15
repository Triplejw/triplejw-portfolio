// Shared renderer for the Open Graph and Twitter images, so both stay in step.
// Fonts are bundled (SIL Open Font License, see the OFL files in app/og-fonts) because
// the image renderer can't use next/font.

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { hero } from "./content";

export const ogSize = { width: 1200, height: 630 };

const fontPath = (file: string) => join(process.cwd(), "app", "og-fonts", file);

export async function renderOgCard() {
  const [display, mono] = await Promise.all([
    readFile(fontPath("ChakraPetch-Bold.ttf")),
    readFile(fontPath("IBMPlexMono-Regular.ttf")),
  ]);
  const domains = `${hero.domains.slice(0, -1).join(", ")} & ${hero.domains[hero.domains.length - 1]}`;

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
          color: "#0E1726",
          fontFamily: "Plex Mono",
          backgroundColor: "#F2F4F7",
          backgroundImage:
            "radial-gradient(circle at 88% 12%, rgba(63, 208, 255, 0.35), rgba(242, 244, 247, 0) 42%), radial-gradient(circle at 4% 96%, rgba(51, 70, 211, 0.2), rgba(242, 244, 247, 0) 46%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#0A6EA8" }}>{hero.greeting}</div>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Chakra Petch", fontSize: 96, lineHeight: 1.02 }}>
          <span>{hero.role}</span>
          <span
            style={{
              backgroundImage: "linear-gradient(100deg, #0A78B4, #3346D3)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {domains}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 26, color: "#47536A" }}>
            Python, FastAPI, PostgreSQL, Docker, computer vision
          </div>
          <svg width="96" height="96" viewBox="0 0 32 32">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#0A78B4" />
                <stop offset="1" stopColor="#3346D3" />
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
    {
      ...ogSize,
      fonts: [
        { name: "Chakra Petch", data: display, weight: 700, style: "normal" },
        { name: "Plex Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
