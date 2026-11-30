import type { Metadata, Viewport } from "next";
import {
  Cinzel_Decorative,
  Cormorant_Garamond,
  Noto_Serif_Devanagari,
} from "next/font/google";
import "./globals.css";

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-cinzel",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const notoDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vikrant & Gayatri | Wedding Celebrations, 29 & 30 Dec 2026",
  description:
    "Three days of celebration. A lifetime of togetherness. Join us in celebrating the wedding of Vikrant Wankhede and Gayatri Pawar on 29th & 30th December 2026 at Shivtirth Lawn & Resort, Karanja Lad.",
  openGraph: {
    title: "Vikrant Wankhede & Gayatri Pawar | The Wedding Celebrations",
    description:
      "29th & 30th December 2026 at Shivtirth Lawn & Resort, Karanja Lad, Mangrulpir Road",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3B0910",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzelDecorative.variable} ${cormorantGaramond.variable} ${notoDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#1F0307] text-[#FBF5E6] selection:bg-[#D4AF37]/30 selection:text-[#FBF5E6]">
        {children}
      </body>
    </html>
  );
}
