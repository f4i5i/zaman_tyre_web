import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="bg-base font-body min-h-full flex flex-col text-white">
        {children}
      </body>
    </html>
  );
}
