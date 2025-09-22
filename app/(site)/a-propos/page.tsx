import ParticlesBg from "@/components/backgrounds/Particles";
import Timeline from "./Timeline";

export default function APropos() {
  return (
    <main className="relative overflow-hidden">
      {/* Animated particle background sets the mood for the About page */}
      <ParticlesBg />
      <div className="container relative z-10 py-20">
        <h1 className="text-center text-3xl md:text-4xl font-playfair font-bold text-white mb-4">
          <span className="italic text-brand-400 text-4xl md:text-5xl">À</span>
          &nbsp;<span className="italic">propos</span>
        </h1>
        <p className="mx-auto max-w-2xl text-center text-zinc-300 italic">
          Découvrez comment Wave Agency a grandi, projet après projet, pour devenir votre partenaire 360° en marketing digital.
        </p>
        {/* Timeline telling the story of the agency */}
        <Timeline />
        {/* Core values and mission */}
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 p-6 bg-white/[0.04] backdrop-blur-md">
            <h3 className="font-playfair font-semibold text-white text-xl mb-2">
              Notre mission
            </h3>
            <p className="text-sm md:text-base text-zinc-300 leading-relaxed">
              Créer des expériences digitales qui marquent et qui convertissent. De la
              stratégie à l’exécution, nous associons design, technologie et
              storytelling pour valoriser votre marque.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 p-6 bg-white/[0.04] backdrop-blur-md">
            <h3 className="font-playfair font-semibold text-white text-xl mb-2">
              Nos valeurs
            </h3>
            <p className="text-sm md:text-base text-zinc-300 leading-relaxed">
              Innovation, transparence et passion. Nous investissons dans les
              dernières technologies (IA, automatisations) et nous collaborons
              avec des marques prestigieuses pour offrir des services à la hauteur
              de vos ambitions.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
