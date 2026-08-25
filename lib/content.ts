/**
 * Tous les textes et données du site, au même endroit.
 * Pour modifier un tarif, un témoignage ou un lien : c'est ici.
 *
 * ── Les photos ──────────────────────────────────────────────────────────
 * Chaque image a trois champs :
 *   src     : chemin du fichier dans `public/`, ou `null` si la photo manque
 *             encore (le site affiche alors un encart d'attente discret).
 *   alt     : description pour les lecteurs d'écran et Google.
 *   caption : étiquette affichée dans l'encart tant que la photo manque.
 *
 * Pour ajouter une photo : déposer le fichier dans `public/images/`, puis
 * remplacer `src: null` par `src: "/images/nom-du-fichier.jpg"`.
 * Voir `public/images/A_LIRE.md` pour la liste complète.
 * ────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Inès Basrour",
  /* Calculée à l'affichage : une année écrite en dur devient fausse au
     1ᵉʳ janvier suivant, sans que personne ne le remarque. */
  get year() {
    return new Date().getFullYear();
  },
  /* ⚠️ À REMPLACER par les vrais profils, ou à retirer : ces adresses mènent
     aujourd'hui aux pages d'accueil des plateformes, pas à Inès. */
  social: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
  legal: [
    { label: "Politique de confidentialité", href: "/politique-de-confidentialite" },
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "CGV", href: "/cgv" },
  ],
} as const;

/* Pas d'entrée « Tarifs » : les prix sont sur les cartes de « Mes services ».
   Deux liens vers la même section, c'est un doublon qui fait douter le
   visiteur (« ai-je déjà cliqué ? ») plus qu'il ne l'aide. */
/* L'ordre suit celui des sections dans `app/page.tsx`. Un menu qui annonce
   « Mes services » avant « Expertise » alors que la page fait l'inverse
   donne l'impression d'avoir raté un bloc en défilant.

   « Besoin d'aide » vient en dernier, après les ancres : ce n'est pas une
   section de l'accueil mais une page à part (`/faq`). Le libellé est
   volontairement plus accueillant que « FAQ » — on s'adresse à quelqu'un qui
   hésite, pas à un moteur de recherche.

   Les ancres commencent par `/` : depuis `/faq`, un simple `#services`
   chercherait la section dans la page FAQ et ne ferait rien. `/#services`
   ramène à l'accueil puis descend, et fonctionne aussi depuis l'accueil. */
