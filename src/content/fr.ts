// ============================================================
// TEXTE DU SITE EN FRANÇAIS
//
// Même structure et mêmes clés que `en.ts` (parité vérifiée par
// `src/test/i18n.test.ts`). Les faits officiels — S/ 90, S/ 6,
// départ 5 h 30 – 5 h 45, retour ~13 h 00, annulation <24 h et
// paiement intégral à l'avance — doivent rester identiques.
// ============================================================

import { images } from "./images";
import type { TourContent } from "./en";

export const fr: TourContent = {
  brand: {
    name: "SALINAS 4x4 EXPERIENCE",
    by: "par Lonko Hostal",
    tourName: "Salinas — Petit-déjeuner avec lamas et alpagas",
    logoAlt: "Logo de Lonko Hostal",
  },
  meta: {
    title: "Salinas 4x4 Experience — Excursion 4x4 au salar de Salinas depuis Arequipa",
    description:
      "Excursion matinale en 4x4 depuis Arequipa jusqu'à la lagune de Salinas : petit-déjeuner avec lamas et alpagas, flamants andins et mirador de Caccahuasi. S/ 90 par personne.",
  },
  nav: {
    journey: "L'itinéraire",
    landscape: "Le paysage",
    price: "Prix",
    faq: "FAQ",
    book: "Réserver",
    mainLabel: "Principal",
    mobileLabel: "Mobile",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    skipToContent: "Aller au contenu",
    languageLabel: "Langue",
  },
  hero: {
    slides: [
      {
        label: "AREQUIPA · PÉROU",
        headline: "Une matinée hors du commun",
        subheadline:
          "Un voyage en 4x4 vers le salar, la faune andine et un petit-déjeuner entouré de lamas et d'alpagas.",
        alt: "La lagune salée de Salinas encadrée par les volcans andins au lever du soleil",
        image: images.heroSalar,
      },
      {
        label: "AREQUIPA · PÉROU",
        headline: "Se réveiller au-dessus de l'ordinaire",
        subheadline:
          "Lever de soleil sur la lagune de Salinas, flamants sur l'eau et petit-déjeuner local en compagnie de lamas et d'alpagas.",
        alt: "Un 4x4 sur une route andine ouverte avec des volcans enneigés à l'horizon",
        image: images.heroRoadVolcanoes,
      },
    ],
    price: "S/ 90 par personne",
    priceNote: "Petit-déjeuner et entrée de la lagune en supplément",
    ctaPrimary: "Réservez votre expérience",
    ctaSecondary: "Découvrir l'itinéraire",
    scrollHint: "Faites défiler pour explorer",
    pauseSlideshow: "Mettre le diaporama en pause",
    playSlideshow: "Lire le diaporama",
    showSlide: "Afficher la diapositive {current} sur {total} : {title}",
  },
  intro: {
    label: "L'EXPÉRIENCE",
    title: "Avant que la ville ne s'éveille, les Andes vous attendent déjà.",
    paragraphs: [
      "Bien avant le lever du soleil, nous quittons Arequipa et montons dans les hautes Andes de la réserve Salinas y Aguada Blanca. La route s'ouvre sur l'un des paysages les plus extraordinaires du sud du Pérou : une immense lagune salée blanche encadrée de volcans.",
      "Bien plus qu'un transfert : c'est une matinée conçue pour les sens. Un petit-déjeuner local entouré de lamas et d'alpagas, le silence du salar, des flamants qui se nourrissent dans l'eau peu profonde et un belvédère face au Pichu Pichu, au Misti et à l'Ubinas.",
      "Nous sommes de retour à Arequipa vers 13 h 00, avant que le vent des hauts plateaux ne se lève.",
    ],
    stats: [
      { value: "4 300 m+", label: "Altitude à la lagune" },
      { value: "2 h 30", label: "Trajet panoramique, par trajet" },
      { value: "S/ 90", label: "Par personne" },
    ],
    image: images.truckSaltFlat,
    imageCaption: "Notre 4x4 sur le salar blanc de Salinas",
  },
  highlights: {
    label: "LES TEMPS FORTS",
    title: "Quatre moments inoubliables",
    items: [
      {
        title: "Petit-déjeuner avec lamas et alpagas",
        text: "Un petit-déjeuner local dans un cadre naturel andin, avec la possibilité de nourrir ces animaux et de partager un moment paisible avec eux. Le repas est payé sur place.",
        image: images.llamaBreakfast,
      },
      {
        title: "Exploration de la lagune de Salinas",
        text: "Marchez sur les rives de la lagune salée et photographiez l'immense étendue blanche du salar, l'un des paysages les plus saisissants des Andes.",
        image: images.lagoonMirrorPortrait,
      },
      {
        title: "Observation des flamants",
        text: "Jusqu'à trois espèces — flamants de James, andins et du Chili — fréquentent la lagune. Leur présence n'est jamais garantie : c'est la nature, pas un spectacle.",
        image: images.flamingosLagoon,
      },
      {
        title: "Belvédère de Caccahuasi",
        text: "Une halte panoramique au-dessus du salar et du paysage volcanique andin, avec vue sur le Pichu Pichu, le Misti et l'Ubinas à l'horizon.",
        image: images.llamaHerdSalar,
      },
    ],
  },
  journey: {
    label: "L'ITINÉRAIRE",
    title: "Une matinée, de l'obscurité de la ville à la lumière blanche",
    intro:
      "Horaires indicatifs. Le point de prise en charge et l'heure exacte de chaque arrêt restent à confirmer : nous confirmons tout au moment de la réservation.",
    tbc: "À confirmer",
    image: images.feedingLlamas,
    imageCaption: "Nourrissage des lamas à l'arrêt petit-déjeuner",
    steps: [
      {
        time: "5 h 30 – 5 h 45 (environ)",
        title: "Départ d'Arequipa",
        text: "Prise en charge matinale en 4x4 touristique et montée panoramique vers les hautes Andes.",
      },
      {
        time: "À confirmer",
        title: "Petit-déjeuner avec lamas et alpagas",
        text: "Un arrêt petit-déjeuner dans un cadre naturel, entouré d'animaux. En supplément.",
      },
      {
        time: "À confirmer",
        title: "Exploration de la lagune de Salinas",
        text: "Marchez sur les rives de la lagune salée et admirez le paysage blanc à plus de 4 300 m.",
      },
      {
        time: "À confirmer",
        title: "Observation des flamants",
        text: "Cherchez les flamants de James, andins et du Chili se nourrissant dans l'eau peu profonde.",
      },
      {
        time: "À confirmer",
        title: "Belvédère de Caccahuasi",
        text: "Vues panoramiques sur le salar et les volcans Pichu Pichu, Misti et Ubinas.",
      },
      {
        time: "~13 h 00 (environ)",
        title: "Retour à Arequipa",
        text: "De retour en ville avant que le vent des hauts plateaux ne forcisse. Le trajet dure environ 2 h 30 par trajet.",
      },
    ],
  },
  landscape: {
    label: "LE PAYSAGE",
    title: "Un monde blanc au-dessus des nuages",
    paragraphs: [
      "La lagune de Salinas s'étend en altitude sur l'altiplano andin ; sa croûte de sel blanche s'étire vers l'horizon et change au fil des saisons : eau miroir pendant les mois humides, sel craquelé pendant les mois secs.",
      "Depuis le belvédère de Caccahuasi, tout le salar s'ouvre sous vos pieds, avec la silhouette volcanique du Pichu Pichu, du Misti et de l'Ubinas qui veillent sur la réserve.",
    ],
    facts: [
      "Plus de 4 300 mètres d'altitude",
      "Volcans à l'horizon : Pichu Pichu, Misti et Ubinas",
      "Flamants andins et oiseaux des hauts plateaux",
      "Des salars qui changent à chaque saison",
    ],
    image: images.saltMirrorGroup,
    imageCaption: "Le miroir de sel de Salinas avec les Andes en reflet",
  },
  pricing: {
    label: "PRIX ET INCLUS",
    title: "Un prix clair, sans surprise",
    price: "S/ 90",
    priceUnit: "par personne",
    usdNote:
      "Les prix sont en soles péruviens. L'équivalent en dollars et les tarifs pour les enfants, les groupes ou une visite privée sont à confirmer : demandez-nous lors de la réservation.",
    includedTitle: "Ce qui est inclus",
    included: ["Transport touristique (4x4)", "Guide professionnel"],
    notIncludedTitle: "Ce qui n'est pas inclus",
    notIncluded: [
      { text: "Petit-déjeuner", note: "en supplément — prix à confirmer" },
      { text: "Entrée de la lagune", note: "S/ 6 par personne" },
      { text: "Entrée des sources thermales", note: "prix à confirmer" },
    ],
    paymentsTitle: "Moyens de paiement",
    payments:
      "Tous les moyens de paiement sont acceptés. Nous confirmons le moyen exact avec vous lors de la réservation.",
    cta: "Réserver",
  },
  booking: {
    label: "RÉSERVATION",
    title: "Réservez directement via WhatsApp",
    whatsappMessage:
      "Bonjour ! Je souhaite réserver l'excursion SALINAS 4x4 EXPERIENCE (Salinas — Petit-déjeuner avec lamas et alpagas).",
    steps: [
      {
        title: "1 · Écrivez-nous",
        text: "Envoyez-nous un message WhatsApp pour vérifier la disponibilité à votre date.",
      },
      {
        title: "2 · Payez en totalité",
        text: "Le paiement intégral à l'avance est requis pour confirmer votre réservation.",
      },
      {
        title: "3 · Recevez la confirmation",
        text: "Votre réservation est confirmée dès réception du paiement.",
      },
    ],
    policyTitle: "Politique d'annulation",
    policy: "Les réservations annulées moins de 24 heures à l'avance ne sont pas remboursables.",
    policyNote: "Les annulations de dernière minute et les absences ne sont pas remboursables.",
    infoTitle: "Bon à savoir",
    info: [
      "Jours d'ouverture et taille minimale/maximale du groupe : à confirmer.",
      "Point de prise en charge à Arequipa : à confirmer.",
      "Le petit-déjeuner et les entrées sont payés sur place pendant l'excursion.",
    ],
    cta: "Réserver sur WhatsApp",
    ctaPending: "Réservation WhatsApp bientôt disponible",
    pendingNote:
      "Notre ligne de réservation WhatsApp est en cours de mise en place et sera bientôt disponible ici.",
  },
  tips: {
    label: "CONSEILS ESSENTIELS",
    title: "Préparez-vous pour les hautes Andes",
    items: [
      {
        title: "Altitude",
        points: [
          "Arequipa se situe à environ 2 300 m ; la lagune dépasse 4 300 m.",
          "Prenez un ou deux jours à Arequipa pour vous acclimater avant l'excursion.",
          "Hydratez-vous, allez doucement et consultez un professionnel de santé sur la prévention du mal d'altitude si nécessaire.",
          "La feuille de coca ou des médicaments peuvent aider, mais rien ne garantit d'éviter le mal d'altitude.",
        ],
      },
      {
        title: "Quelle tenue",
        points: [
          "Superposez plusieurs couches chaudes.",
          "Les matins peuvent être en dessous de zéro sur l'altiplano.",
          "Portez des chaussures fermées et confortables.",
          "Une veste coupe-vent aide dès que le soleil se lève et que le vent forcit.",
        ],
      },
      {
        title: "Protection solaire",
        points: [
          "Crème solaire à indice élevé : le soleil andin est intense en altitude.",
          "Baume à lèvres avec protection solaire.",
          "Lunettes de soleil polarisées.",
          "Un chapeau ou une casquette pour le salar ouvert.",
        ],
      },
    ],
    disclaimer:
      "Ces conseils sont généraux et ne remplacent pas l'avis d'un professionnel de santé.",
  },
  faq: {
    label: "FAQ",
    title: "Questions fréquentes",
    items: [
      {
        q: "Combien coûte l'excursion à Salinas ?",
        a: "S/ 90 par personne, plus l'entrée de la lagune à S/ 6 par personne. Le petit-déjeuner est payé sur place. L'équivalent en dollars et les tarifs pour enfants, groupes ou visite privée sont à confirmer.",
      },
      {
        q: "Qu'est-ce qui est inclus dans le prix ?",
        a: "Transport touristique en 4x4 et guide professionnel. Tout le reste — petit-déjeuner, entrée de la lagune (S/ 6) et entrée des sources thermales — est payé séparément.",
      },
      {
        q: "Le petit-déjeuner est-il inclus ?",
        a: "Non. L'expérience comprend l'arrêt petit-déjeuner entouré de lamas et d'alpagas, mais le repas est payé séparément. Le prix du petit-déjeuner est à confirmer.",
      },
      {
        q: "À quelle heure commence l'excursion ?",
        a: "Le départ d'Arequipa se fait entre 5 h 30 et 5 h 45 (environ). Nous rentrons en ville vers 13 h 00.",
      },
      {
        q: "Que dois-je porter ?",
        a: "Plusieurs couches chaudes — les matins peuvent être en dessous de zéro sur l'altiplano —, des chaussures confortables, de la crème solaire, du baume à lèvres et des lunettes polarisées.",
      },
      {
        q: "Puis-je voir des flamants ?",
        a: "Jusqu'à trois espèces fréquentent la lagune : flamants de James, andins et du Chili. Les voir n'est jamais garanti : ce sont des oiseaux sauvages.",
      },
      {
        q: "L'excursion convient-elle aux personnes sensibles à l'altitude ?",
        a: "La lagune se situe au-dessus de 4 300 m, l'altitude est donc un facteur réel. Nous recommandons de s'acclimater d'abord à Arequipa et de consulter un professionnel de santé avant l'excursion si vous êtes sensible à l'altitude.",
      },
      {
        q: "Les sources thermales sont-elles incluses ?",
        a: "Non. L'entrée des sources thermales est payée séparément et son prix est à confirmer.",
      },
      {
        q: "Comment confirmer ma réservation ?",
        a: "Les réservations se font via WhatsApp et sont confirmées par le paiement intégral à l'avance. Dès réception du paiement, votre place est confirmée.",
      },
      {
        q: "Quelle est la politique d'annulation ?",
        a: "Les réservations annulées moins de 24 heures à l'avance ne sont pas remboursables. Les annulations de dernière minute et les absences ne sont pas remboursables.",
      },
    ],
  },
  finalCta: {
    title: "Votre prochaine aventure andine commence avant le lever du soleil.",
    text: "Salinas — Petit-déjeuner avec lamas et alpagas · S/ 90 par personne",
    cta: "Réservez votre expérience",
    image: images.travelersTruck,
    imageCaption: "Voyageurs célébrant sur le 4x4 au milieu du salar",
  },
  footer: {
    tagline:
      "Une excursion matinale en 4x4 depuis Arequipa jusqu'à la lagune de Salinas, avec lamas, alpagas et flamants.",
    navTitle: "Explorer",
    contactTitle: "Contact",
    contactWhatsapp: "WhatsApp",
    contactPending: "WhatsApp, e-mail et téléphone — bientôt disponibles.",
    legalTitle: "Politique de réservation",
    legal:
      "Paiement intégral à l'avance. Confirmé après paiement. Les annulations de moins de 24 heures ne sont pas remboursables.",
    rights: "Tous droits réservés.",
    creditLine:
      "Toutes les photographies de cette page sont des images originales de nos excursions.",
  },
};
