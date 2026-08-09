import type { Metadata } from "next";
import { DM_Serif_Text, Montserrat } from "next/font/google";
import "./globals.css";

const dmSerif = DM_Serif_Text({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Daily Glow Co — Wellness, tear by tear",
  description:
    "Five botanical liquid sachets for gut, sleep, skin, mood and women's wellness. Product of Australia. Tear, drink and glow.",
  metadataBase: new URL("https://www.dailyglowco.com.au"),
  openGraph: {
    title: "Daily Glow Co — Wellness, tear by tear",
    description:
      "Botanical liquid sachets made in Australia. No capsules. No mixing. Just tear, drink and glow.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${montserrat.variable} antialiased`}
    >
      <body className="min-h-dvh bg-off-white font-sans text-prussian antialiased">
        {children}
      </body>
    </html>
  );
}
