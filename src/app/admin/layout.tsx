import type { Metadata, Viewport } from "next";
import { Italiana, Jost } from "next/font/google";
import "../globals.css";

// The admin page has its own root layout: it lives outside the /[lang] pages.
const italiana = Italiana({ weight: "400", subsets: ["latin"], variable: "--font-italiana" });
const jost = Jost({ weight: ["300", "400", "500"], subsets: ["latin", "latin-ext"], variable: "--font-jost" });

export const metadata: Metadata = {
  title: "RSVPs · Valia & Modestas",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#F5F5DB" };

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="en" className={`${italiana.variable} ${jost.variable}`}>
      <body>{children}</body>
    </html>
  );
}
