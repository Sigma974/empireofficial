import Link from "next/link";
import { site } from "@/lib/site";

export function CtaPanel() {
  return (
    <section className="py-16">
      <div className="container panel grid gap-8 p-8 md:p-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="eyebrow">Serveur en préparation</p>
          <h2 className="mt-4 text-4xl font-bold text-[#f4ecd8]">Entre avant que les familles ne ferment la porte.</h2>
          <p className="font-sans mt-4 text-base leading-7 text-[#c9bea4]">
            Réserve ton pseudo et entre dans les premières familles d'EMPIRE.
          </p>
        </div>
        <div id="waitlist" className="grid content-center gap-4">
          <p className="font-sans text-sm leading-6 text-[#d8ccb1]">
            Les inscriptions passent par le formulaire officiel Tally pour préparer l'alpha, les réservations de pseudo et les premières invitations.
          </p>
          <Link
            href={site.waitlistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans inline-flex justify-center bg-[#b99654] px-5 py-3 font-bold text-[#080907] transition hover:bg-[#f4ecd8]"
          >
            Rejoindre la waitlist
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ManifestoLink() {
  return (
    <Link
      href="/manifesto"
      className="font-sans border border-[#f4ecd8]/35 px-5 py-3 font-bold text-[#f4ecd8] transition hover:border-[#b99654] hover:text-[#b99654]"
    >
      Lire le manifeste
    </Link>
  );
}
