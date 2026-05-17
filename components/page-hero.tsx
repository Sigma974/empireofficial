type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="border-b border-[#b99654]/15 py-16 lg:py-24">
      <div className="container max-w-4xl">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 text-5xl font-bold leading-[0.98] text-[#f4ecd8] md:text-7xl">{title}</h1>
        <p className="font-sans mt-6 text-lg leading-8 text-[#d8ccb1] md:text-xl">{description}</p>
      </div>
    </section>
  );
}
