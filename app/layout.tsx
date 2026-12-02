import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import {
  Cormorant_Garamond,
  Lora,
  Playfair_Display,
} from "next/font/google";
import {Providers} from "@/components/providers";
import { getLocationFromAcceptLanguage, isSiteLocale } from "@/lib/store/utils";
import "./globals.css";

const spiritualDisplay = Cormorant_Garamond({
  variable: "--font-spiritual-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const spiritualItalic = Playfair_Display({
  variable: "--font-spiritual-italic",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["italic"],
  display: "swap",
});

const spiritualClassic = Lora({
  variable: "--font-spiritual-classic",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: 'AURA ✦ Spiritual Practice & Meditation Space',
  description:
    'A space for sharing, discovering, and promoting meditation, Reiki, sound therapy, and energy practices.',
};

export const instant = false

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const cookieStore = await cookies();
  const requestHeaders = await headers();
  const storedLocale = cookieStore.get("aura-location")?.value;
  const initialLocale =
    getLocationFromAcceptLanguage(requestHeaders.get("accept-language")) ??
    (isSiteLocale(storedLocale) ? storedLocale : "en");

  return (
    <html
      lang={initialLocale === "ua" ? "uk" : initialLocale}
      className={`${spiritualDisplay.variable} ${spiritualItalic.variable} ${spiritualClassic.variable}`}
    >
      <body>
        <Providers initialLocale={initialLocale}>{children}</Providers>
      </body>
    </html>
  );
}