export const nav = [
  { label: "Mon approche", href: "/#mon-approche" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Mes services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
  { label: "Besoin d'aide", href: "/faq" },
] as const;

/** Libellés des boutons d'action : tous ouvrent la modale de rendez-vous. */
export const cta = {
  book: { label: "Prendre rendez-vous" },
  bookHero: { label: "Réserver ma téléconsultation" },
  profile: { label: "Renseigner mon profil" },
} as const;

export const hero = {
  eyebrow: "Diététicienne — Nutritionniste · Téléconsultation",
  /* Le segment `em` est affiché en italique, comme sur la maquette. */
  title: {
    before: "Retrouver une alimentation qui vous ",
    em: "fait du bien",
    after: ", durablement.",
  },
  text: "Accompagnement nutritionnel personnalisé pour une santé durable et un bien-être optimal, accessible à distance.",
  note: "Réponse sous 24 h · Bilan complet 1 h — 35 €",
  badge: { value: "100 %", label: "à distance, partout en France" },
  image: {
    src: "/images/hero-aliments.png",
    alt: "Aliments frais et variés : légumes, poisson, fruits secs et céréales",
    caption: "plateau d'aliments frais",
  },
} as const;

export const highlights = [
  {
    title: "Évaluation personnalisée",
    text: "Une analyse approfondie de votre profil nutritionnel et de vos objectifs.",
  },
  {
    title: "Conseils sur mesure",
    text: "Des solutions adaptées à votre rythme de vie et à vos contraintes.",
  },
  {
    title: "Accompagnement durable",
    text: "Un suivi régulier pour maintenir vos habitudes et vos résultats.",
  },
] as const;

export const approach = {
  eyebrow: "Mon approche",
  title: "Être à votre écoute, sans jugement.",
  paragraphs: [
    "Un accompagnement diététique efficace ne repose pas sur les interdits, mais sur la mise en place d'habitudes durables, adaptées à votre quotidien, vos goûts et vos objectifs.",
    "Parce qu'il n'existe pas une alimentation idéale, mais une alimentation adaptée à chacun, je vous propose un accompagnement bienveillant et sans culpabilité, pour avancer vers des changements réalistes.",
    "La nutrition joue également un rôle essentiel dans la prévention de certaines pathologies et le maintien d'une bonne santé.",
  ],
  tags: [
    "Diététicienne-nutritionniste",
    "Expertise nutritionnelle et diététique",
    "Téléconsultation",
  ],
  image: {
    src: "/images/portrait-ines.jpg",
    alt: "Inès Basrour, diététicienne-nutritionniste",
    caption: "portrait d'Inès",
  },
} as const;

export const expertise = {
  title: "Expertise Nutrition",
  subtitle: "Des solutions personnalisées pour chaque étape de votre parcours.",
  items: [
    {
      title: "Perte de poids",
      text: "Un accompagnement sur mesure, durable, pour vous sentir bien et en bonne santé.",
      tone: "cream",
      image: {
        src: "/images/expertise-perte-de-poids.png",
        alt: "Tacos garnis de légumes frais",
        caption: "tacos",
      },
    },
    {
      title: "Gain musculaire",
      text: "Optimisez votre performance physique grâce à une nutrition adaptée à la croissance musculaire.",
      tone: "green",
      image: {
        src: "/images/expertise-gain-musculaire.png",
        alt: "Assiette d'œufs au plat et jus d'orange",
        caption: "œufs au plat",
      },
    },
    {
      title: "Maladie cœliaque",
      text: "Un suivi nutritionnel pour une alimentation sans gluten et un bien-être durable.",
      tone: "yellow",
      image: {
        src: "/images/expertise-maladie-coeliaque.png",
        alt: "Bagels aux graines",
        caption: "bagels",
      },
    },
    {
      title: "Nutrition sportive",
      text: "Optimisez vos performances avec des repas adaptés à vos objectifs sportifs.",
      tone: "pink",
      image: {
        src: "/images/expertise-nutrition-sportive.png",
        alt: "Sportive suspendue à des anneaux de gymnastique",
        caption: "anneaux de gym",
      },
    },
  ],
} as const;

export const services = {
  title: "Mes services",
  items: [
    {
      title: "Consultation Initiale",
      text: "Bilan complet : habitudes, antécédents, objectifs. On pose les bases ensemble.",
      meta: "1 h · visio",
      price: "35 €",
      action: { label: "Réserver" },
      image: {
        src: "/images/service-consultation-initiale.png",
        alt: "Main prenant des notes sur un bloc",
        caption: "prise de notes",
      },
    },
    {
      title: "Support Illimité",
      text: "Forfait de séances et messagerie : je reste disponible entre les rendez-vous.",
      meta: "Forfait complet",
      price: "125 €",
      action: { label: "Voir l'ensemble des séances" },
      image: {
        src: "/images/service-support-illimite.png",
        alt: "Personne consultant une application sur smartphone",
        caption: "smartphone",
      },
    },
    {
      title: "Consultation de Suivi",
      text: "Points d'étape réguliers : on ajuste le plan selon vos résultats et vos envies.",
      meta: "45 min · visio",
      price: "40 €",
      action: { label: "Réserver" },
      image: {
        src: "/images/service-consultation-suivi.png",
        alt: "Calendrier mensuel posé sur un plan de travail",
        caption: "calendrier",
      },
    },
  ],
} as const;

/**
 * ⚠️ AVERTISSEMENT — À TRAITER AVANT LA MISE EN LIGNE.
 *
 * Ces deux témoignages proviennent de la maquette : ce sont des exemples,
 * pas de vrais avis. Publier des témoignages inventés attribués à des
 * personnes nommées constitue une pratique commerciale trompeuse
 * (article L.121-2 du code de la consommation), particulièrement sensible
 * pour une professionnelle de santé.
 *
 * Deux options : les remplacer par de vrais avis recueillis avec l'accord
 * écrit des patients, ou retirer la section (`<Testimonials />` dans
 * `app/page.tsx`).
 */
export const testimonials = [
  {
    quote: "« J'ai enfin arrêté de compter les calories. Inès m'a appris à écouter ma faim. »",
    author: "Marion, 34 ans",
  },
  {
    quote: "« Tout se fait en visio, et le suivi est plus régulier qu'en cabinet. »",
    author: "Thomas, 41 ans",
  },
] as const;

/**
 * Questions fréquentes — page `/faq`, accessible par « Besoin d'aide ».
 *
 * Elle a quitté l'accueil : six questions dépliées allongeaient la page sans
 * servir la majorité des visiteurs, qui viennent pour prendre rendez-vous.
 * Ceux qui hésitent la trouvent dans le menu.
 *
 * Double intérêt : rassurer les visiteurs hésitants, et alimenter le
 * référencement — Google affiche ces questions directement dans ses
 * résultats via les données structurées (`components/StructuredData.tsx`).
 *
 * ⚠️ Les réponses engagent Inès : à relire avec elle avant la mise en ligne,
 * en particulier celles qui touchent au remboursement et à l'annulation.
 */
export const faq = {
  /* Titre affiché en haut de la page (son `<h1>`). */
  title: "Besoin d'aide ?",
  subtitle: "Tout ce qu'on me demande avant une première séance.",
  /* Titre de l'onglet et du résultat Google. Volontairement différent du
     `<h1>` : « questions fréquentes » est ce que les gens tapent dans un
     moteur de recherche, « besoin d'aide » ne l'est pas. */
  metaTitle: "Questions fréquentes",
  metaDescription:
    "Déroulé d'une téléconsultation, remboursement par la mutuelle, ordonnance, nombre de séances, annulation : les réponses aux questions posées avant une première consultation de diététique.",
  items: [
    {
      question: "Comment se déroule une téléconsultation ?",
      answer:
        "Vous recevez un lien de visioconférence par e-mail avant la séance. Aucun logiciel à installer : un navigateur et une connexion suffisent. La consultation se déroule exactement comme au cabinet, depuis chez vous.",
    },
    {
      question: "Les consultations sont-elles remboursées ?",
      answer:
        "Les consultations de diététique ne sont pas prises en charge par l'Assurance Maladie, mais de nombreuses mutuelles proposent un forfait annuel. Une facture vous est remise après chaque séance pour en demander le remboursement.",
    },
    {
      question: "Faut-il une ordonnance de mon médecin ?",
      answer:
        "Non, vous pouvez prendre rendez-vous directement. Si vous suivez un traitement ou présentez une pathologie particulière, un échange avec votre médecin traitant reste utile pour coordonner le suivi.",
    },
    {
      question: "Combien de séances faut-il prévoir ?",
      answer:
        "Cela dépend de vos objectifs. Un bilan initial suivi de trois à quatre consultations de suivi permet généralement d'installer des habitudes durables. Rien n'est imposé : nous ajustons le rythme ensemble.",
    },
    {
      question: "Allez-vous me donner un régime à suivre ?",
      answer:
        "Non. Mon travail ne repose pas sur les interdits ni sur des menus imposés, mais sur des changements réalistes, adaptés à votre quotidien, vos goûts et vos contraintes.",
    },
    {
      question: "Comment annuler ou déplacer un rendez-vous ?",
      answer:
        "Prévenez-moi au moins 24 h à l'avance par e-mail ou par téléphone, et nous trouverons un autre créneau sans frais.",
    },
  ],
} as const;

/**
 * Textes de la modale de demande de rendez-vous.
 *
 * ⚠️ RGPD — Inès est professionnelle de santé. Un champ « motif de
 * consultation » ferait entrer des données de santé (article 9 du RGPD)
 * dans le formulaire, avec des obligations lourdes derrière : hébergeur
 * certifié HDS, registre de traitement. Le formulaire sert donc uniquement
 * à organiser un rendez-vous, jamais à décrire une situation médicale.
 */
export const booking = {
  /* Deux entrées possibles vers le même formulaire, avec une accroche adaptée. */
  intro: {
    book: {
      title: "Demander un rendez-vous",
      text: "Laissez-moi vos coordonnées et vos disponibilités : je vous recontacte sous 24 h pour fixer la séance.",
    },
    profile: {
      title: "Renseigner mon profil",
      text: "Quelques informations pour préparer notre première séance. Je reviens vers vous sous 24 h.",
    },
  },
  fields: {
    name: { label: "Nom et prénom", placeholder: "Marie Dupont" },
    email: { label: "Adresse e-mail", placeholder: "marie.dupont@exemple.fr" },
    phone: { label: "Téléphone", placeholder: "06 12 34 56 78", optional: true },
    availability: {
      label: "Créneau souhaité",
      optional: true,
      hint: "Choisissez un jour, puis une heure. Le rendez-vous n'est confirmé qu'après ma réponse.",
      previousMonth: "Mois précédent",
      nextMonth: "Mois suivant",
      /* Consigne affichée tant qu'aucun jour n'est choisi. */
      pickDay: "Sélectionnez d'abord un jour dans le calendrier.",
      closed: "Aucune consultation ce jour-là. Choisissez un autre jour.",
      slotsFor: "Horaires disponibles",
      selected: "Créneau retenu",
      /* Rappel sous le calendrier, pour ne pas laisser croire à une
         réservation ferme : Inès valide chaque demande à la main. */
      note: "Ce créneau est une préférence : je vous confirme le rendez-vous par e-mail.",
    },
    message: {
      label: "Message",
      placeholder: "Une question sur le déroulé, le remboursement…",
      optional: true,
      /* Mention volontaire : voir la note RGPD ci-dessus. */
      hint: "Merci de ne pas détailler ici votre situation médicale : nous en parlerons ensemble lors de la consultation.",
    },
    consent: {
      label:
        "J'accepte que mes coordonnées soient utilisées pour être recontacté·e au sujet de ma demande.",
      hint: "Vos informations servent uniquement à organiser ce rendez-vous et ne sont transmises à personne.",
      linkLabel: "En savoir plus",
      linkHref: "/politique-de-confidentialite",
    },
  },
  submit: { idle: "Envoyer ma demande", pending: "Envoi en cours…" },
  success: {
    title: "Demande envoyée",
    text: "Merci ! Je reviens vers vous sous 24 h pour convenir d'un créneau.",
    close: "Fermer",
  },
  /* Affiché si l'envoi échoue, pour ne jamais laisser un patient sans recours.
     ⚠️ À REMPLACER par la vraie adresse d'Inès : c'est le seul recours proposé. */
  fallback: "Si le problème persiste, écrivez-moi directement à contact@ines-basrour.fr.",
  optionalMark: "facultatif",
  closeLabel: "Fermer la fenêtre",
} as const;

export const contact = {
  title: "Prête à démarrer votre suivi ?",
  text: "Réservez votre première téléconsultation ou posez-moi vos questions — je vous réponds rapidement.",
  /* Photo de fond décorative : `alt` volontairement vide, l'image n'apporte
     aucune information. Sans elle, le bloc s'affiche en vert uni. */
  image: { src: "/images/cta-fond.png", alt: "" },
} as const;
