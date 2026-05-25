import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { siteCopy } from "@/lib/i18n/translations";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: siteCopy.meta.title.en,
  description: siteCopy.meta.description.en,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn-uicons.flaticon.com/2.6.0/uicons-regular-rounded/css/uicons-regular-rounded.css"
        />
      </head>
      <body
        className={`${playfair.variable} ${dmSans.variable} font-sans`}
      >
        <LanguageProvider>{children}</LanguageProvider>
        <div className="h-24 md:h-0" aria-hidden />
      </body>
    </html>
  );
}
