import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://luis-portfolio-three.vercel.app/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Luis Alberto Colón — Software Developer & IT Professional",
    template: "%s | Luis Alberto Colón",
  },
  description:
    "Development Programmer Analyst at Citi, building infrastructure, tooling, and monitoring for an AI-driven software development lifecycle. Founder of NodeLink Technologies, an IT and compliance services company for small businesses and medical offices in Tampa.",
  keywords: [
    "Luis Alberto Colón",
    "Software Developer",
    "Development Programmer Analyst",
    "IT Professional",
    "Cloud Engineer",
    "Cybersecurity",
    "AWS",
    "Next.js",
    "Go",
    "Network Security",
    "MSP",
    "Tampa Florida",
  ],
  authors: [{ name: "Luis Alberto Colón" }],
  creator: "Luis Alberto Colón",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Luis Alberto Colón — Software Developer & IT Professional",
    description:
      "Development Programmer Analyst at Citi and founder of NodeLink Technologies. I build practical software for security, automation, and cloud infrastructure.",
    siteName: "Luis Alberto Colón",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luis Alberto Colón — Software Developer & IT Professional",
    description:
      "Development Programmer Analyst at Citi and founder of NodeLink Technologies. I build practical software for security, automation, and cloud infrastructure.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
