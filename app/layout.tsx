import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import { BackToTop } from "@/components/layout/back-to-top";
import { CompareDrawer } from "@/components/layout/compare-drawer";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Providers } from "@/components/providers";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://apex-real-estate.vercel.app"),
  title: {
    default: "Apex Real Estate | Premium Verified Listings",
    template: "%s | Apex Real Estate",
  },
  description:
    "Find, compare, and book verified properties with Apex Real Estate. Premium buyer advisory and seller listing support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${playfairDisplay.variable} antialiased`}>
        <Providers>
          <SiteHeader />
          <main className="min-h-screen pb-20 lg:pb-0">{children}</main>
          <SiteFooter />
          <CompareDrawer />
          <BackToTop />
          <MobileActionBar />
        </Providers>
      </body>
    </html>
  );
}

