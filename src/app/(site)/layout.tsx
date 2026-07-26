import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileCTABar } from "@/components/layout/MobileCTABar";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { getSettings } from "@/lib/content";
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

export const metadata: Metadata = {
  title: "Zaman Tyre Trader — Tyre Shop in Wah Cantt & B-17 Islamabad",
  description:
    "90+ tyre brands in stock. Fitting, 3D wheel alignment & balancing while you wait. Two branches: Wah Cantt & B-17 Islamabad. Open daily 9am–9pm.",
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
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="bg-base font-body flex min-h-full flex-col pb-14 text-white md:pb-0">
        <SmoothScroll>
          <Header phone={settings.phone} telHref={telHref} waHref={waHref} />
          <div className="flex-1">{children}</div>
          <Footer />
          <WhatsAppFloat waHref={waHref} />
          <MobileCTABar telHref={telHref} waHref={waHref} />
        </SmoothScroll>
      </body>
    </html>
  );
}
