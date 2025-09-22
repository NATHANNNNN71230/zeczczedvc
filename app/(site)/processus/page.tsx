"use client";
import ParticlesBg from "@/components/backgrounds/Particles";
import { motion } from "framer-motion";
import CTAButton from "../_components/CTAButton";
import {
  ClipboardList,
  FileText,
  Sparkles,
  Code,
  Rocket,
} from "lucide-react";

export default function ProcessPage() {
  // Define the steps of the process with icons and descriptions
  const steps = [
    {
      date: "Étape 1",
      title: "Brief & objectifs",
      text:
        "Nous clarifions votre besoin, vos cibles et le résultat attendu. Nous cadrons le scope, les délais et le budget pour partir sur des bases solides.",
      Icon: ClipboardList,
    },
    {
      date: "Étape 2",
      title: "Conception & copy",
      text:
        "Arborescence, wireframes et messages clés. Nous concevons votre parcours client en veillant au SEO et à la conversion.",
      Icon: FileText,
    },
    {
      date: "Étape 3",
      title: "Design & animations",
      text:
        "Nous réalisons une UI sur‑mesure avec micro‑interactions, animations fluides et accessibilité, pour un rendu premium.",
      Icon: Sparkles,
    },
    {
      date: "Étape 4",
      title: "Intégration & QA",
      text:
        "Développement Next.js, optimisation de performance, responsive, tests et mise en place d’analytics et d’événements.",
      Icon: Code,
    },
    {
      date: "Étape 5",
      title: "Mise en ligne & suivi",
      text:
        "Déploiement, indexation, A/B tests et itérations rapides. Nous mesurons et optimisons continuellement vos résultats.",
      Icon: Rocket,
    },
  ];
  return (
    <main className="relative overflow-hidden">
      {/* Animated particles as background */}
      <ParticlesBg className="pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <section className="container py-16">
        {/* Heading styled consistently with the rest of the site */}
        <h1 className="text-center text-3xl md:text-4xl font-playfair font-bold text-white">
          <span className="italic text-brand-400 text-4xl md:text-5xl">Notre</span>
          &nbsp;<span className="italic">processus</span>
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-center text-zinc-300 italic">
          Une méthode simple, mesurable et orientée résultats, pour un accompagnement
          transparent et efficace.
        </p>
        {/* Vertical timeline of steps */}
        <div className="relative mx-auto mt-14 max-w-3xl">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px bg-gradient-to-b from-brand-500/40 via-white/10 to-transparent" />
          <ul className="space-y-14">
            {steps.map((s, i) => {
              const side = i % 2 === 0 ? "left" : "right";
              const align = side === "left" ? "md:pr-12 md:text-right" : "md:pl-12";
              const Icon = s.Icon;
              return (
                <li key={s.title} className="relative">
                  {/* Dot on the centre line */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-3 h-3 w-3 rounded-full bg-brand-500 shadow-[0_0_20px_rgba(124,62,255,0.6)]" />
                  <motion.div
                    initial={{ opacity: 0, y: 24, x: side === "left" ? -24 : 24 }}
                    whileInView={{ opacity: 1, y: 0, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className={`grid md:grid-cols-2 items-start gap-6 ${align}`}
                  >
                    {side === "left" ? (
                      <>
                        <div className="order-2 md:order-1" />
                        <div className="order-1 md:order-2">
                          <StepCard step={s} />
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="order-1">
                          <StepCard step={s} />
                        </div>
                        <div className="order-2" />
                      </>
                    )}
                  </motion.div>
                </li>
              );
            })}
          </ul>
        </div>
        {/* CTA button */}
        <div className="mt-16 text-center">
          <CTAButton
            href="/contact"
            className="rounded-2xl bg-brand-500/60 px-6 py-3 text-white hover:bg-brand-500 transition"
          >
            Discuter de votre projet
          </CTAButton>
        </div>
      </section>
    </main>
  );
}

function StepCard({ step }: { step: { date: string; title: string; text: string; Icon: any } }) {
  const { date, title, text, Icon } = step;
  return (
    <div className="group relative rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-md p-5 shadow-sm">
      {/* Hover halo */}
      <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-brand-500/20 to-transparent opacity-0 group-hover:opacity-100 transition" />
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-brand-500/15 text-brand-400">
          <Icon className="h-5 w-5 group-hover:rotate-12 transition-transform" />
        </div>
        <div className="text-left">
          <div className="text-xs uppercase tracking-wider text-zinc-400">{date}</div>
          <h3 className="text-white font-semibold">{title}</h3>
        </div>
      </div>
      <p className="mt-3 text-zinc-300 leading-relaxed text-sm md:text-base">{text}</p>
    </div>
  );
}