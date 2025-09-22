"use client";
import { motion } from "framer-motion";
import { Rocket, Users, Camera, Cpu } from "lucide-react";

/**
 * A vertical timeline component that tells the story of Wave Agency.
 * Each event alternates sides along a central line and animates into
 * view as the user scrolls.  Icons illustrate the nature of each
 * milestone (lancement, équipe, événementiel, technologie).
 */
export default function Timeline() {
  const events = [
    {
      date: "Mars 2021",
      title: "Naissance de l’agence",
      description:
        "Nathan fonde Wave Agency et signe le premier projet pour Musc Intime. Une aventure qui commence dans un petit studio à Vénissieux.",
      icon: Rocket,
    },
    {
      date: "Juillet 2022",
      title: "Une équipe qui s’agrandit",
      description:
        "Yassin et Ghais rejoignent l’aventure. Ensemble, ils développent l’identité visuelle de clients comme The One Store et Chez Vict’Or.",
      icon: Users,
    },
    {
      date: "Avril 2023",
      title: "Prestige et événements",
      description:
        "Wave Agency collabore avec Dior et Chanel pour des campagnes événementielles mémorables. L’équipe média mène des shootings photo et vidéo haut de gamme.",
      icon: Camera,
    },
    {
      date: "Janvier 2025",
      title: "Automatisation & IA",
      description:
        "L’agence intègre l’IA et les automatisations dans tous ses services. Elle accompagne Rituals et Louis Vuitton dans leurs stratégies marketing data‑driven.",
      icon: Cpu,
    },
  ];
  return (
    <section className="relative py-20">
      {/* Central vertical line */}
      <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px bg-white/20" aria-hidden />
      <div className="container relative z-10">
        {events.map((evt, index) => {
          const isLeft = index % 2 === 0;
          const Icon = evt.icon;
          return (
            <motion.div
              key={evt.date}
              initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.05 }}
              className={
                "relative mb-16 flex w-full items-start gap-6 " +
                (isLeft ? "flex-row" : "flex-row-reverse")
              }
            >
              {/* Connector dot */}
              <span className="absolute left-1/2 -translate-x-1/2 mt-3 h-3 w-3 rounded-full bg-brand-400 shadow-md" aria-hidden />
              {/* Icon */}
              <div className="flex-shrink-0 flex h-11 w-11 items-center justify-center rounded-full bg-brand-500/20 text-brand-300">
                {/** @ts-ignore */}
                <Icon className="h-5 w-5" />
              </div>
              {/* Card */}
              <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md">
                <p className="text-sm md:text-base text-brand-400 italic mb-1">{evt.date}</p>
                <h3 className="text-lg md:text-xl font-playfair font-semibold text-white">
                  {evt.title}
                </h3>
                <p className="mt-2 text-sm md:text-base text-zinc-300 leading-relaxed">
                  {evt.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}