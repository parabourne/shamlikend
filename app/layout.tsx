import type { Metadata } from "next";
import { Playfair_Display, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["300", "400"],
});

export const metadata: Metadata = {
  title: "Şamlı Kəndi — Qəbələ rayonu, Azərbaycan",
  description:
    "Azərbaycanın Qəbələ rayonunda yerləşən Şamlı kəndi haqqında tarixi, coğrafi və mədəni məlumatlar.",
  keywords: ["Şamlı", "Qəbələ", "Azərbaycan", "kənd", "tarix"],
  openGraph: {
    title: "Şamlı Kəndi",
    description: "Ərəş düzündəki tarixi kənd — Qəbələ rayonu, Azərbaycan",
    locale: "az_AZ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="az"
      className={`${playfair.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 dark:bg-zinc-950">
        {children}
      </body>
    </html>
  );
}