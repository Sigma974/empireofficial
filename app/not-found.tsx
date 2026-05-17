import Link from "next/link";

export default function NotFound() {
  return (
    <main className="py-24">
      <div className="container panel max-w-2xl p-8">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-5xl font-bold text-[#f4ecd8]">Cette ruelle n'existe pas.</h1>
        <p className="font-sans mt-5 text-base leading-7 text-[#d8ccb1]">
          La page demandée n'a pas encore été ouverte au public. Retourne vers l'accueil ou consulte le wiki d'EMPIRE.
        </p>
        <div className="mt-7 flex gap-4">
          <Link className="font-sans bg-[#b99654] px-5 py-3 font-bold text-[#080907]" href="/">
            Accueil
          </Link>
          <Link className="font-sans border border-[#b99654]/45 px-5 py-3 font-bold text-[#f4ecd8]" href="/wiki">
            Wiki
          </Link>
        </div>
      </div>
    </main>
  );
}
