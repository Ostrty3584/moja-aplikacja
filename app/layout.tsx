import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NOVA DETAIL | Studio detailingowe",
  description: "Profesjonalny detailing samochodowy, korekta lakieru, detailing wnętrza i zabezpieczenia ceramiczne.",
  openGraph: {
    title: "NOVA DETAIL | Studio detailingowe",
    description: "Korekta lakieru, detailing wnętrza i trwałe zabezpieczenia.",
    type: "website",
    locale: "pl_PL",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
