"use client";

import LogoLoop from "@/components/animations/LogoLoop";

/**
 * PartnersCarousel affiche les logos des partenaires dans un défilement
 * horizontal continu.  Les logos avancent doucement de droite à gauche,
 * en doublant la liste pour créer une boucle sans interruption.  Les
 * logos doivent être fournis via le tableau `partners` avec les champs
 * `src` et `alt`.
 */
export default function PartnersCarousel() {
  // Partner logos to display.  Only SVG/PNG files are used for consistency.
  const partners = [
    { src: "/partners/dior.svg", alt: "Dior" },
    { src: "/partners/chanel.svg", alt: "Chanel" },
    { src: "/partners/louis_vuitton.svg", alt: "Louis Vuitton" },
    { src: "/partners/givenchy.svg", alt: "Givenchy" },
    { src: "/partners/lancome.svg", alt: "Lancôme" },
    { src: "/partners/loreal.svg", alt: "L'Oréal" },
    { src: "/partners/ysl.svg", alt: "Yves Saint Laurent" },
    { src: "/partners/rituals.png", alt: "Rituals" },
    { src: "/partners/guerlain.svg", alt: "Guerlain" },
    { src: "/partners/celine.svg", alt: "Celine" },
    { src: "/partners/armani.svg", alt: "Armani" },
    // Additional luxury brands
    { src: "/partners/paco_rabanne.svg", alt: "Paco Rabanne" },
  ];
  return (
    <section className="py-16">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-playfair font-bold text-white mb-8">
          <span className="italic text-brand-400 text-4xl md:text-5xl">Ils</span>
          &nbsp;<span className="italic">nous font confiance</span>
        </h2>
        {/* Logo marquee animation */}
        {/*
         * We wrap the LogoLoop in a div with top margin to separate it
         * from the heading.  Duration shortened for a slightly faster
         * scroll, and gap increased for breathing space between logos.
         */}
        <div className="mt-8 py-6 overflow-hidden">
          <LogoLoop logos={partners} duration={20} gap={80} />
        </div>
      </div>
    </section>
  );
}