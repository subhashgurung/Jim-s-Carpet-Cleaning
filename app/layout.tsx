import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jimscarpetcleaningplympton.com.au"),
  title: {
    default: "Jim's Carpet Cleaning Plympton | Adelaide's Western Suburbs",
    template: "%s | Jim's Carpet Cleaning Plympton",
  },
  description:
    "Professional carpet cleaning in Plympton and Adelaide's western suburbs. Steam cleaning from $149 for 3 rooms. Fully insured, police-checked, backed by the Jim's Work Guarantee. Call Basu on 0452 621 366.",
  keywords: [
    "carpet cleaning Plympton",
    "carpet cleaning Adelaide",
    "Jim's Carpet Cleaning",
    "steam cleaning Plympton",
    "upholstery cleaning Adelaide",
    "tile and grout cleaning",
  ],
  authors: [{ name: "Basu Thebe" }],
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: "Jim's Carpet Cleaning Plympton",
    images: [
      {
        url: "/images/hero.png",
        width: 1200,
        height: 630,
        alt: "Jim's Carpet Cleaning Plympton — professional carpet cleaning in Adelaide's western suburbs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  alternates: {
    canonical: "https://jimscarpetcleaningplympton.com.au",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className={`${inter.variable} ${outfit.variable}`}>
      <body className="bg-white text-gray-900 antialiased">
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
