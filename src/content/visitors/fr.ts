import type { VisitorPage } from "@/lib/visitors";

export const french: VisitorPage = {
  path: "/fr",
  lang: "fr",
  ogLocale: "fr_FR",
  name: "Français",
  crumb: "Français",
  title: "Vidéo par drone au Sri Lanka pour voyageurs",
  description:
    "Nous filmons votre voyage au Sri Lanka vu du ciel et nous chargeons des autorisations de vol. Écrivez sur WhatsApp, réponse sous 24 heures.",
  h1: "Votre voyage au Sri Lanka vu du ciel",
  intro: [
    "Vous voulez des images aériennes de votre voyage, sans apporter de drone ni demander d'autorisation ? Nous volons pour vous. Vous profitez du lieu, nous le filmons d'en haut.",
    "Nous sommes basés à Colombo et filmons dans toute l'île, des côtes aux montagnes. Nous travaillons en anglais.",
  ],
  message: "Bonjour ! Je voyage au Sri Lanka et j'aimerais une vidéo par drone. Mes dates et lieux : ",
  bookButton: "Demander sur WhatsApp",
  sections: [
    {
      heading: "Pour qui ?",
      list: [
        "Les couples en lune de miel ou pour un anniversaire",
        "Les familles et les groupes qui veulent une vidéo de leur voyage",
        "Les voyageurs qui publient des images aériennes sur YouTube ou Instagram",
        "Les surfeurs, randonneurs et amateurs de road trip qui veulent être filmés en mouvement",
      ],
    },
    {
      heading: "Ce que nous filmons",
      body: [
        "Le plus souvent des points de vue, des plages, des plantations de thé, des lacs et des cascades. Nous vous filmons en marchant, en roulant, en nageant ou en surfant. Nous filmons aussi votre hôtel ou votre villa si le propriétaire est d'accord.",
        "Le drone peut vous suivre, par exemple le long d'une plage ou sur une route calme. Au Sri Lanka, le pilote doit toujours garder le drone en vue, nous prévoyons donc à l'avance où il se place.",
      ],
    },
    {
      heading: "Ce que vous recevez",
      list: [
        "Une vidéo montée de votre voyage",
        "Des clips courts pour les réseaux sociaux",
        "Des photos au drone, si vous le souhaitez",
        "De la vidéo en 4K, ou en 6K avec notre DJI Mavic 4 Pro",
      ],
    },
    {
      heading: "Les lieux qui demandent une autorisation spéciale",
      body: [
        "Sigiriya et les autres sites archéologiques, les parcs nationaux et les réserves de faune demandent une autorisation spéciale en plus de l'autorisation habituelle. Elle n'est pas toujours accordée. Les zones interdites de la carte officielle des drones exigent une habilitation de sécurité demandée au moins 14 jours avant le vol.",
        "Envoyez-nous votre itinéraire tôt. Nous vérifions chaque lieu et vous disons ce qui est possible avant que vous réserviez.",
      ],
    },
    {
      heading: "Vous voulez apporter votre drone ?",
      list: [
        "Le drone doit être enregistré auprès de l'aviation civile (CAASL), même sous 250 g s'il a une caméra. Il vous faut aussi un Flyer ID, obtenu après une formation en ligne et un test théorique.",
        "Chaque vol demande une autorisation sur le portail de la CAASL.",
        "Les drones de 250 g ou plus ont besoin d'une assurance responsabilité civile. La CAASL demande au moins 100 000 LKR jusqu'à 0,9 kg et 400 000 LKR de 0,9 à 4 kg.",
        "Les batteries de rechange voyagent en bagage cabine.",
      ],
      link: { href: "/blog/bringing-a-drone-to-sri-lanka", label: "Toutes les étapes en anglais" },
    },
    {
      heading: "Lumière, météo et prix",
      body: [
        "Les drones ne volent que de jour, et jamais sous la pluie, par rafales, par orage ou avec une mauvaise visibilité. La lumière est la plus douce au lever du soleil et dans la dernière heure avant le coucher.",
        "De mai à septembre, la mousson du sud-ouest apporte la pluie sur les côtes sud et ouest et dans les montagnes, la côte est est alors plus sèche. De décembre à février, la mousson du nord-est apporte la pluie au nord et à l'est.",
        "Il n'y a pas de prix unique, car chaque tournage est différent. Il dépend de la durée, du lieu et du trajet, du drone, des autorisations et du montage.",
      ],
    },
  ],
  faqTitle: "Questions fréquentes",
  faqs: [
    {
      q: "Puis-je réserver avant mon arrivée ?",
      a: "Oui, depuis chez vous, sur WhatsApp ou par e-mail. Contactez-nous tôt : les autorisations sont traitées les jours ouvrés et certains lieux demandent plus de temps.",
    },
    {
      q: "Ai-je besoin d'une autorisation si c'est vous qui filmez ?",
      a: "Non. Quand nous volons avec nos drones, nous sommes l'exploitant et nous nous chargeons de l'autorisation. Certains lieux demandent aussi une lettre du propriétaire ou d'une administration.",
    },
    {
      q: "Pouvez-vous filmer à Sigiriya ?",
      a: "Sigiriya est un site protégé. Il faut l'accord du service archéologique en plus de l'autorisation de la CAASL, et il n'est pas toujours donné. Demandez-nous avant de prévoir votre journée.",
    },
    {
      q: "En quelle langue répondez-vous ?",
      a: "En anglais. Un anglais simple suffit, et une application de traduction convient très bien.",
    },
  ],
  photosTitle: "Images prises avec nos drones",
  ctaTitle: "Parlez-nous de votre tournage",
  ctaText: "Envoyez-nous vos dates et vos lieux. Réponse sous 24 heures.",
  emailLabel: "E-mail :",
  photos: ["hiriketiya-bay", "hills-around-ella", "kalpitiya-sand-islands", "lakegala-peak-meemure"],
  updated: "2026-12-24",
};
