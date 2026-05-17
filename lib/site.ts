import type { Metadata } from "next";

export const site = {
  name: "EMPIRE",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://empire.example.com",
  waitlistUrl: "https://tally.so/r/WOKP4L",
  tagline: "Deviens respecté dans un monde mafieux persistant.",
  description:
    "EMPIRE est un browser MMO mafia persistant : un jeu de stratégie mafia en ligne où familles, clans, diplomatie, trahisons et Respect façonnent l'histoire du serveur.",
  locale: "fr_FR",
};

export const keywords = [
  "jeu mafia navigateur",
  "browser MMO mafia",
  "MMO mafieux persistant",
  "jeu de stratégie mafia en ligne",
  "jeu de clans mafia",
  "jeu navigateur guerre de familles",
  "jeu de gestion criminelle",
  "mafia strategy browser game",
  "persistent browser game",
];

type MetadataInput = {
  title: string;
  description: string;
  path?: string;
};

export function pageMetadata({ title, description, path = "/" }: MetadataInput): Metadata {
  const canonical = new URL(path, site.url).toString();
  const pageTitle = title === site.name ? site.name : `${title} | ${site.name}`;

  return {
    metadataBase: new URL(site.url),
    title: pageTitle,
    description,
    keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title: pageTitle,
      description,
      url: canonical,
      siteName: site.name,
      locale: site.locale,
      type: "website",
      images: [
        {
          url: "/images/empire-hero.png",
          width: 1536,
          height: 1024,
          alt: "Rue mafieuse rétro et club privé, visuel officiel EMPIRE",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: ["/images/empire-hero.png"],
    },
  };
}

export function absoluteUrl(path: string) {
  return new URL(path, site.url).toString();
}
