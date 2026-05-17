import Link from "next/link";
import { site } from "@/lib/site";

const footerLinks = [
  { href: "/manifesto", label: "Manifeste" },
  { href: "/guide", label: "Guide débutant" },
  { href: "/families", label: "Familles" },
  { href: "/wiki", label: "Wiki" },
  { href: "/devlog", label: "Devlog" },
  { href: "/patch-notes", label: "Patch notes" },
  { href: "/community", label: "Communauté" },
  { href: "/play", label: "Jouer bientôt" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[#b99654]/20 bg-[#070907] py-12">
      <div className="container grid gap-8 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <p className="text-3xl font-bold tracking-[0.14em]">EMPIRE</p>
          <p className="font-sans mt-3 max-w-md text-sm leading-6 text-[#c9bea4]">{site.tagline}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href} className="font-sans text-sm text-[#d8ccb1] hover:text-[#f4ecd8]">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="container mt-10 border-t border-[#b99654]/15 pt-6">
        <p className="font-sans text-xs uppercase tracking-[0.16em] text-[#8f876f]">
          © {new Date().getFullYear()} EMPIRE. Site public indexable, prêt pour serveur, devlogs, guides et communauté.
        </p>
      </div>
    </footer>
  );
}
