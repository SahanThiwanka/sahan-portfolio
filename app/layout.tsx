import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import CursorGlow from "@/components/CursorGlow";
import { site } from "@/lib/data";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

const siteUrl = "https://sahan-thiwanka.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sahan Thiwanka — Full-Stack Developer & AI Researcher",
  description:
    "Full-Stack Developer and AI Researcher building production-grade web applications with React, Next.js and TypeScript, and researching privacy-preserving federated AI for healthcare.",
  keywords: [
    "Sahan Thiwanka",
    "Full-Stack Developer",
    "AI Researcher",
    "Next.js",
    "React",
    "TypeScript",
    "Federated Learning",
    "Sri Lanka",
  ],
  openGraph: {
    title: "Sahan Thiwanka — Full-Stack Developer & AI Researcher",
    description:
      "Building production-grade web applications and privacy-preserving healthcare AI.",
    url: siteUrl,
    siteName: "Sahan Thiwanka",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sahan Thiwanka — Full-Stack Developer & AI Researcher",
    description:
      "Building production-grade web applications and privacy-preserving healthcare AI.",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sahan Thiwanka De Silva",
  url: siteUrl,
  email: `mailto:${site.email}`,
  jobTitle: "Full-Stack Developer & AI Researcher",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Colombo",
    addressCountry: "LK",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "University of Plymouth",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "NSBM Green University",
    },
  ],
  sameAs: [site.github, site.linkedin],
  knowsAbout: [
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Python",
    "PyTorch",
    "Federated Learning",
    "Machine Learning",
    "Blockchain",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
