export type Service = {
  slug: string;
  title: string;
  summary: string;
  features: string[];
  cta?: string;
};
export const services: Service[] = [
  {
    slug: "creation-de-sites",
    title: "Création de sites",
    summary: "Vitrines & e‑commerce sur‑mesure. Design unique, performance, SEO technique.",
    // Les fonctionnalités décrivent ce que comprend la création de sites chez Wave Agency.
    // Elles couvrent l'UX/UI sur-mesure, l'optimisation des boutiques en ligne,
    // la performance et le référencement, ainsi que l'hébergement et la maintenance.
    features: [
      "Sites vitrines & e‑commerce optimisés", // vitrines et boutiques en ligne
      "Design UX/UI sur‑mesure, responsive & accessible", // UI/UX
      "Performance, SEO technique & analytics", // performance et référencement
      "Hébergement CDN, maintenance & évolutions" // hébergement et maintenance
    ]
  },
  {
    slug: "identite-et-print",
    title: "Identité & Print",
    summary: "Logo, charte, cartes NFC, vitrophanie, signalétique, enseignes néon.",
    // L'identité & Print inclut la création de logos, la déclinaison de supports physiques,
    // la mise en avant de votre marque en vitrine et la conception d'enseignes lumineuses.
    features: [
      "Identité visuelle & charte graphique", // logo et charte
      "Supports print & grand format", // flyers, affiches, etc.
      "Vitrophanie & signalétique sur mesure", // vitrines et signalétique
      "Enseignes néon intérieur/extérieur", // enseignes lumineuses
      "Plaques & cartes de visite NFC" // cartes et plaques connectées
    ]
  },
  {
    slug: "marketing-et-social",
    title: "Marketing & Social",
    summary: "Community management, collab. influenceurs, planning éditorial, contenus.",
    // Le marketing et les réseaux sociaux englobent la gestion et l'animation de vos
    // communautés, la création de contenus et les collaborations avec des influenceurs.
    features: [
      "Gestion réseaux sociaux & community management", // gestion quotidienne
      "Stratégie éditoriale & calendrier de publications", // planning
      "Création de contenus (photo, vidéo, motion design)", // contenu créatif
      "Collaboration avec influenceurs & reporting", // partenariats
      "Publications, modération & analyses" // suivi et analyse
    ]
  },
  {
    slug: "evenementiel-et-media",
    title: "Événementiel & Média",
    summary: "Photo/vidéo/drone, prises de vue, location photobooth.",
    // L'événementiel & média englobe la couverture de vos événements et la création de
    // contenus média uniques, ainsi que la location d'équipements comme les photobooths.
    features: [
      "Prise de vue événementielle (photo, vidéo, drone)", // captation
      "Location de photobooth & bornes interactives", // location
      "Aftermovie & montage professionnel", // production vidéo
      "Diffusion & couverture sur réseaux" // diffusion
    ]
  }
];
