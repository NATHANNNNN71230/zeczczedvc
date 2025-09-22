import Hero from "./(site)/_components/Hero";
import { ServiceCard } from "./(site)/_components/ServiceCard";
import { services } from "@/lib/data/services";
import WhyChooseUs from "./(site)/_components/WhyChooseUs";
import CTAButton from "./(site)/_components/CTAButton";
import TestimonialsCarousel from "./(site)/_components/TestimonialsCarousel";
import PartnersCarousel from "./(site)/_components/PartnersCarousel";
import PackagesSection from "./(site)/_components/PackagesSection";
import FAQSection from "./(site)/_components/FAQSection";
// Removed TeamSection import as the team section is no longer displayed on the home page.
// import TeamSection from "./(site)/_components/TeamSection";
// Note: ParticlesBg is intentionally not used on the home page since the
// user prefers a cleaner look without particle effects.

export default function HomePage() {
  return (
    <main>
      <Hero />
      <section className="container py-16">
        {/* Heading updated to emphasise that we offer a full suite of services. Using Playfair for a luxurious serif look and italics on "Nos" for a typographic flourish. */}
        <h2 className="text-center text-3xl md:text-4xl font-playfair font-bold text-white">
          <span className="italic text-brand-400 text-4xl md:text-5xl">Nos</span>
          &nbsp;<span className="italic">services</span>
        </h2>
        <p className="mt-2 max-w-2xl mx-auto text-center text-zinc-300 italic">
          Des offres claires, centrées sur l’impact : design soigné, code propre,
          résultats mesurables et optimisation IA.
        </p>
        {/* Display all services in a responsive grid.  Icons illustrate each service. */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {services.map((s, index) => (
            <ServiceCard
              key={s.slug}
              title={s.title}
              description={s.summary}
              href={`/services/${s.slug}`}
              iconIndex={index}
            />
          ))}
        </div>
        {/* Remove MagicBento to avoid duplicate service categories */}
        <div className="mt-10 text-center">
          <CTAButton
            href="/services"
            className="border border-white/20 bg-transparent text-white/80 hover:bg-white/10 hover:text-white"
          >
            Voir tous nos services
          </CTAButton>
        </div>
      </section>
      {/* Why choose us section */}
      <WhyChooseUs />

      {/* Testimonials carousel section */}
      <section className="py-16 bg-black/80">
        <TestimonialsCarousel />
      </section>

      {/* Partners carousel section */}
      <section className="py-12 bg-black">
        <PartnersCarousel />
      </section>

      {/* Packages section */}
      <section className="container py-16">
        <PackagesSection />
      </section>

      {/* FAQ section */}
      <section className="container py-16">
        <FAQSection />
      </section>

      {/* Team section removed as per user request */}

      {/* Replace the old Réalisations preview with a call‑to‑action encouraging visitors to get in touch */}
      <section className="container py-20 text-center">
        <h2 className="text-2xl md:text-4xl font-playfair font-bold text-white">
          <span className="italic">Prêt</span> à passer à l'action&nbsp;?
        </h2>
        <p className="mt-3 max-w-xl mx-auto text-zinc-300 italic">
          Parlez‑nous de votre projet et recevez une proposition sur mesure en moins de&nbsp;24 heures.
        </p>
        <div className="mt-8">
          <CTAButton href="/contact">Discuter de votre projet</CTAButton>
        </div>
      </section>
    </main>
  );
}
