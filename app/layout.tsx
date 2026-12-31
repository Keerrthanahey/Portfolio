import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Keerthana N T — Engineering, Intelligence, Innovation",
  description: "Mechanical engineering, aerospace, AI and software projects by Keerthana N T.",
  metadataBase: new URL("https://keerthana-portfolio.vercel.app"),
  openGraph: {
    title: "Keerthana N T — Portfolio",
    description: "Engineering meets intelligence. Explore my work across mechanical systems, aerospace and AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}