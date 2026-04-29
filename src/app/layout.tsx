import type { Metadata } from "next";
import { Playfair_Display, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-barlow",
});

export const metadata: Metadata = {
  title: "Haircuts & Headshots — Atlanta",
  description:
    "Precision haircuts and professional headshots for creatives and professionals. Atlanta, GA. Book now.",
  openGraph: {
    title: "Haircuts & Headshots — Atlanta",
    description:
      "Precision haircuts and professional headshots for creatives and professionals.",
    type: "website",
    locale: "en_US",
    siteName: "Haircuts & Headshots",
  },
  twitter: {
    card: "summary_large_image",
    title: "Haircuts & Headshots — Atlanta",
    description:
      "Precision haircuts and professional headshots for creatives and professionals.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${barlow.variable}`}>
      <body className="bg-bg text-bone font-body antialiased">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
