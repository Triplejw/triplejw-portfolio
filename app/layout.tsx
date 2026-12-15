import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import { site } from "./content";
import "./globals.css";

const sans = Schibsted_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const title = "Joshua JJ Wonder, software engineer";
const description =
  "Software engineer in Chennai, India, focused on backend development: Python and FastAPI APIs, PostgreSQL databases, Docker deployments on Linux, and computer vision.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: [
    "Joshua JJ Wonder",
    "TripleJW",
    "Software Engineer",
    "Backend Developer",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Docker",
    "Computer Vision",
    "Chennai",
  ],
  authors: [{ name: "Joshua JJ Wonder", url: site.url }],
  creator: "Joshua JJ Wonder",
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: site.url,
    title,
    description,
    siteName: "Joshua JJ Wonder",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F7F5" },
    { media: "(prefers-color-scheme: dark)", color: "#10151D" },
  ],
};

// Runs before first paint so the saved or system theme never flashes.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}document.documentElement.dataset.js=""})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
