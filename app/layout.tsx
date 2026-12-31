import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Keerthana N T — Engineering, Intelligence, Innovation",
  description: "Mechanical engineering, aerospace, AI and software projects by Keerthana N T.",
  openGraph: {
    title: "Keerthana N T — Portfolio",
    description: "Engineering meets intelligence. Explore my work across mechanical systems, aerospace and AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}