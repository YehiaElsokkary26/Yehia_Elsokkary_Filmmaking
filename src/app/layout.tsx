import type { Metadata } from "next";
import { Bodoni_Moda, Familjen_Grotesk } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Effects from "@/components/Effects";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-bodoni",
  display: "swap",
});

const grotesk = Familjen_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  // Set SITE_URL once the domain is decided.
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Yehia Elsokkary, creative director and filmmaker in Cairo",
    template: "%s | Yehia Elsokkary",
  },
  description:
    "Campaigns, brand films and fashion photography by Yehia Elsokkary, a creative director and filmmaker in Cairo.",
  openGraph: { images: ["/media/posters/reel-poster.jpg"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${grotesk.variable}`}>
      <body className="min-h-dvh flex flex-col bg-ink text-bone">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-burn focus:px-3 focus:py-2 focus:text-black"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <Effects />
      </body>
    </html>
  );
}
