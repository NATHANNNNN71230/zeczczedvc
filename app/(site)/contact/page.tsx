import type { Metadata } from "next";
import ContactForm from "./ContactForm";
import ParticlesBg from "@/components/backgrounds/Particles";
import TiltedCard from "@/components/ui/TiltedCard";
import Image from "next/image";
export const metadata: Metadata = {
  title: "Contact • Wave Agency",
  description: "Parlez-nous de votre projet : réponse en 24h. Devis gratuit, sites modernes et performants en React/Next.js.",
};
export default function ContactPage() {
  return (
    <main className="relative overflow-hidden">
      {/* Particles background animates behind the content for a dynamic feel */}
      <ParticlesBg />
      <div className="container relative z-10 py-24">
        {/* Page heading styled like other sections: large italic first word and coloured accent */}
        <h1 className="text-center text-3xl md:text-4xl font-playfair font-bold text-white">
          <span className="italic text-brand-400 text-4xl md:text-5xl">Contactez‑nous</span>
        </h1>
        <p className="mt-3 mx-auto max-w-2xl text-center text-zinc-300 italic">
          Parlez‑nous de votre projet et recevez une réponse en moins de 24 heures.
        </p>
        {/* Contact form card with gradient‑blinds background */}
        <div className="mx-auto mt-12 max-w-xl relative">
          {/* Background gradient blinds behind the card */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden -z-10">
            <Image src="/backgrounds/gradient-blinds.png" alt="" fill className="object-cover" />
          </div>
          {/* Wrap the form inside a TiltedCard to give it a premium glass look and interactive tilt */}
          <TiltedCard className="p-8 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md">
            <ContactForm />
          </TiltedCard>
        </div>
        <section className="mt-12 text-center text-sm text-zinc-400">
          <p>
            Ou contactez‑nous directement&nbsp;:
            {' '}<a className="underline" href="mailto:waveagency.booking@gmail.com">waveagency.booking@gmail.com</a> •{' '}
            <a className="underline" href="https://wa.me/33744266719">WhatsApp</a>
          </p>
        </section>
      </div>
    </main>
  );
}
