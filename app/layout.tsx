import type { Metadata } from "next";
import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import FooterWatch from "./components/FooterWatch";
import SiteEffects from "./components/SiteEffects";
import SmoothScroll from "./components/SmoothScroll";

export const metadata: Metadata = {
  title: { default: "Buckeye Defense — The Ohio State University", template: "%s — Buckeye Defense" },
  description: "A student-led community at Ohio State for defense education, emerging technology, and careers in national security.",
  metadataBase: new URL("https://buckeyedefense.us"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Arimo:wght@400;700&family=Roboto+Mono:wght@500&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Nav />
        {children}
        <Footer />
        <FooterWatch />
        <SiteEffects />
        <SmoothScroll />
      </body>
    </html>
  );
}
