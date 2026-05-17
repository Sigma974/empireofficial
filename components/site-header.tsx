import Link from "next/link";
import { site } from "@/lib/site";

const navItems = [
  { href: "/manifesto", label: "Manifeste" },
  { href: "/guide", label: "Guide" },
  { href: "/families", label: "Familles" },
  { href: "/wiki", label: "Wiki" },
  { href: "/devlog", label: "Devlog" },
  { href: "/patch-notes", label: "Patch notes" },
  { href: "/community", label: "Communauté" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-[#b99654]/20 bg-[#080907]/88 backdrop-blur">
      <div className="container flex min-h-20 items-center justify-between gap-6 py-4">
        <Link href="/" className="group flex items-center gap-3" aria-label="Retour à l'accueil EMPIRE">
          <span className="grid h-11 w-11 place-items-center border border-[#b99654]/55 bg-[#10291d] text-xl font-bold text-[#f4ecd8] shadow-lg shadow-black/30">
            E
          </span>
          <span>
            <span className="block text-2xl font-bold tracking-[0.14em] text-[#f4ecd8]">EMPIRE</span>
            <span className="font-sans text-xs uppercase tracking-[0.16em] text-[#b99654]">Browser MMO mafia</span>
          </span>
        </Link>
        <nav className="font-sans hidden items-center gap-5 text-sm text-[#d8ccb1] lg:flex" aria-label="Navigation principale">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-[#f4ecd8]">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href={site.waitlistUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans hidden border border-[#b99654]/60 bg-[#b99654] px-4 py-2 text-sm font-bold text-[#080907] transition hover:bg-[#f4ecd8] sm:inline-flex"
        >
          Rejoindre la waitlist
        </Link>
      </div>
    </header>
  );
}
