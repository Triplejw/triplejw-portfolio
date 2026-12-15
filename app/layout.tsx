import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Schibsted_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = "https://triplejw-portfolio.vercel.app";
const title = "Joshua JJ Wonder, backend developer";
const description =
  "Backend developer building Python and FastAPI services for a street-level imagery platform: privacy pipelines, map APIs and internal tools. Based in Chennai, India.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Joshua JJ Wonder",
    "TripleJW",
    "Backend Developer",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "PostGIS",
    "Computer Vision",
    "Chennai",
  ],
  authors: [{ name: "Joshua JJ Wonder", url: siteUrl }],
  creator: "Joshua JJ Wonder",
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: siteUrl,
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
  themeColor: "#F6F7F5",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
