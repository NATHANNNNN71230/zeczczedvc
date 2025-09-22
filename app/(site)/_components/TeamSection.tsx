"use client";

import TeamCard from "./TeamCard";
import ParticlesBg from "@/components/backgrounds/Particles";

/**
 * Section presenting the team with profile cards. Names and roles
 * can be adjusted in the array below. Images should be placed in
 * the public/team directory and referenced by their filenames.
 */
export default function TeamSection() {
  // Our team members are presented with unique Pixar‑style portraits to reflect
  // the diversity and creativity of the agency.  Images are stored in
  // public/team.  We avoid repeating the same placeholder and instead use
  // bespoke illustrations generated for each role.
  const team = [
    {
      name: "Nathan",
      role: "CEO & Dev Web / IA",
    },
    {
      name: "Yassin",
      role: "Expert Marketing & Graphisme",
    },
    {
      name: "Ghais",
      role: "Responsable production visuelle / DA",
    },
    {
      name: "Tyno",
      role: "Photographe & Vidéaste",
    },
    {
      name: "Gérard",
      role: "Directeur artistique & graphiste",
    },
  ];

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Animated particle background behind the team cards */}
      <ParticlesBg />
      <div className="container relative z-10">
        <h2 className="text-center text-3xl md:text-4xl font-playfair font-bold text-white mb-8">
          <span className="italic text-brand-400 text-4xl md:text-5xl">Notre</span>
          &nbsp;<span className="italic">équipe</span>
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-sm md:text-base text-zinc-300 italic">
          Des talents passionnés pour couvrir l’ensemble de vos besoins : création digitale, marketing, design, production et accompagnement technique.
        </p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {team.map((member) => (
            <TeamCard key={member.name} name={member.name} role={member.role} />
          ))}
        </div>
      </div>
    </section>
  );
}