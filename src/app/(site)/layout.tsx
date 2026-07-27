import type { Metadata } from "next";
import { Inter, Noto_Nastaliq_Urdu, Space_Grotesk } from "next/font/google";

import { Analytics } from "@vercel/analytics/react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileCTABar } from "@/components/layout/MobileCTABar";
import { PromoBanner } from "@/components/layout/PromoBanner";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { TrackClicks } from "@/components/TrackClicks";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { getSettings } from "@/lib/content";
import { LanguageProvider } from "@/lib/i18n";
import { waLink } from "@/lib/whatsapp";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const notoNastaliq = Noto_Nastaliq_Urdu({
  variable: "--font-urdu",
  subsets: ["arabic"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Zaman Tyre Trader — Tyre Shop in Wah Cantt | 2 Branches",
    template: "%s",
  },
  description:
    "90+ tyre brands in stock. Fitting, 3D wheel alignment & balancing while you wait. Two branches in Wah Cantt, serving Taxila & Islamabad. Open daily 9am–9pm.",
  openGraph: {
    type: "website",
    siteName: "Zaman Tyre Trader",
    locale: "en_PK",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSettings();
  const telHref = `tel:+${settings.whatsappNumber}`;
  const waHref = waLink(settings.whatsappPrefill);

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${notoNastaliq.variable} h-full antialiased`}
    >
      <body className="bg-base font-body flex min-h-full flex-col pb-14 text-white md:pb-0">
        <LanguageProvider>
          <SmoothScroll>
            <Header phone={settings.phone} telHref={telHref} waHref={waHref} />
            {settings.promo?.enabled && settings.promo.textEn && (
              <PromoBanner textEn={settings.promo.textEn} textUr={settings.promo.textUr ?? ''} />
            )}
            <div className="flex-1">{children}</div>
            <Footer />
            <WhatsAppFloat waHref={waHref} />
            <MobileCTABar telHref={telHref} waHref={waHref} />
          </SmoothScroll>
          <TrackClicks />
          <Analytics />
        </LanguageProvider>
      </body>
    </html>
  );
}
