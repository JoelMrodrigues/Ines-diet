/**
 * Tous les textes et données du site, au même endroit.
 * Pour modifier un tarif, un témoignage ou un lien : c'est ici.
 */

export const site = {
  name: "Inès Chaumet",
  domain: "ines-diet.fr",
  address: "12 rue Vendôme, Lyon 6ᵉ",
  phone: "04 xx xx xx xx",
} as const;

export const nav = [
  { label: "À propos", href: "#a-propos" },
  { label: "Consultations", href: "#consultations" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "Avis", href: "#avis" },
  { label: "Contact", href: "#contact" },
] as const;

/** Liens des boutons d'action. En phase 2, ils pointeront vers les vraies pages. */
export const cta = {
  book: { label: "Prendre rendez-vous", href: "#contact" },
  profile: { label: "Renseigner mon profil", href: "#contact" },
} as const;

export const hero = {
  eyebrow: "Diététicienne — Nutritionniste · Diplômée d'État",
  title: "Retrouver une relation simple et durable avec l'alimentation.",
  text: "Un accompagnement personnalisé, sans régime ni interdit. Au cabinet à Lyon 6ᵉ ou en visioconsultation, partout en France.",
  note: "Réponse sous 24 h · Consultation remboursée par certaines mutuelles",
  badge: { value: "+400", label: "patients accompagnés" },
  imageCaption: "portrait d'Inès — cabinet, lumière naturelle",
} as const;

export const highlights = [
  { title: "Bilan complet 1 h", subtitle: "Première consultation" },
  { title: "Cabinet ou visio", subtitle: "Lyon 6ᵉ · France entière" },
  { title: "Sans régime", subtitle: "Approche bienveillante" },
  { title: "Suivi entre séances", subtitle: "Messagerie dédiée" },
] as const;

export const about = {
  eyebrow: "À propos",
  title: "Bonjour, je suis Inès.",
  paragraphs: [
    "Diététicienne-nutritionniste diplômée d'État, j'accompagne depuis six ans des adultes et des adolescents qui souhaitent manger mieux sans se priver. Mon travail commence toujours par vous écouter : vos habitudes, votre rythme, vos contraintes.",
    "Ensemble, nous construisons un plan réaliste, ajusté séance après séance. Pas de menus imposés, pas de culpabilité.",
  ],
  credentials: [
    "BTS Diététique — DE",
    "DU Nutrition du sport",
    "Membre AFDN",
    "ADELI 69 xx xxxx",
  ],
  imageCaption: "photo — consultation",
} as const;

export const services = {
  title: "Mes accompagnements",
  subtitle: "Chaque parcours démarre par un bilan d'une heure.",
  items: [
    { title: "Perte de poids", text: "Rééquilibrage progressif, sans effet yo-yo." },
    { title: "Troubles digestifs", text: "SII, ballonnements, protocole FODMAP." },
    { title: "Grossesse & post-partum", text: "Besoins spécifiques, allaitement." },
    { title: "Nutrition du sport", text: "Performance, récupération, compétition." },
  ],
} as const;

export const pricing = {
  title: "Tarifs",
  items: [
    {
      name: "Bilan initial · 1 h",
      price: "60 €",
      text: "Anamnèse complète, objectifs, premier plan alimentaire.",
      featured: false,
    },
    {
      name: "Suivi · 30 min",
      price: "40 €",
      text: "Ajustements, points d'étape, réponses à vos questions.",
      featured: true,
    },
    {
      name: "Forfait 3 mois",
      price: "180 €",
      text: "Bilan + 4 suivis + messagerie illimitée.",
      featured: false,
    },
  ],
} as const;

export const testimonials = [
  {
    quote: "« J'ai enfin arrêté de compter les calories. Inès m'a appris à écouter ma faim. »",
    author: "Marion, 34 ans",
  },
  {
    quote: "« Trois mois pour régler des soucis digestifs que je traînais depuis dix ans. »",
    author: "Thomas, 41 ans",
  },
] as const;

export const contact = {
  title: "On en parle ?",
  text: "Créez votre profil en 3 minutes : je prépare votre bilan avant même la première séance.",
} as const;
