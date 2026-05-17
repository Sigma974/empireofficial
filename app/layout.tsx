import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { JsonLd } from "@/components/json-ld";
import { absoluteUrl, pageMetadata, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: site.name,
  description: site.description,
  path: "/",
});

const videoGameJsonLd = {
  "@context": "https://schema.org",
  "@type": ["VideoGame", "SoftwareApplication"],
  name: site.name,
  applicationCategory: "GameApplication",
  gamePlatform: ["Web Browser", "Desktop Web", "Mobile Web"],
  genre: ["Browser MMO", "Strategy", "Mafia", "Persistent world"],
  operatingSystem: "Any modern web browser",
  url: absoluteUrl("/"),
  description: site.description,
  inLanguage: "fr-FR",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/PreOrder",
    price: "0",
    priceCurrency: "EUR",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <JsonLd data={videoGameJsonLd} />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
