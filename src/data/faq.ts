// Questions-réponses du site (pages Menu, Où nous trouver, Galerie). Source unique : le texte affiché et le
// balisage FAQPage (composant Faq.astro) en sont tirés. Toutes les infos viennent des autres fichiers du site
// (src/data/*.json) ; aucun prix n'est indiqué ici.
import contact from './contact.json';
import fermeture from './fermeture.json';
import type { QuestionReponse } from '../components/Faq.astro';

const tel = contact.telephone;
const insta = contact.reseaux.instagram;
const fb = contact.reseaux.facebook;

const qOuTrouver: QuestionReponse = {
  question: 'Où trouver le food truck Yummy Street Food ?',
  reponse:
    "Yummy Street Food se trouve sur le marché d'Arlon (Place Léopold) le jeudi et sur le marché de Virton (Avenue Bouvier) le vendredi, ainsi que lors d'événements en Gaume et dans le sud de la province de Luxembourg. L'agenda à jour est sur la page « Où nous trouver ».",
};

const qJours: QuestionReponse = {
  question: 'Quels jours et à quelle heure le food truck est-il présent ?',
  reponse:
    "Le food truck est au marché d'Arlon le jeudi de 8h à 13h et au marché de Virton le vendredi de 8h30 à 13h. Les autres passages (marchés de Noël, événements) sont ajoutés à l'agenda au fur et à mesure.",
};

const qCommander: QuestionReponse = {
  question: 'Comment commander ?',
  reponse: `Vous pouvez commander par téléphone au ${tel}, par Messenger (${fb}) ou par Instagram (${insta}). Sur place, il suffit de passer au comptoir de la remorque. Les commandes à emporter ou à livrer ne sont ouvertes que certains jours, annoncés sur le site.`,
};

const qPrives: QuestionReponse = {
  question: 'Faites-vous des événements privés ?',
  reponse:
    "Oui, la remorque se déplace pour vos mariages, séminaires, fêtes d'entreprise, anniversaires et fêtes d'associations. Trois formules sont proposées (La Complète, La Gourmande, L'Essentielle) : demandez un devis depuis la page « Événements privés ».",
};

const qFaitMaison: QuestionReponse = {
  question: 'Vos plats sont-ils faits maison ?',
  reponse:
    "Oui, tout est fait maison, avec les légumes de saison de notre potager. Les recettes sont gourmandes et végétales, pensées pour que tout le monde se régale.",
};

// Fermeture annoncée dans src/data/fermeture.json : question affichée seulement si l'annonce est active.
const qFermeture: QuestionReponse[] = fermeture.actif
  ? [
      {
        question: 'Le food truck est-il ouvert en janvier ?',
        reponse: `Non : ${fermeture.titre.charAt(0).toLowerCase()}${fermeture.titre.slice(1)}. ${fermeture.message}`,
      },
    ]
  : [];

export const faqMenu: QuestionReponse[] = [
  {
    question: 'Que propose Yummy Street Food au menu ?',
    reponse:
      "Yummy Street Food propose des classiques de la street food en version végétale : burger, pita, chili sin carne, bowl, soupes et croquettes de fromage maison. Côté boissons : kéfir, Loumonade (limonade brassée à Gouvy) cola ou pomme-cerise, et eau Valvert. La carte varie selon la saison et l'événement.",
  },
  qFaitMaison,
  qCommander,
  qOuTrouver,
  qPrives,
  ...qFermeture,
];

export const faqLocalisation: QuestionReponse[] = [
  qOuTrouver,
  qJours,
  {
    question: 'Comment connaître le prochain passage du food truck ?',
    reponse: `Le prochain passage est affiché en haut de cette page et sur l'accueil du site. Il est aussi annoncé sur Instagram (${insta}) et sur Facebook (${fb}). Un passage annulé reste visible dans l'agenda, barré.`,
  },
  qCommander,
  qPrives,
  ...qFermeture,
];

export const faqGalerie: QuestionReponse[] = [
  {
    question: 'Que montre la galerie photos de Yummy Street Food ?',
    reponse:
      "La galerie montre notre potager et ses récoltes (tomates anciennes, poivrons, haricots, salades, herbes aromatiques, potimarrons, champignons). Ce sont les légumes de saison qui inspirent nos recettes.",
  },
  {
    question: 'Les légumes de la galerie viennent-ils vraiment de votre potager ?',
    reponse:
      "Oui, ce sont des photos de notre potager, de sa serre et de nos récoltes. Nos recettes suivent les saisons et ce que donne le jardin, avec des produits bio autant que possible.",
  },
  qFaitMaison,
  qOuTrouver,
  qCommander,
  ...qFermeture,
];
