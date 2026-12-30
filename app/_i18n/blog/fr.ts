import type { BlogSlug } from "../../_lib/blog";
import type { ArticleText } from "./types";

/*
 * Articles français du blog. Mêmes règles que le reste du site : rien que l'application ne fasse vraiment, ni chiffre d'utilisateurs, ni
 * témoignage, ni agrément. Les montants cités sont des exemples de calcul. Toute modification se fait aussi dans `en.ts`.
 */
export const articlesFr: Record<BlogSlug, ArticleText> = {
  "yua-app-presentation": {
    title: "Yua app : l'application qui rend l'argent du groupe visible de tous",
    metaTitle: "Yua app : l'application des tontines et associations",
    description:
      "Yua app, c'est quoi ? Découvrez l'application mobile pour gérer une tontine, une mutuelle ou une association, et suivre chaque cotisation en direct.",
    category: "Découvrir Yua",
    tags: ["Yua app", "Application mobile", "Tontine", "Association"],
    keywords: ["Yua", "Yua app", "application Yua", "application tontine", "application association", "gestion de cotisations", "Côte d'Ivoire"],
    imageAlt: "L'application Yua sur un téléphone, entourée de deux membres d'un groupe qui suivent leurs cotisations",
    hook:
      "« Il reste combien dans la caisse ? » Si cette question met votre groupe mal à l'aise, il est temps de changer de méthode. Avec Yua, la réponse est dans la poche de chaque membre, à toute heure.",
    takeaways: [
      "Yua est une application mobile, sur iPhone et Android, pour gérer l'argent d'un groupe.",
      "Elle convient aux tontines, aux mutuelles et aux associations.",
      "Chaque membre voit le solde, les cotisations et les retraits en direct.",
      "Créer son compte et son groupe est gratuit, sans abonnement.",
    ],
    sections: [
      {
        id: "yua-app-c-est-quoi",
        title: "Yua app, c'est quoi ?",
        blocks: [
          "**Yua** est une application mobile conçue en Côte d'Ivoire pour les groupes qui mettent de l'argent en commun : tontines, mutuelles et associations. Son idée tient en une phrase : l'argent du groupe doit être visible de tout le groupe.",
          "Concrètement, l'application Yua ressemble à une messagerie. Vous ouvrez votre groupe et, à la place des messages, vous voyez les cotisations et les retraits : qui, combien, quand et pourquoi. Le solde est affiché en haut, le même pour tout le monde.",
          "Vous cherchez « Yua app » ou « application Yua » dans votre boutique ? Le plus sûr est de passer par la [page de téléchargement officielle](/telecharger), qui mène directement à l'App Store et à Google Play.",
        ],
      },
      {
        id: "pour-qui",
        title: "À qui s'adresse l'application Yua ?",
        blocks: [
          {
            list: [
              "**Aux tontines** : entre collègues, amis, commerçants ou en famille. L'ordre des tours est connu et la cagnotte va à la bonne personne.",
              "**Aux mutuelles** : cotisations régulières ou exceptionnelles, aides versées aux membres, le tout suivi au même endroit.",
              "**Aux associations** : le bureau gère, les membres suivent les comptes sans attendre la prochaine réunion.",
            ],
          },
          "Vous pouvez appartenir à plusieurs groupes avec un seul compte : la tontine du bureau, la mutuelle du village et l'association des anciens élèves, côte à côte.",
        ],
      },
      {
        id: "fonctionnalites",
        title: "Ce que vous pouvez faire avec Yua",
        blocks: [
          {
            list: [
              "**Cotiser par Mobile Money**, avec Wave dès aujourd'hui. Orange Money, MTN MoMo et Moov Money arrivent bientôt.",
              "**Suivre le solde du groupe** et retrouver n'importe quelle opération dans l'historique.",
              "**Organiser les tours d'une tontine** : ordre choisi, proposé par Yua ou tiré au sort.",
              "**Donner un rôle à chacun** dans une association : président, secrétaire, trésorier, commissaire aux comptes, membre.",
              "**Être prévenu** à chaque cotisation, à chaque retrait et quand vient votre tour.",
              "**Consulter vos groupes sans réseau**, avec leurs dernières opérations.",
            ],
          },
          "Pour voir l'application en action, les [tutoriels vidéo](/tutoriels) montrent chaque étape en quelques minutes.",
        ],
      },
      {
        id: "bien-demarrer",
        title: "Comment démarrer sur Yua en trois étapes",
        blocks: [
          {
            steps: [
              "**Créez votre compte.** Saisissez votre numéro de téléphone et le code reçu par SMS, puis choisissez un code PIN. Pas de mot de passe à retenir.",
              "**Créez ou rejoignez un groupe.** Choisissez tontine ou organisation, donnez-lui un nom, puis invitez vos membres depuis vos contacts, par numéro ou avec un lien.",
              "**Cotisez et suivez.** Payez par Mobile Money : une fois le paiement confirmé, la cotisation apparaît dans le groupe et le solde bouge en direct.",
            ],
          },
        ],
      },
      {
        id: "prix",
        title: "Combien coûte Yua ?",
        blocks: [
          "Créer votre compte et votre groupe est gratuit, et il n'y a pas d'abonnement. Une petite contribution s'ajoute seulement quand vous cotisez : 1 % pour les frais du service de paiement et 0,5 % pour les frais de l'opération. Elle est affichée avant de payer, et le groupe reçoit toujours le montant complet.",
          "Exemple : pour une cotisation de 10 000 FCFA, vous payez 10 150 FCFA et le groupe reçoit bien 10 000 FCFA. Les retraits, eux, se font sans frais en plus. Faites le calcul pour votre montant dans [la page Tarifs](/#tarifs).",
          { tip: "Yua n'est pas une banque : l'application ne prête pas d'argent et ne verse pas d'intérêts. Elle aide votre groupe à cotiser, à suivre et à retirer en toute clarté." },
        ],
      },
    ],
    faq: [
      { question: "L'application Yua est-elle gratuite ?", answer: "Oui, télécharger Yua, créer un compte et créer un groupe est gratuit. Seule une petite contribution, affichée avant de payer, s'ajoute à chaque cotisation." },
      { question: "Sur quels téléphones fonctionne Yua app ?", answer: "Yua est disponible sur iPhone, dans l'App Store, et sur Android, dans Google Play." },
      { question: "Faut-il que tous les membres aient Yua ?", answer: "Oui, chaque membre rejoint le groupe avec son propre compte. C'est ce qui permet à chacun de voir le solde et l'historique depuis son téléphone." },
    ],
    cta: {
      title: "Votre groupe mérite des comptes clairs.",
      text: "Installez Yua, créez votre groupe gratuitement et montrez-le à vos membres dès ce soir. Une cotisation suffit pour comprendre.",
    },
  },

  "comment-fonctionne-une-tontine": {
    title: "Comment fonctionne une tontine ? Définition, exemple et calcul",
    metaTitle: "Comment fonctionne une tontine ? Définition et exemple",
    description:
      "Tontine : définition simple, fonctionnement des tours, exemple chiffré en FCFA et conseils pour bien démarrer une tontine entre amis, collègues ou en famille.",
    category: "Tontine",
    tags: ["Tontine", "Définition", "Exemple chiffré", "Épargne"],
    keywords: ["tontine", "tontine définition", "fonctionnement d'une tontine", "comment faire une tontine", "tontine Côte d'Ivoire", "épargne collective", "Yua app"],
    imageAlt: "Quatre participants réunis autour d'un cercle qui représente les tours d'une tontine",
    hook:
      "Seul, mettre 100 000 FCFA de côté prend des mois et beaucoup de volonté. À cinq, vous pouvez les avoir en main dès le premier tour. Voilà toute la magie de la tontine, à condition de bien la lancer.",
    takeaways: [
      "Une tontine réunit des personnes qui cotisent le même montant à intervalle régulier.",
      "À chaque tour, une seule personne reçoit toute la cagnotte.",
      "Il y a autant de tours que de participants : à la fin, chacun a reçu une fois.",
      "La réussite tient à trois choses : un montant réaliste, un ordre clair et un suivi visible de tous.",
    ],
    sections: [
      {
        id: "definition",
        title: "Tontine : une définition simple",
        blocks: [
          "Une **tontine** est un groupe de personnes qui se font confiance et qui versent chacune la même somme, à intervalle régulier. À chaque tour, l'ensemble des cotisations, la **cagnotte**, est remis à un seul participant. Puis on recommence, jusqu'à ce que tout le monde ait reçu.",
          "Cette forme d'épargne collective se pratique partout en Afrique, sous des noms différents : susu au Ghana, njangi au Cameroun, chama au Kenya, stokvel en Afrique du Sud. En Côte d'Ivoire, on la retrouve au marché, au bureau, au quartier et dans les familles.",
        ],
      },
      {
        id: "exemple",
        title: "Exemple de tontine : le calcul pas à pas",
        blocks: [
          "Prenons cinq collègues qui cotisent 20 000 FCFA par mois. À chaque tour, la cagnotte est de 5 × 20 000 = **100 000 FCFA**.",
          {
            table: {
              head: ["Tour", "Chacun verse", "Cagnotte", "Bénéficiaire"],
              rows: [
                ["Mois 1", "20 000 FCFA", "100 000 FCFA", "Awa"],
                ["Mois 2", "20 000 FCFA", "100 000 FCFA", "Kofi"],
                ["Mois 3", "20 000 FCFA", "100 000 FCFA", "Adjoua"],
                ["Mois 4", "20 000 FCFA", "100 000 FCFA", "Moussa"],
                ["Mois 5", "20 000 FCFA", "100 000 FCFA", "Fatou"],
              ],
            },
          },
          "Au bout de cinq mois, chacun a versé 100 000 FCFA et reçu 100 000 FCFA. Personne n'a gagné d'argent sur le dos des autres : ce que l'on gagne, c'est une somme importante disponible d'un coup, et la motivation d'épargner sans craquer.",
          "La formule à retenir : **cagnotte = cotisation × nombre de participants**, et **durée = nombre de participants × période**.",
        ],
      },
      {
        id: "premier-ou-dernier",
        title: "Vaut-il mieux être premier ou dernier ?",
        blocks: [
          "Recevoir en premier, c'est disposer tout de suite de la somme et la compléter ensuite, tour après tour. Recevoir en dernier, c'est épargner tranquillement et toucher un joli montant à la fin.",
          "Tout dépend donc de votre projet. Une rentrée scolaire en septembre ou un stock à acheter avant les fêtes ? Parlez-en au groupe avant le démarrage. Notre guide sur [l'ordre des bénéficiaires d'une tontine](/blog/ordre-beneficiaires-tontine) détaille les façons de le fixer.",
        ],
      },
      {
        id: "demarrer",
        title: "Comment faire une tontine en 5 étapes",
        blocks: [
          {
            steps: [
              "**Réunissez des personnes de confiance.** Mieux vaut un petit groupe solide qu'un grand groupe incertain.",
              "**Fixez un montant que chacun peut tenir**, même les mois difficiles.",
              "**Choisissez le rythme** : chaque semaine, chaque mois, selon vos revenus.",
              "**Décidez de l'ordre des tours** et faites-le connaître à tous.",
              "**Tenez un suivi visible** : qui a cotisé, qui a reçu, qui est le prochain.",
            ],
          },
          "Pour éviter les malentendus, écrivez aussi quelques règles communes. Nous en proposons une liste dans [les règles d'une tontine sans dispute](/blog/regles-tontine-sans-dispute).",
        ],
      },
      {
        id: "avec-yua",
        title: "Suivre sa tontine avec l'application Yua",
        blocks: [
          "Avec **Yua app**, le créateur choisit le montant, le rythme et l'ordre des tours, puis invite les participants. Chacun cotise par Mobile Money et voit en direct qui a déjà cotisé pour le tour en cours.",
          "Quand tout le monde a cotisé et que la date du tour est arrivée, le bénéficiaire est prévenu : « C'est votre tour ! ». Lui seul peut alors retirer la cagnotte. À la fin, chaque participant retrouve le bilan complet de la tontine.",
        ],
      },
    ],
    faq: [
      { question: "Combien de personnes faut-il pour une tontine ?", answer: "Deux suffisent, mais la plupart des tontines réunissent un petit groupe de proches. Plus il y a de participants, plus la cagnotte est grosse et plus la tontine dure longtemps." },
      { question: "Une tontine rapporte-t-elle de l'argent ?", answer: "Non. Dans une tontine classique, chacun reçoit l'équivalent de ce qu'il a versé. Son intérêt est d'épargner à plusieurs et de disposer d'une grosse somme en une fois. Méfiez-vous de toute « tontine » qui promet un gain." },
      { question: "Peut-on rejoindre une tontine déjà commencée ?", answer: "Avec Yua, oui, tant que personne n'a encore retiré sa cagnotte. Le nouveau venu rattrape les cotisations depuis le premier tour et prend place à la fin de l'ordre." },
    ],
    cta: {
      title: "Et si votre prochain projet commençait par une tontine ?",
      text: "Choisissez le montant, invitez vos proches, et laissez Yua montrer à chacun où en est le tour.",
    },
  },

  "application-tontine-en-ligne": {
    title: "Tontine en ligne : cahier, WhatsApp ou application, que choisir ?",
    metaTitle: "Application de tontine en ligne : comment choisir ?",
    description:
      "Cahier, groupe WhatsApp, tableur ou application de tontine : comparez les solutions et passez votre tontine en ligne sans perdre la confiance du groupe.",
    category: "Tontine",
    tags: ["Tontine en ligne", "Application", "Comparatif", "WhatsApp"],
    keywords: ["application tontine", "tontine en ligne", "tontine digitale", "tontine mobile", "gérer une tontine", "cahier de tontine", "Yua", "Yua app"],
    imageAlt: "Un cahier de tontine raturé remplacé par une application de tontine sur téléphone",
    hook:
      "Une page déchirée, une capture d'écran introuvable, un « j'ai déjà payé » impossible à vérifier : il n'en faut pas plus pour abîmer dix ans d'amitié. Votre tontine vaut mieux qu'un cahier.",
    takeaways: [
      "Le cahier est simple, mais une seule personne le tient et peu de gens le voient.",
      "WhatsApp fait circuler l'information, sans calculer ni classer les cotisations.",
      "Une application de tontine relie le paiement et le suivi : plus rien à recopier.",
      "Le bon critère : chaque participant voit la même chose, au même moment.",
    ],
    sections: [
      {
        id: "cahier",
        title: "Le cahier de tontine : simple, mais fragile",
        blocks: [
          "Le cahier a fait ses preuves : une page par tour, une ligne par participant, une croix quand c'est payé. Mais il repose sur une seule personne. S'il se mouille, s'égare ou reste à la maison le jour de la réunion, tout le groupe attend.",
          "Surtout, les autres ne le voient pas. Et quand on ne voit pas, on demande : « tu as noté mon paiement ? ».",
        ],
      },
      {
        id: "whatsapp",
        title: "Gérer une tontine sur WhatsApp : pratique, vite débordé",
        blocks: [
          "Le groupe WhatsApp a réglé une partie du problème : chacun partage sa capture d'écran et tout le monde est au courant. Au troisième tour, les captures se perdent entre les vœux d'anniversaire et les notes vocales. Quelqu'un doit tout reprendre, additionner et relancer.",
          "Le tableur fait mieux les calculs, mais il faut encore recopier chaque paiement à la main, et rares sont ceux qui l'ouvrent sur leur téléphone.",
        ],
      },
      {
        id: "comparatif",
        title: "Comparatif : cahier, WhatsApp, tableur, application",
        blocks: [
          {
            table: {
              head: ["", "Cahier", "WhatsApp", "Tableur", "Yua app"],
              rows: [
                ["Visible de tous", "Non", "Oui", "Si partagé", "Oui, en direct"],
                ["Solde à jour", "À la main", "Non", "À la main", "Automatique"],
                ["Paiement intégré", "Non", "Non", "Non", "Oui, Mobile Money"],
                ["Ordre des tours", "Noté", "À retrouver", "Noté", "Affiché à tous"],
                ["Historique facile à retrouver", "Difficile", "Difficile", "Oui", "Oui"],
              ],
            },
          },
        ],
      },
      {
        id: "criteres",
        title: "5 critères pour choisir une application de tontine",
        blocks: [
          {
            list: [
              "**La transparence.** Chaque participant voit-il toutes les cotisations, ou seulement les siennes ?",
              "**La cagnotte.** L'application s'assure-t-elle que seul le bénéficiaire du tour peut la retirer ?",
              "**Le paiement.** Peut-on cotiser avec le service Mobile Money que le groupe utilise déjà ?",
              "**Le prix.** Les frais sont-ils affichés avant de payer ?",
              "**La simplicité.** La personne la moins à l'aise du groupe saura-t-elle s'en servir seule ?",
            ],
          },
          "**Yua** a été pensée autour de ces cinq questions. Le journal du groupe se lit comme une conversation, l'accès se fait avec un numéro et un code PIN, et les frais apparaissent avant la confirmation. La page [Confiance](/securite) explique comment la cagnotte est protégée.",
        ],
      },
      {
        id: "passer-en-ligne",
        title: "Passer sa tontine en ligne sans brusquer personne",
        blocks: [
          {
            steps: [
              "**Attendez la fin d'un cycle.** Démarrer une nouvelle tontine dans l'application est plus simple que d'en transférer une à moitié.",
              "**Montrez l'application en réunion**, sur un seul téléphone : un groupe, une cotisation, le solde qui bouge.",
              "**Aidez les moins à l'aise à s'inscrire** : un numéro, un code reçu par SMS, un code PIN.",
              "**Gardez le cahier un tour de plus**, en parallèle, si cela rassure. Il sera vite oublié.",
            ],
          },
        ],
      },
    ],
    faq: [
      { question: "Quelle application utiliser pour une tontine ?", answer: "Choisissez une application où chaque participant voit toutes les cotisations, où l'ordre des tours est connu et où seul le bénéficiaire retire la cagnotte. C'est ainsi que fonctionne Yua, disponible sur iPhone et Android." },
      { question: "Une tontine en ligne est-elle fiable ?", answer: "Elle l'est autant que le groupe qui la compose. L'application apporte la clarté, avec des paiements confirmés, un historique et un ordre visible ; le choix de participants de confiance reste essentiel." },
      { question: "Peut-on faire une tontine en ligne avec des proches éloignés ?", answer: "Oui. Les participants n'ont pas besoin de se réunir : chacun cotise et suit la tontine depuis son téléphone, avec un service de paiement disponible dans l'application." },
    ],
    cta: {
      title: "Rangez le cahier. Gardez la confiance.",
      text: "Lancez votre prochaine tontine sur Yua : chaque cotisation s'affiche seule, et tout le monde voit la même chose.",
    },
  },

  "cotisations-association": {
    title: "Gérer les cotisations d'une association sans courir après les membres",
    metaTitle: "Gestion des cotisations d'une association : le guide",
    description:
      "Comment fixer, collecter et suivre les cotisations d'une association : montant, rythme, relances, transparence. La méthode simple, avec l'application Yua.",
    category: "Association",
    tags: ["Association", "Cotisations", "Trésorerie", "Relances"],
    keywords: ["cotisation association", "gestion des cotisations", "suivi des cotisations", "logiciel association", "application association", "trésorerie association", "Yua app"],
    imageAlt: "La liste des cotisations des membres d'une association, presque toutes payées",
    hook:
      "Vous n'avez pas rejoint le bureau pour passer vos dimanches à réclamer 2 000 FCFA. Et si les membres payaient d'eux-mêmes, simplement parce que c'est facile et que tout se voit ?",
    takeaways: [
      "Une cotisation se paie mieux quand son montant, son rythme et son utilité sont clairs.",
      "Séparez les cotisations régulières des participations ponctuelles.",
      "Un suivi visible de tous remplace la plupart des relances.",
      "Permettez de payer à distance et plusieurs mois d'un coup.",
    ],
    sections: [
      {
        id: "pourquoi-retards",
        title: "Pourquoi les cotisations arrivent en retard",
        blocks: [
          "Rarement par mauvaise volonté. Le membre a oublié, il n'était pas à la réunion, il ne sait plus combien il doit, ou il se demande à quoi sert l'argent. Quatre causes, et quatre solutions très concrètes.",
          "Bonne nouvelle : aucune ne demande de hausser le ton. Une bonne **gestion des cotisations** consiste surtout à rendre le paiement facile et le suivi visible.",
        ],
      },
      {
        id: "fixer",
        title: "Fixer une cotisation claire pour votre association",
        blocks: [
          "Partez des besoins : dépenses courantes, projets de l'année, petite marge pour les imprévus. Divisez par le nombre de membres qui paient vraiment, pas par le nombre d'inscrits.",
          {
            list: [
              "**Cotisation régulière** : mensuelle, trimestrielle ou annuelle, elle fait vivre l'association.",
              "**Cotisation exceptionnelle** : pour un événement, un deuil, un équipement.",
              "**Participation libre** : chacun donne ce qu'il veut, avec un motif.",
            ],
          },
          "Exemple : 40 membres à 2 000 FCFA par mois, cela fait 80 000 FCFA par mois et 960 000 FCFA sur l'année, si tout le monde est à jour.",
        ],
      },
      {
        id: "collecter",
        title: "Collecter les cotisations sans attendre la réunion",
        blocks: [
          "Encaisser en espèces le jour de la réunion pénalise les absents et charge le trésorier. Le paiement par **Mobile Money** change la donne : chacun cotise quand il reçoit son salaire, de là où il est.",
          "Dans Yua, le bureau prépare les cotisations de l'association une fois pour toutes, avec leur montant et leur rythme. Le membre choisit la sienne, paie, et c'est inscrit dans le groupe à son nom. Il peut aussi payer pour un autre membre ou, si le bureau le permet, régler plusieurs périodes d'un coup.",
          { tip: "Proposez de régler un trimestre en une fois : moins d'opérations pour les membres, et une trésorerie plus régulière pour l'association." },
        ],
      },
      {
        id: "suivre",
        title: "Suivre les cotisations : la transparence vaut dix relances",
        blocks: [
          "Quand chacun voit les cotisations arriver, le rappel se fait tout seul. Personne n'a besoin de citer les retardataires devant tout le monde, et ceux qui sont à jour se sentent respectés.",
          "C'est le principe de l'**application Yua** : chaque cotisation s'affiche dans le groupe avec le nom du membre, le montant et la date, et le solde se met à jour en direct. Le trésorier retrouve en un instant l'historique d'un membre au lieu de fouiller trois carnets.",
        ],
      },
      {
        id: "relancer",
        title: "Relancer un membre en retard, avec tact",
        blocks: [
          {
            list: [
              "**En privé d'abord**, jamais devant tout le groupe.",
              "**Avec des faits** : la période et le montant concernés, rien de plus.",
              "**Avec une solution** : payer en deux fois, ou se mettre à jour le mois suivant.",
              "**Avec le sens** : rappelez ce que la cotisation a déjà permis de faire.",
            ],
          },
          "Et si le doute porte sur la gestion elle-même, la réponse est dans [le rôle du trésorier](/blog/role-tresorier-association) et dans des comptes ouverts à tous.",
        ],
      },
    ],
    faq: [
      { question: "Comment suivre les cotisations d'une association gratuitement ?", answer: "Un cahier ou un tableur suffisent pour un petit groupe. Avec Yua, créer l'association et inviter ses membres est gratuit, sans abonnement : une petite contribution s'ajoute seulement au moment de cotiser." },
      { question: "Quel montant de cotisation choisir ?", answer: "Un montant que le membre le plus modeste peut tenir toute l'année. Mieux vaut une petite cotisation payée par tous qu'une grosse payée par la moitié du groupe." },
      { question: "Peut-on cotiser à la place d'un autre membre ?", answer: "Oui, dans Yua : au moment de payer, choisissez le membre concerné. La cotisation compte pour lui, et le journal indique qui a payé pour qui." },
    ],
    cta: {
      title: "Finies les relances du dimanche.",
      text: "Créez votre association sur Yua, préparez vos cotisations et laissez vos membres payer depuis leur téléphone.",
    },
  },

  "ordre-beneficiaires-tontine": {
    title: "Ordre des bénéficiaires d'une tontine : choix, accord ou tirage au sort ?",
    metaTitle: "Ordre d'une tontine : tirage au sort ou choix ?",
    description:
      "Qui reçoit la cagnotte en premier ? Trois méthodes pour fixer l'ordre des bénéficiaires d'une tontine, avec leurs avantages et nos conseils pour rester juste.",
    category: "Tontine",
    tags: ["Tontine", "Tirage au sort", "Cagnotte", "Ordre des tours"],
    keywords: ["ordre tontine", "tirage au sort tontine", "bénéficiaire tontine", "tour de tontine", "cagnotte tontine", "Yua", "Yua app"],
    imageAlt: "Quatre participants d'une tontine numérotés dans l'ordre des tours, avec un dé pour le tirage au sort",
    hook:
      "Tout le monde cotise la même somme, mais tout le monde veut passer en premier. Mal réglée, cette question peut briser une tontine avant même le premier tour. Bien réglée, elle soude le groupe.",
    takeaways: [
      "L'ordre des tours doit être décidé avant de réunir l'argent du premier tour.",
      "Trois méthodes : l'accord entre participants, l'ordre proposé et le tirage au sort.",
      "La meilleure méthode est celle que tout le monde a acceptée et peut vérifier.",
    ],
    sections: [
      {
        id: "enjeu",
        title: "Pourquoi l'ordre des bénéficiaires compte autant",
        blocks: [
          "Dans une tontine, tout le monde verse la même somme et reçoit la même cagnotte. La seule différence entre les participants, c'est **le moment** où ils la reçoivent. C'est pourquoi l'ordre des tours fait tant parler.",
          "Le premier dispose de l'argent tout de suite. Le dernier fait confiance au groupe jusqu'au bout. Un ordre annoncé clairement, dès le départ, évite l'essentiel des tensions.",
        ],
      },
      {
        id: "accord",
        title: "Méthode 1 : fixer l'ordre d'un commun accord",
        blocks: [
          "Chacun dit quand il a besoin de la somme : rentrée scolaire, loyer, mariage, achat de marchandises. Le créateur construit l'ordre en conséquence.",
          "**Idéal pour** une tontine en famille ou entre amis proches, où l'on se parle franchement. **À surveiller** : si deux personnes veulent le même tour, tranchez devant tout le monde.",
        ],
      },
      {
        id: "propose",
        title: "Méthode 2 : partir d'un ordre proposé",
        blocks: [
          "Personne ne veut décider ? Laissez un tiers neutre proposer. Dans l'application Yua, le créateur peut demander un ordre généré automatiquement, puis le valider. S'il en demande un autre, le groupe voit combien de fois il l'a fait.",
          "**Idéal pour** une tontine entre collègues, où l'on veut avancer vite sans soupçon de favoritisme.",
        ],
      },
      {
        id: "tirage",
        title: "Méthode 3 : le tirage au sort de la tontine",
        blocks: [
          "Les petits papiers dans un sac restent un grand classique. Le tirage peut se faire une seule fois, au départ, ou **à chaque tour**, pour garder la surprise.",
          "Avec Yua, le tirage à chaque tour désigne le bénéficiaire une fois l'argent du tour réuni. Personne ne peut donc connaître le résultat à l'avance, ni le créateur ni les participants.",
          "**À surveiller** : avec un tirage à chaque tour, impossible de prévoir votre date. Évitez-le si vous comptez sur la cagnotte pour une dépense précise.",
        ],
      },
      {
        id: "comparer",
        title: "Quelle méthode choisir pour votre tontine ?",
        blocks: [
          {
            table: {
              head: ["Méthode", "Point fort", "Limite", "Pour qui ?"],
              rows: [
                ["Commun accord", "S'adapte aux projets", "Demande de discuter", "Famille, amis"],
                ["Ordre proposé", "Rapide et neutre", "Moins personnalisé", "Collègues"],
                ["Tirage au sort", "Hasard total", "Date imprévisible", "Groupes qui aiment la surprise"],
              ],
            },
          },
          "Quelle que soit la méthode, dans **Yua** tous les participants voient l'ordre et la façon dont il a été fixé. Il ne bouge plus une fois l'argent du premier tour réuni.",
        ],
      },
    ],
    faq: [
      { question: "Peut-on changer l'ordre d'une tontine en cours ?", answer: "Mieux vaut l'éviter, car chacun s'est organisé en fonction de sa date. Dans Yua, l'ordre peut être modifié jusqu'à ce que l'argent du premier tour soit réuni ; ensuite, il est fixe." },
      { question: "Le créateur de la tontine doit-il recevoir en premier ?", answer: "Rien ne l'oblige. C'est une habitude dans certains groupes, mais beaucoup de créateurs choisissent un tour du milieu ou de fin pour inspirer confiance." },
      { question: "Le bénéficiaire du tour doit-il aussi cotiser ?", answer: "Dans Yua, oui : tout le monde cotise à chaque tour, bénéficiaire compris. La cagnotte est ainsi toujours la même." },
    ],
    cta: {
      title: "Un ordre clair, zéro soupçon.",
      text: "Choisissez l'ordre, laissez Yua le proposer ou tirez au sort : dans tous les cas, tout le groupe le voit.",
    },
  },

  "creer-mutuelle-entraide": {
    title: "Créer une mutuelle d'entraide : cotisations, aides et organisation",
    metaTitle: "Créer une mutuelle d'entraide : le guide pratique",
    description:
      "Mutuelle de collègues, de famille ou de village : comment fixer les cotisations, décider des aides, répartir les rôles et garder des comptes clairs pour tous.",
    category: "Mutuelle",
    tags: ["Mutuelle", "Solidarité", "Entraide", "Cotisations"],
    keywords: ["mutuelle", "créer une mutuelle", "mutuelle de solidarité", "mutuelle d'entraide", "caisse de solidarité", "cotisation mutuelle", "Yua app"],
    imageAlt: "Quatre membres d'une mutuelle d'entraide réunis autour d'un cœur, symbole de solidarité",
    hook:
      "Un appel en pleine nuit, une hospitalisation, un deuil : ces jours-là, on n'a pas la force de faire le tour des proches. Une mutuelle bien tenue, c'est le groupe qui répond présent avant même qu'on demande.",
    takeaways: [
      "Une mutuelle d'entraide réunit de petites cotisations pour soutenir un membre au bon moment.",
      "Les situations aidées et les montants se décident avant le premier coup dur.",
      "Un bureau, même réduit, évite que tout repose sur une seule personne.",
      "Un solde visible de tous entretient la confiance entre deux aides.",
    ],
    sections: [
      {
        id: "definition",
        title: "Qu'est-ce qu'une mutuelle d'entraide ?",
        blocks: [
          "Une **mutuelle d'entraide**, ou caisse de solidarité, est un groupe dont les membres cotisent régulièrement pour s'aider dans les moments importants : maladie, naissance, mariage, deuil. Collègues d'une même école, ressortissants d'un village, famille élargie : le principe reste le même.",
          "Elle diffère de la [tontine](/blog/comment-fonctionne-une-tontine), où chacun reçoit la cagnotte à son tour. Dans une mutuelle, l'argent reste dans la caisse commune et va à celui qui en a besoin.",
          { tip: "Nous parlons ici de solidarité entre proches. Une mutuelle qui propose une véritable assurance santé obéit à des règles propres : renseignez-vous auprès des autorités de votre pays." },
        ],
      },
      {
        id: "cotisation",
        title: "Fixer la cotisation de la mutuelle",
        blocks: [
          "Commencez modeste. Une mutuelle de 30 membres qui versent 5 000 FCFA par mois réunit 150 000 FCFA chaque mois, soit 1 800 000 FCFA en un an. C'est déjà de quoi soutenir plusieurs familles.",
          "Prévoyez aussi les **cotisations exceptionnelles**, demandées pour un événement précis, sans toucher à la caisse habituelle.",
        ],
      },
      {
        id: "aides",
        title: "Décider des aides avant d'en avoir besoin",
        blocks: [
          "Le bon moment pour fixer les règles, c'est quand tout va bien. Mettez-vous d'accord sur :",
          {
            list: [
              "les situations qui ouvrent droit à une aide ;",
              "le montant prévu pour chacune ;",
              "le temps de présence demandé avant une première aide ;",
              "la somme à toujours garder en caisse pour les urgences.",
            ],
          },
          "Écrivez ces règles sur une page, lisez-les en réunion et donnez-en une copie à chaque nouveau membre.",
        ],
      },
      {
        id: "bureau",
        title: "Répartir les rôles : président, trésorier, secrétaire",
        blocks: [
          "Le président représente la mutuelle et tranche, le trésorier suit l'argent, le secrétaire garde la mémoire des décisions. Un commissaire aux comptes jette un œil extérieur sur la caisse. Pour aller plus loin, lisez notre article sur [le rôle du trésorier](/blog/role-tresorier-association).",
        ],
      },
      {
        id: "avec-yua",
        title: "Gérer sa mutuelle avec Yua",
        blocks: [
          "Dans **l'application Yua**, créez une organisation, invitez les membres et attribuez les rôles. Les cotisations arrivent par Mobile Money et s'affichent au nom de chacun.",
          "Quand la mutuelle verse une aide, le président ou le trésorier fait le retrait en indiquant le motif. Tous les membres le voient dans le journal du groupe. Et si le bureau a fixé un plafond au trésorier, un retrait plus important attend l'accord du président.",
          "Résultat : la réunion sert à parler des membres, plus à refaire les comptes.",
        ],
      },
    ],
    faq: [
      { question: "Quelle est la différence entre une mutuelle et une tontine ?", answer: "Dans une tontine, chaque participant reçoit la cagnotte à son tour. Dans une mutuelle d'entraide, les cotisations restent dans une caisse commune qui aide les membres selon leurs besoins." },
      { question: "Combien de membres faut-il pour créer une mutuelle d'entraide ?", answer: "Un petit groupe suffit pour commencer. Plus il y a de membres, plus la caisse est solide, à condition que chacun cotise régulièrement." },
      { question: "Comment prouver que l'argent de la mutuelle est bien utilisé ?", answer: "En montrant chaque mouvement : date, montant, motif et auteur. Dans Yua, ces informations sont visibles de tous les membres dès que l'opération est faite." },
    ],
    cta: {
      title: "Soyez prêts avant d'en avoir besoin.",
      text: "Ouvrez votre mutuelle sur Yua aujourd'hui : chaque petite cotisation compte, et chaque membre la voit arriver.",
    },
  },

  "cotiser-mobile-money-wave": {
    title: "Payer sa cotisation par Mobile Money : Wave aujourd'hui, les autres bientôt",
    metaTitle: "Payer sa cotisation par Mobile Money avec Wave",
    description:
      "Comment payer une cotisation de tontine ou d'association par Mobile Money : étapes avec Wave, frais, preuve de paiement et bons réflexes, avec l'app Yua.",
    category: "Mobile Money",
    tags: ["Mobile Money", "Wave", "Paiement", "Cotisations"],
    keywords: ["Mobile Money", "payer cotisation Wave", "cotisation Mobile Money", "tontine Wave", "Orange Money", "MTN MoMo", "Moov Money", "Yua app"],
    imageAlt: "Une cotisation envoyée par Mobile Money depuis un téléphone vers la cagnotte du groupe",
    hook:
      "Vous payez déjà votre taxi et vos courses avec votre téléphone. Pourquoi traverser la ville avec des billets pour régler votre cotisation ? Quelques gestes suffisent, et tout le groupe le sait.",
    takeaways: [
      "Le Mobile Money permet de cotiser à distance, sans espèces ni déplacement.",
      "Envoyer l'argent au numéro personnel du trésorier oblige à tout recopier à la main.",
      "Dans Yua, le paiement avec Wave s'inscrit tout seul dans le groupe.",
      "Le montant total est affiché avant de confirmer.",
    ],
    sections: [
      {
        id: "pourquoi",
        title: "Pourquoi payer ses cotisations par Mobile Money ?",
        blocks: [
          "En Côte d'Ivoire comme ailleurs en Afrique de l'Ouest, le **Mobile Money** fait partie du quotidien : on paie son taxi, ses courses, ses factures. Il est naturel d'y ajouter la cotisation de la tontine ou de l'association.",
          {
            list: [
              "Pas besoin d'être présent à la réunion.",
              "Pas d'espèces à transporter ni à compter.",
              "Une trace de chaque paiement, avec sa date et son montant.",
            ],
          },
        ],
      },
      {
        id: "numero-personnel",
        title: "La limite du numéro personnel du trésorier",
        blocks: [
          "Beaucoup de groupes envoient les cotisations sur le numéro du trésorier. C'est simple, mais l'argent du groupe se mélange au sien. À lui ensuite de trier, noter et répondre à chacun.",
          "Le jour où l'on change de trésorier, tout est à reprendre. Mieux vaut que les paiements arrivent directement dans l'espace du groupe, au vu de tous.",
        ],
      },
      {
        id: "etapes",
        title: "Payer sa cotisation avec Wave dans Yua, étape par étape",
        blocks: [
          {
            steps: [
              "**Ouvrez votre groupe** dans l'application Yua et choisissez la cotisation à payer.",
              "**Vérifiez pour qui vous payez** : vous-même ou un autre membre.",
              "**Choisissez Wave** et regardez le récapitulatif : montant reçu par le groupe, frais, total.",
              "**Confirmez le paiement** dans Wave.",
              "**Retrouvez votre cotisation** dans le journal du groupe, avec le statut « Validé ».",
            ],
          },
          "Le statut reste parfois « En cours » quelques instants. Rien à faire : il se met à jour tout seul, inutile de payer une seconde fois.",
        ],
      },
      {
        id: "frais",
        title: "Combien coûte une cotisation par Mobile Money ?",
        blocks: [
          "Dans Yua, une petite contribution s'ajoute à votre cotisation : 1 % de frais du service de paiement et 0,5 % de frais de l'opération. Le groupe, lui, reçoit toujours le montant complet.",
          {
            table: {
              head: ["Cotisation", "Reçu par le groupe", "Total payé"],
              rows: [
                ["5 000 FCFA", "5 000 FCFA", "5 075 FCFA"],
                ["10 000 FCFA", "10 000 FCFA", "10 150 FCFA"],
                ["50 000 FCFA", "50 000 FCFA", "50 750 FCFA"],
              ],
            },
          },
          "Pour un autre montant, utilisez [le simulateur](/#tarifs). Les frais du jour sont toujours affichés dans l'application avant de confirmer.",
        ],
      },
      {
        id: "autres-services",
        title: "Orange Money, MTN MoMo, Moov Money : c'est pour quand ?",
        blocks: [
          "Aujourd'hui, les paiements dans **Yua app** se font avec Wave. Orange Money, MTN MoMo et Moov Money sont annoncés et apparaîtront dans l'application dès leur ouverture : vous n'aurez rien à réinstaller, ni groupe à recréer.",
          { tip: "Un bon réflexe, quel que soit le service : ne donnez jamais votre code secret, ni un code reçu par SMS, même à quelqu'un qui dit appeler de la part d'un support." },
        ],
      },
    ],
    faq: [
      { question: "Peut-on payer une tontine avec Wave ?", answer: "Oui. Dans Yua, chaque participant paie sa cotisation avec Wave, et elle s'affiche aussitôt confirmée dans la tontine, visible de tous." },
      { question: "Quel est le montant minimum d'une cotisation dans Yua ?", answer: "Un versement va de 100 à 2 000 000 FCFA. Dans une tontine, le montant est le même pour tous et fixé dès le départ par le créateur." },
      { question: "Comment prouver que j'ai payé ma cotisation ?", answer: "La cotisation validée reste dans le journal du groupe, avec votre nom, la date, le montant et une référence. Plus besoin d'envoyer une capture d'écran." },
    ],
    cta: {
      title: "Votre prochaine cotisation, en quelques gestes.",
      text: "Téléchargez Yua, choisissez votre cotisation, payez avec Wave : c'est inscrit à votre nom, sous les yeux du groupe.",
    },
  },

  "regles-tontine-sans-dispute": {
    title: "10 règles pour une tontine sans dispute",
    metaTitle: "Règles d'une tontine : 10 conseils contre les disputes",
    description:
      "Retards, ordre des tours, départ d'un participant : les 10 règles à poser avant de lancer une tontine, avec un modèle de règlement à adapter à votre groupe.",
    category: "Tontine",
    tags: ["Tontine", "Règlement", "Conseils", "Confiance"],
    keywords: ["règles tontine", "règlement tontine", "règlement intérieur tontine", "problème tontine", "tontine entre amis", "tontine de confiance", "Yua"],
    imageAlt: "Deux participants souriants de part et d'autre de la liste des règles de leur tontine",
    hook:
      "Une tontine ne casse presque jamais à cause de l'argent. Elle casse à cause d'un silence : une règle que chacun croyait évidente et que personne n'avait dite. Dix phrases suffisent pour l'éviter.",
    takeaways: [
      "La plupart des disputes naissent d'une règle que personne n'avait dite à voix haute.",
      "Un règlement d'une page suffit, à condition que chacun l'ait accepté.",
      "Le suivi visible de tous est la règle qui protège toutes les autres.",
    ],
    sections: [
      {
        id: "avant",
        title: "Avant de commencer : les règles de base",
        blocks: [
          {
            steps: [
              "**N'invitez que des personnes que quelqu'un du groupe connaît bien.** La confiance ne se rattrape pas en cours de route.",
              "**Choisissez un montant confortable pour tous.** Si l'un des participants hésite, baissez-le.",
              "**Fixez une date précise**, « le 5 de chaque mois » plutôt que « en début de mois ».",
              "**Décidez de l'ordre des tours** et annoncez-le à tous avant le premier versement.",
            ],
          },
          "Pour ce dernier point, comparez [les trois façons de fixer l'ordre](/blog/ordre-beneficiaires-tontine).",
        ],
      },
      {
        id: "pendant",
        title: "Pendant la tontine : garder le rythme",
        blocks: [
          {
            list: [
              "**Règle 5 : la cagnotte part quand elle est complète.** Verser une cagnotte à moitié pleine, c'est créer deux problèmes au lieu d'un.",
              "**Règle 6 : un empêchement se dit avant la date**, pas après.",
              "**Règle 7 : tout paiement laisse une trace**, visible de tout le groupe.",
              "**Règle 8 : le bénéficiaire continue de cotiser** après avoir reçu, jusqu'au dernier tour.",
            ],
          },
        ],
      },
      {
        id: "imprevus",
        title: "Prévoir les imprévus d'une tontine",
        blocks: [
          {
            list: [
              "**Règle 9 : on ne quitte pas une tontine en cours.** Si un participant ne peut vraiment plus suivre, c'est le groupe qui décide, à la majorité.",
              "**Règle 10 : un nouveau venu rattrape les tours passés**, et prend la dernière place.",
            ],
          },
          "Ces deux règles paraissent sévères. Elles protègent surtout ceux qui attendent encore leur tour.",
        ],
      },
      {
        id: "modele",
        title: "Modèle de règlement de tontine à copier",
        blocks: [
          "Adaptez ces lignes et partagez-les au groupe :",
          {
            list: [
              "Nom de la tontine et liste des participants.",
              "Montant de la cotisation et date de paiement.",
              "Nombre de tours et ordre des bénéficiaires.",
              "Ce que l'on fait en cas de retard.",
              "Ce que l'on fait si un participant ne peut plus cotiser.",
              "Accord de chaque participant, daté.",
            ],
          },
        ],
      },
      {
        id: "avec-yua",
        title: "Comment Yua fait respecter les règles à votre place",
        blocks: [
          "Le plus difficile n'est pas d'écrire les règles, c'est de les rappeler à un ami. **Yua** s'en charge avec douceur : le montant et l'ordre sont connus de tous, chacun voit qui a cotisé, et la cagnotte ne peut être retirée que par le bénéficiaire du tour, quand tout le monde a payé et que la date est arrivée.",
          "Si un participant ne joue plus le jeu, le créateur peut demander sa désactivation, et la majorité confirme. Personne n'a à jouer le mauvais rôle. Prêt à essayer ? [Téléchargez Yua](/telecharger) et créez votre tontine gratuitement.",
        ],
      },
    ],
    faq: [
      { question: "Que faire si un participant ne paie pas sa tontine ?", answer: "Parlez-lui d'abord en privé pour comprendre et trouver une date. Si la situation dure, appliquez la règle prévue au départ et laissez le groupe décider à la majorité." },
      { question: "Faut-il un écrit pour une tontine entre amis ?", answer: "Oui, même court. Un message accepté par tous, avec le montant, les dates et l'ordre des tours, évite bien des malentendus." },
      { question: "Peut-on quitter une tontine en cours de route ?", answer: "Dans Yua, un participant ne quitte pas une tontine de lui-même, pour protéger ceux qui n'ont pas encore reçu. Sa désactivation est demandée par le créateur et confirmée par la majorité." },
    ],
    cta: {
      title: "Gardez la tontine. Et les amis.",
      text: "Sur Yua, les règles sont connues de tous et la cagnotte va à la bonne personne. Il ne vous reste qu'à cotiser.",
    },
  },

  "role-tresorier-association": {
    title: "Le rôle du trésorier d'association : missions et bonnes pratiques",
    metaTitle: "Rôle du trésorier d'une association : ses missions",
    description:
      "Missions du trésorier, partage des rôles avec le président et le commissaire aux comptes, et méthode pour tenir une trésorerie d'association transparente.",
    category: "Association",
    tags: ["Trésorier", "Association", "Transparence", "Bureau"],
    keywords: ["trésorier association", "rôle du trésorier", "trésorerie association", "bureau d'association", "commissaire aux comptes", "compte rendu financier", "Yua app"],
    imageAlt: "Le trésorier d'une association à côté des comptes du groupe, visibles de tous les membres",
    hook:
      "Être trésorier, c'est porter l'argent de tous et parfois les soupçons de quelques-uns. La meilleure défense n'est pas un long discours : ce sont des comptes que chacun peut voir.",
    takeaways: [
      "Le trésorier encaisse, paie, note et rend compte.",
      "Il ne devrait jamais être seul : le président valide, le commissaire aux comptes vérifie.",
      "Des comptes ouverts à tous sont sa meilleure protection.",
    ],
    sections: [
      {
        id: "missions",
        title: "Quelles sont les missions du trésorier ?",
        blocks: [
          "Le **trésorier d'une association** veille sur l'argent commun. Au quotidien, il a quatre missions :",
          {
            list: [
              "**Suivre les cotisations** : qui est à jour, qui a besoin d'un rappel.",
              "**Régler les dépenses** décidées par le bureau.",
              "**Garder une trace** de chaque entrée et de chaque sortie, avec son motif.",
              "**Rendre compte** aux membres, simplement et régulièrement.",
            ],
          },
          "C'est souvent le rôle le plus exposé du bureau. Un oubli, une feuille égarée, et les questions fusent, même quand tout est en ordre.",
        ],
      },
      {
        id: "bureau",
        title: "Président, secrétaire, commissaire aux comptes : qui fait quoi ?",
        blocks: [
          {
            table: {
              head: ["Rôle", "Ce qu'il apporte à la trésorerie"],
              rows: [
                ["Président", "Il fixe le cap et donne son accord aux dépenses importantes."],
                ["Trésorier", "Il encaisse, paie et tient les comptes à jour."],
                ["Secrétaire", "Il garde la trace des décisions et de la liste des membres."],
                ["Commissaire aux comptes", "Il vérifie, avec un regard indépendant."],
                ["Membres", "Ils cotisent, suivent et posent des questions."],
              ],
            },
          },
        ],
      },
      {
        id: "bonnes-pratiques",
        title: "6 bonnes pratiques pour une trésorerie transparente",
        blocks: [
          {
            steps: [
              "**Séparez l'argent** de l'association du vôtre, toujours.",
              "**Notez tout de suite**, pas en fin de mois.",
              "**Donnez un motif à chaque dépense**, compréhensible par un nouveau membre.",
              "**Fixez un montant au-delà duquel le président donne son accord.**",
              "**Conservez les reçus**, même en photo.",
              "**Partagez le solde sans qu'on vous le demande.**",
            ],
          },
        ],
      },
      {
        id: "compte-rendu",
        title: "Présenter les comptes en réunion en cinq minutes",
        blocks: [
          "Pas besoin d'un long discours. Quatre chiffres suffisent : le solde au départ, le total des entrées, le total des sorties et le solde du jour. Ajoutez les deux ou trois dépenses importantes et ce qui est prévu ensuite.",
          "Exemple : 300 000 FCFA au départ, 240 000 FCFA de cotisations, 150 000 FCFA de dépenses. Solde : **390 000 FCFA**. Tout le monde suit.",
        ],
      },
      {
        id: "avec-yua",
        title: "Yua, l'allié du trésorier",
        blocks: [
          "Avec l'**application Yua**, les cotisations payées par Mobile Money s'inscrivent seules, au nom de chaque membre. Le solde est calculé en direct et chaque retrait porte son motif. Les membres n'ont plus à demander : ils voient.",
          "Le président peut fixer un plafond aux retraits du trésorier. Au-delà, son accord est demandé dans l'application. Ce n'est pas de la méfiance, c'est une protection pour les deux.",
          "Changement de bureau ? L'historique reste dans le groupe, et le nouveau trésorier retrouve tout. Pour organiser les paiements des membres, lisez aussi [notre guide des cotisations d'association](/blog/cotisations-association).",
        ],
      },
    ],
    faq: [
      { question: "Le trésorier peut-il retirer l'argent seul ?", answer: "Cela dépend de vos règles. Dans Yua, le président et le trésorier peuvent retirer, et le bureau peut fixer un plafond au-delà duquel l'accord du président est nécessaire." },
      { question: "Le président peut-il aussi être trésorier ?", answer: "C'est possible dans de petits groupes, mais mieux vaut deux personnes : l'une agit, l'autre valide. Vérifiez aussi ce que prévoient vos statuts." },
      { question: "Quel outil pour tenir la trésorerie d'une petite association ?", answer: "Un cahier ou un tableur conviennent pour débuter. Une application comme Yua évite de tout recopier, car les paiements et les comptes sont au même endroit, visibles de tous les membres." },
    ],
    cta: {
      title: "Trésorier, dormez tranquille.",
      text: "Avec Yua, les comptes parlent pour vous : chaque entrée, chaque sortie et chaque motif sont visibles du groupe.",
    },
  },

  "epargne-collective-projet": {
    title: "Épargner à plusieurs : financer mariage, rentrée ou commerce",
    metaTitle: "Épargne collective : financer un projet à plusieurs",
    description:
      "Mariage, rentrée scolaire, commerce, terrain : comment l'épargne collective aide à financer un projet, avec des exemples chiffrés en FCFA et une méthode simple.",
    category: "Épargne",
    tags: ["Épargne collective", "Projet", "Mariage", "Commerce"],
    keywords: ["épargne collective", "épargner en groupe", "financer un projet", "épargne mariage", "épargne rentrée scolaire", "cagnotte de groupe", "Yua", "Yua app"],
    imageAlt: "Une jeune femme souriante entourée de ses projets : un commerce, des études, un mariage et une maison",
    hook:
      "Le projet est là, l'envie aussi. Ce qui manque, c'est la somme. Et si la solution n'était pas de gagner plus, mais d'avancer ensemble ? À plusieurs, un grand montant devient une suite de petits pas.",
    takeaways: [
      "À plusieurs, on tient mieux ses objectifs que seul.",
      "La tontine convient à des projets personnels, la caisse commune à un projet partagé.",
      "Partez de la date et du budget pour calculer la cotisation.",
    ],
    sections: [
      {
        id: "pourquoi",
        title: "Pourquoi l'épargne collective marche mieux",
        blocks: [
          "Épargner seul demande de la volonté chaque mois, et il y a toujours une bonne raison de piocher dedans. Dans un groupe, on s'est engagé : les autres comptent sur nous, et l'on avance ensemble.",
          "C'est toute la force de l'**épargne collective** : le rendez-vous régulier remplace la volonté.",
        ],
      },
      {
        id: "deux-formules",
        title: "Tontine ou caisse commune : quelle formule pour votre projet ?",
        blocks: [
          {
            list: [
              "**Chacun a son projet** (un stock, un permis, un loyer) : choisissez la [tontine](/blog/comment-fonctionne-une-tontine). Chacun reçoit la cagnotte à son tour.",
              "**Le groupe a un projet commun** (une fête de famille, un forage au village, un équipement) : choisissez une caisse commune, gérée par un petit bureau.",
            ],
          },
          "L'application **Yua** propose les deux : une tontine, ou une organisation avec son président et son trésorier.",
        ],
      },
      {
        id: "calculer",
        title: "Calculer la bonne cotisation",
        blocks: [
          "Une seule formule : **budget ÷ nombre de personnes ÷ nombre de mois**.",
          {
            table: {
              head: ["Projet", "Budget", "Groupe", "Durée", "Par personne et par mois"],
              rows: [
                ["Fête de famille", "600 000 FCFA", "10 personnes", "6 mois", "10 000 FCFA"],
                ["Matériel d'une association", "1 200 000 FCFA", "20 personnes", "12 mois", "5 000 FCFA"],
                ["Cadeau de mariage commun", "300 000 FCFA", "15 personnes", "4 mois", "5 000 FCFA"],
              ],
            },
          },
          "Le résultat semble trop élevé ? Allongez la durée ou invitez une ou deux personnes de plus, plutôt que de forcer le montant.",
        ],
      },
      {
        id: "idees",
        title: "4 projets à financer en groupe",
        blocks: [
          {
            list: [
              "**La rentrée scolaire.** Démarrez en janvier une tontine entre parents, avec des tours qui tombent avant septembre.",
              "**Le mariage.** Famille et amis cotisent dans une même caisse, et les mariés savent sur quoi compter.",
              "**Le commerce.** Entre commerçantes, la cagnotte permet d'acheter en gros, au bon moment.",
              "**Le terrain ou la maison.** Sur plusieurs tontines successives, chaque cagnotte finance une étape.",
            ],
          },
        ],
      },
      {
        id: "methode",
        title: "Lancer votre épargne de groupe avec Yua",
        blocks: [
          {
            steps: [
              "**Nommez le projet** : « Rentrée 2027 » motive plus que « Épargne ».",
              "**Créez le groupe** dans Yua app et invitez les participants par un simple lien.",
              "**Fixez la cotisation** et son rythme.",
              "**Suivez le solde ensemble** : le voir monter est la meilleure des motivations.",
            ],
          },
          { tip: "Yua ne verse pas d'intérêts et ne promet aucun gain : l'épargne du groupe est exactement ce que le groupe a versé, moins ce qu'il a retiré." },
        ],
      },
    ],
    faq: [
      { question: "Comment épargner en groupe sans compte bancaire ?", answer: "Avec un service Mobile Money, un numéro de téléphone suffit. Dans Yua, chaque membre cotise avec Wave et suit le solde du groupe sur son téléphone." },
      { question: "Quelle est la meilleure façon d'épargner pour un mariage ?", answer: "Fixez le budget et la date, divisez par le nombre de participants et de mois, puis ouvrez une caisse commune que tous les contributeurs peuvent suivre." },
      { question: "L'épargne collective est-elle risquée ?", answer: "Le risque principal est de mal choisir ses partenaires ou de manquer de suivi. Entourez-vous de personnes de confiance, écrivez les règles et gardez des comptes visibles de tous." },
    ],
    cta: {
      title: "Le projet est prêt. Le groupe aussi.",
      text: "Donnez-lui un nom, invitez vos proches sur Yua et regardez le solde monter ensemble.",
    },
  },
};
