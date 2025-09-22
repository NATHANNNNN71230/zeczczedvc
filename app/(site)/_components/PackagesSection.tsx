"use client";

import CTAButton from "./CTAButton";
import TiltedCard from "@/components/ui/TiltedCard";
import ParticlesBg from "@/components/backgrounds/Particles";
import { motion } from "framer-motion";
import { CheckCircle, Briefcase, Camera, TrendingUp } from "lucide-react";

/**
 * Presents a selection of service packs for prospective clients.  Each
 * package highlights what is included and can optionally display a
 * starting price.  CTA buttons are included to encourage contact.
 */
export default function PackagesSection() {
  const packages = [
    {
      title: "Pack Business",
      subtitle: "Création de boutique & commerce",
      price: "Sur devis",
      icon: Briefcase,
      features: [
        "Création du logo et de l'identité visuelle",
        "Site vitrine ou e‑commerce optimisé IA",
        "Automatisation des tâches marketing",
        "Cartes NFC, Google Business et signalétique",
        "Community management & influenceurs",
        "Enseigne néon et devanture de magasin",
      ],
    },
    {
      title: "Pack Événementiel",
      subtitle: "Photo, vidéo et expérience",
      price: "Sur devis",
      icon: Camera,
      features: [
        "Prises de vue photo, vidéo et drone",
        "Location de photobooth et machine à fumée",
        "Montage vidéo et retouches photo",
        "Aftermovie professionnel et diffusion réseaux",
        "Studio shooting personnalisé",
        "Conception de teaser animés",
      ],
    },
    {
      title: "Pack Growth",
      subtitle: "Marketing & automation",
      price: "Sur devis",
      icon: TrendingUp,
      features: [
        "Stratégie éditoriale & contenus premium",
        "Gestion des réseaux sociaux & publicités",
        "Automatisation des campagnes e‑mail & CRM",
        "Collaboration avec influenceurs ciblés",
        "Reporting et analyse de conversion",
        "Accompagnement long terme",
      ],
    },
  ];
  return (
    <section className="relative py-16 overflow-hidden">
      {/* Subtle particles background behind the pack section */}
      <ParticlesBg />
      <div className="container relative z-10">
        <h2 className="text-center text-3xl md:text-4xl font-playfair font-bold text-white mb-4">
          <span className="italic text-brand-400 text-4xl md:text-5xl">Nos</span>
          &nbsp;<span className="italic">offres</span> sur‑mesure
        </h2>
        <p className="max-w-2xl mx-auto text-center text-zinc-300 mb-10 italic">
          Choisissez le pack adapté à vos ambitions. Chaque formule est
          personnalisable pour répondre à vos besoins spécifiques.
        </p>
        <div className="grid gap-8 md:grid-cols-3">
          {packages.map((pack) => (
            <TiltedCard key={pack.title} className="flex flex-col justify-between">
              <div>
                {/* Icon and title with animated icon */}
                <div className="flex items-center gap-3 mb-4">
                  {pack.icon && (
                    <motion.span
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400"
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    >
                      {/** @ts-ignore */}
                      <pack.icon className="h-5 w-5" />
                    </motion.span>
                  )}
                  <div>
                    <h3 className="text-lg md:text-xl font-playfair font-semibold text-white">
                      {pack.title}
                    </h3>
                    <p className="text-xs md:text-sm text-brand-300 italic">
                      {pack.subtitle}
                    </p>
                  </div>
                </div>
                <ul className="space-y-2 text-sm md:text-base text-zinc-200">
                  {pack.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <motion.span
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <CheckCircle className="mt-0.5 h-4 w-4 text-brand-400" />
                      </motion.span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6">
                <CTAButton href="/contact">Choisir ce pack</CTAButton>
              </div>
            </TiltedCard>
          ))}
        </div>
      </div>
    </section>
  );
}