"use client";

import SpotlightCard from "@/components/ui/SpotlightCard";
import ParticlesBg from "@/components/backgrounds/Particles";
import { Layers, Brain, Sparkles } from "lucide-react";

/**
 * WhyChooseUs showcases the core reasons clients should choose Wave Agency.
 * It leverages the SpotlightCard component to create interactive cards
 * that respond to cursor movement with a subtle glow. Each card
 * emphasizes a key differentiator: performance & SEO, design &
 * expérience, et support & maintenance.
 */
export default function WhyChooseUs() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Particle background behind the why choose us section */}
      <ParticlesBg />
      <div className="container relative z-10">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-white">
            <span className="italic text-brand-400 text-4xl md:text-5xl">Pourquoi</span>
            &nbsp;
            <span className="italic">nous choisir</span>
            <span> ?</span>
          </h2>
          <p className="mt-3 max-w-3xl mx-auto text-zinc-300 italic">
            Expertise globale, innovation permanente et créativité sans limites :
            voici ce qui nous distingue et fait la différence pour votre marque.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <SpotlightCard
            icon={Layers}
            title="Expertise 360°"
            description="Sites, branding, marketing, social, print, IA & événements : un accompagnement global pour votre business."
          />
          <SpotlightCard
            icon={Brain}
            title="Innovation & IA"
            description="Automatisations intelligentes, génération de contenu et chatbots pour booster votre croissance."
          />
          <SpotlightCard
            icon={Sparkles}
            title="Créativité & Événementiel"
            description="Identité visuelle, graphisme, photographie, vidéo et événementiel pour marquer les esprits."
          />
        </div>
      </div>
    </section>
  );
}