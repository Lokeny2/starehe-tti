// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://sttiinstitute.ac.ke"), // set your real domain
  title: { default: "Starehe Technical Training Institute", template: "%s | STTI" },
  description:
    "A six-month bridge programme for Starehe Boys' Centre Form 4 leavers — CPA and full-stack development with AI literacy.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}