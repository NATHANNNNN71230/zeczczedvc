"use client";

/**
 * Frequently Asked Questions section. Uses the native <details> / <summary>
 * elements for disclosure. Feel free to edit questions and answers.
 */
export default function FAQSection() {
  const faqs = [
    {
      question: "Quels services propose Wave Agency ?",
      answer:
        "Nous accompagnons la création et le développement de votre business : sites web modernes avec IA, identité visuelle, print et graphisme, marketing digital & social, gestion d'événements (photo/vidéo/drone) et automatisations sur mesure.",
    },
    {
      question: "Combien de temps dure un projet complet ?",
      answer:
        "Un site vitrine simple peut être livré en 1 à 2 semaines. Pour un lancement complet (branding, site, marketing, automatisations), comptez généralement 4 à 6 semaines, selon la complexité.",
    },
    {
      question: "Comment fonctionne l'accompagnement IA ?",
      answer:
        "Nous intégrons des outils d'automatisation et d'intelligence artificielle (génération de contenu, scripts marketing, chatbots) pour optimiser vos processus et vos conversions.",
    },
    {
      question: "Quel budget prévoir ?",
      answer:
        "Nos offres sont conçues pour s'adapter à chaque projet. Nous proposons des packs clés en main et pouvons établir un devis personnalisé après un brief gratuit.",
    },
  ];

  return (
    <section className="container py-20">
      <h2 className="text-center text-3xl md:text-4xl font-playfair font-bold text-white mb-8">
        <span className="italic">Foire</span> aux questions
      </h2>
      <div className="mx-auto max-w-3xl space-y-4">
        {faqs.map((item) => (
          <details
            key={item.question}
            className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-4 hover:border-white/20"
          >
            <summary className="cursor-pointer font-medium text-white">
              {item.question}
            </summary>
            <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}