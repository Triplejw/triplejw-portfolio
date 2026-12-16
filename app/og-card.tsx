// Shared renderer for the Open Graph and Twitter images, so both stay in step.
// Fonts are bundled (SIL Open Font License, see the OFL files in app/og-fonts) because
// the image renderer can't use next/font.

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BrandMark } from "./components/BrandMark";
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
          <BrandMark size={96} />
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
