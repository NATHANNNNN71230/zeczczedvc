export type CaseItem = {
  slug: string;
  title: string;
  tag: string;
  cover: string;
  problem: string;
  solution: string[];
  kpis: { label: string; value: string }[];
};
export const cases: CaseItem[] = [
  {
    slug: "noon-refonte",
    title: "Studio Noon — refonte vitrine",
    tag: "Site vitrine • Next.js",
    cover: "/cases/noon.jpg",
    problem: "Positionnement premium pas assez visible, lenteur et taux de rebond élevé.",
    solution: [
      "Refonte UX/UI avec identité forte et micro‑interactions",
      "Next.js + optimisation images, LCP < 1.6s",
      "Copy orientée bénéfices + CTA visibles"
    ],
    kpis: [
      { label: "Lighthouse", value: "95+" },
      { label: "Bounce rate", value: "-22%" },
      { label: "Time to interactive", value: "1.2s" }
    ]
  },
  {
    slug: "eshop-minimal",
    title: "E‑shop minimal",
    tag: "E‑commerce • UX clean",
    cover: "/cases/eshop.jpg",
    problem: "Parcours d’achat dispersé et abandon panier.",
    solution: [
      "Simplification du checkout",
      "Cartes produit focus conversion",
      "Guidelines visuelles cohérentes"
    ],
    kpis: [
      { label: "Conversion", value: "+18%" },
      { label: "AOV", value: "+9%" },
      { label: "CLS", value: "0.01" }
    ]
  }
  ,
  {
    slug: "super-hatch",
    title: "Super Hatch — domiciliation pour freelances",
    tag: "Site vitrine • Domiciliation",
    cover: "/cases/super-hatch.png",
    problem: "Manque de crédibilité et d’explication de l’offre de domiciliation.",
    solution: [
      "Conception d’une identité web moderne et professionnelle",
      "Explication claire des avantages de la domiciliation pour freelances",
      "CTA visibles pour s’abonner et demander des informations"
    ],
    kpis: [
      { label: "Visiteurs mensuels", value: "10K+" },
      { label: "Abonnements", value: "+20%" },
      { label: "Temps moyen sur page", value: "3m+" }
    ]
  },
  {
    slug: "sofy",
    title: "Sofy — plateforme lifestyle",
    tag: "E‑commerce • Lifestyle",
    cover: "/cases/sofy.png",
    problem: "Manque de cohérence visuelle et navigation peu intuitive.",
    solution: [
      "Refonte UX/UI avec couleurs douces et navigation fluide",
      "Optimisation des pages produit et du tunnel d’achat",
      "Intégration de contenus éditoriaux et inspirationnels"
    ],
    kpis: [
      { label: "Taux de conversion", value: "+15%" },
      { label: "Pages par session", value: "+30%" },
      { label: "Panier moyen", value: "+12%" }
    ]
  },
  {
    slug: "chatflow-ai",
    title: "ChatFlow AI — plateforme de marketing conversationnel",
    tag: "IA • Marketing conversationnel",
    cover: "/cases/chatflow-ai.png",
    problem: "Difficulté à comprendre les bénéfices de l’IA et à générer des leads.",
    solution: [
      "Création d’une page immersive mettant en avant le fonctionnement de l’IA",
      "Explication pédagogique avec pictos et schémas",
      "Intégration d’un simulateur de conversation et d’un formulaire de démo"
    ],
    kpis: [
      { label: "Taux de leads qualifiés", value: "+25%" },
      { label: "Démonstrations réservées", value: "+40%" },
      { label: "Temps moyen sur la landing", value: "4m+" }
    ]
  }
];
