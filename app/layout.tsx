import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ServiceWorkerRegistration from "../components/ServiceWorkerRegistration";
import CookieConsent from "../components/CookieConsent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://novadetail.example.com";

export const metadata: Metadata = {
  title: "NOVA DETAIL | Studio detailingowe",
  description: "Profesjonalny detailing samochodowy, korekta lakieru, detailing wnętrza i zabezpieczenia ceramiczne.",
  metadataBase: new URL(siteUrl),
  keywords: ["detailing", "korekta lakieru", "detailing wnętrza", "powłoka ceramiczna", "Warszawa"],
  openGraph: {
    title: "NOVA DETAIL | Studio detailingowe",
    description: "Korekta lakieru, detailing wnętrza i trwałe zabezpieczenia.",
    type: "website",
    locale: "pl_PL",
    url: siteUrl,
    siteName: "NOVA DETAIL",
    images: [
      {
        url: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&h=630&q=88",
        width: 1200,
        height: 630,
        alt: "NOVA DETAIL — profesjonalny detailing samochodowy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NOVA DETAIL | Studio detailingowe",
    description: "Profesjonalna korekta lakieru i detailing wnętrza.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: "NOVA DETAIL",
    description: "Profesjonalny detailing samochodowy, korekta lakieru i zabezpieczenia ceramiczne.",
    url: siteUrl,
    telephone: "+48 000 000 000",
    address: {
      "@type": "PostalAddress",
      streetAddress: "ul. Przykładowa 12",
      addressLocality: "Warszawa",
      addressCountry: "PL",
    },
    openingHours: ["Mo-Fr 08:00-18:00", "Sa 09:00-14:00"],
    priceRange: "PLN 1200-3500",
  };

  return (
    <html
      lang="pl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <ServiceWorkerRegistration />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
