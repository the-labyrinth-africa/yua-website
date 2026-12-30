import Link from "next/link";
import { site } from "../_lib/site";
import type { Locale } from "./config";
import type { FaqCategory, LegalSection, LinkItem, SimulatorText, TextItem } from "./types";

/*
 * Textes français du site, fidèles au fonctionnement de l'application (CLAUDE.md, docs/) et à ses libellés (`values-fr`,
 * `fr.lproj`). Le dictionnaire anglais (`en.tsx`) a exactement la même forme (`Dictionary`). CGU et politique de confidentialité :
 * à faire valider par un juriste avant publication (mentions de l'éditeur, droit applicable, juridiction).
 */

const nav: LinkItem[] = [
  { href: "/#fonctionnalites", label: "Fonctionnalités" },
  { href: "/#tarifs", label: "Tarifs" },
  { href: "/securite", label: "Confiance" },
  { href: "/tutoriels", label: "Tutoriels" },
  { href: "/blog", label: "Blog" },
  { href: "/aide", label: "Aide" },
];

const simulator: SimulatorText = {
  title: "Calculez votre cotisation",
  badge: "Exemple",
  servicesLabel: "Payez avec",
  soon: "Bientôt",
  amountLabel: "Montant de votre cotisation",
  hint: "De 100 à 2 000 000 FCFA.",
  errors: {
    EMPTY: "Saisissez un montant.",
    NOT_INTEGER: "Montant en francs entiers, sans virgule.",
    TOO_LOW: "Au moins 100 FCFA.",
    TOO_HIGH: "Au plus 2 000 000 FCFA par dépôt.",
    NOT_MULTIPLE_OF_5: "Le montant doit être un multiple de 5.",
  },
  credited: "Crédité au groupe",
  provision: "Frais du service de paiement : Wave, MTN, OM ou Moov (1 %)",
  reserve: "Frais de l'opération (0,5 %)",
  total: "Total payé",
};

const faq: FaqCategory[] = [
  {
    id: "demarrer",
    title: "Démarrer sur Yua",
    summary: "Créer son compte, un groupe, inviter ses membres.",
    entries: [
      {
        question: "Comment créer mon compte ?",
        answer:
          "Saisissez votre numéro de téléphone et le code reçu par SMS : c'est tout. Yua reconnaît votre numéro, que vous soyez nouveau ou non. Choisissez ensuite votre code PIN ; votre nom et votre photo sont facultatifs.",
      },
      {
        question: "Faut-il un mot de passe ?",
        answer: "Non, rien à retenir : votre numéro et votre code PIN suffisent. Vous pouvez même ouvrir Yua avec votre empreinte ou Face ID.",
      },
      {
        question: "Comment créer un groupe ?",
        answer:
          "Depuis la liste des groupes, touchez « Nouveau groupe », choisissez une tontine ou une organisation (mutuelle ou association), puis donnez-lui un nom, une description et, si vous le souhaitez, un logo. Vous devenez président d'une organisation, ou participant et créateur d'une tontine.",
      },
      {
        question: "Comment inviter des membres ?",
        answer:
          "Depuis le groupe, invitez vos contacts qui ont déjà Yua, saisissez un numéro, ou partagez simplement un lien. La personne invitée accepte, et la voilà dans le groupe.",
      },
    ],
  },
  {
    id: "cotisations",
    title: "Cotisations & paiements",
    summary: "Payer, combien ça coûte, suivre son paiement.",
    entries: [
      {
        question: "Avec quels services puis-je payer ?",
        answer: "Avec Wave dès aujourd'hui. Orange Money, MTN MoMo et Moov Money arrivent bientôt.",
      },
      {
        question: "Combien coûte Yua ?",
        answer:
          "Créer votre compte et votre groupe est gratuit, sans abonnement. Seule une petite contribution s'ajoute quand vous cotisez : 1 % pour les frais du service de paiement (Wave, MTN MoMo, Orange Money ou Moov Money), et 0,5 % pour les frais de l'opération. Vous la voyez avant de confirmer, et votre groupe reçoit toujours le montant complet.",
      },
      {
        question: "Quels montants puis-je verser ?",
        answer: "De 100 à 2 000 000 FCFA par versement. Dans une tontine, le montant de la cotisation est fixé dès le départ par son créateur.",
      },
      {
        question: "Mon paiement est « En cours » : que faire ?",
        answer:
          "Rien : la confirmation prend parfois quelques instants, et le statut se met à jour tout seul. Si le paiement n'aboutit pas, « Réessayer » le relance en un geste. Le support reste joignable, avec la référence affichée sur l'opération.",
      },
      {
        question: "Puis-je payer pour un autre membre ?",
        answer: "Oui : au moment du dépôt, choisissez le membre bénéficiaire. Le dépôt compte pour lui, et le journal indique qui a payé pour qui.",
      },
      {
        question: "Puis-je régler plusieurs périodes d'un coup ?",
        answer: "Oui, si la cotisation de votre organisation le permet : jusqu'à 12 périodes en un seul dépôt, dans la limite de 2 000 000 FCFA.",
      },
    ],
  },
  {
    id: "retraits",
    title: "Retraits",
    summary: "Qui retire, combien, et comment.",
    entries: [
      {
        question: "Qui peut retirer l'argent du groupe ?",
        answer:
          "Dans une mutuelle ou une association, le président et le trésorier. Dans une tontine, le bénéficiaire du tour, quand son tour arrive.",
      },
      {
        question: "Un retrait coûte-t-il quelque chose ?",
        answer:
          "Non : le groupe retire exactement le montant demandé, sans frais en plus. La commission du service de paiement est déjà couverte par la part de 1 % versée avec les cotisations.",
      },
      {
        question: "Quel est le montant minimum d'un retrait ?",
        answer: "500 FCFA. Dans une tontine, la cagnotte du tour est versée en entier à son bénéficiaire.",
      },
      {
        question: "Pourquoi mon retrait attend-il l'accord du président ?",
        answer:
          "Le bureau peut fixer un plafond aux retraits du trésorier : au-delà, le président donne son feu vert. Sans réponse sous 24 heures, la demande expire, sans aucun mouvement d'argent.",
      },
      {
        question: "Pourquoi l'application me demande-t-elle mon code PIN ?",
        answer:
          "Pour que vous seul puissiez confirmer un retrait : un code PIN ou votre empreinte, et c'est fait.",
      },
    ],
  },
  {
    id: "tontines",
    title: "Tontines",
    summary: "Tours, ordre des bénéficiaires, cagnotte.",
    entries: [
      {
        question: "Comment est fixé l'ordre des bénéficiaires ?",
        answer:
          "Le créateur choisit : il fixe l'ordre lui-même, valide un ordre proposé par Yua, ou laisse le hasard décider à chaque tour. Tout le monde le voit, et il ne bouge plus une fois l'argent du premier tour réuni.",
      },
      {
        question: "Quand puis-je retirer ma cagnotte ?",
        answer:
          "Dès que tout le monde a cotisé pour votre tour et que sa date est arrivée. Yua vous prévient : « C'est votre tour ! », et un bouton « Retirer la cagnotte » vous attend.",
      },
      {
        question: "Quelqu'un peut-il rejoindre une tontine déjà commencée ?",
        answer: "Oui, tant que personne n'a encore retiré sa cagnotte. Le nouveau venu rattrape les cotisations depuis le premier tour et prend place à la fin de l'ordre.",
      },
      {
        question: "Et si un participant ne joue plus le jeu ?",
        answer:
          "Pour protéger tout le monde, personne ne quitte une tontine en cours de route. Le créateur peut demander la désactivation d'un participant, que la majorité confirme. Les cotisations déjà versées restent à la tontine.",
      },
      {
        question: "Comment se termine une tontine ?",
        answer: "Quand le dernier tour est versé. Chacun est prévenu et retrouve un bilan complet : tours, montants réunis et versés, bénéficiaires.",
      },
    ],
  },
  {
    id: "organisations",
    title: "Mutuelles & associations",
    summary: "Rôles, cotisations, présidence.",
    entries: [
      {
        question: "Quels rôles existent dans une organisation ?",
        answer:
          "Président, secrétaire, trésorier, commissaire aux comptes et membre, comme dans votre bureau. Le président a la main sur tout, et chacun agit selon son rôle dans le groupe.",
      },
      {
        question: "Comment changer de président ?",
        answer: "Le président passe lui-même le relais à un autre membre, en quelques secondes. Tous les membres en sont informés.",
      },
      {
        question: "Puis-je supprimer un groupe ?",
        answer: "Oui, une fois son solde à zéro et ses opérations terminées ; pour une tontine, une fois le dernier tour versé. Chacun garde son historique.",
      },
    ],
  },
  {
    id: "compte",
    title: "Mon compte",
    summary: "Numéro, code PIN, suppression du compte.",
    entries: [
      {
        question: "Comment changer de numéro de téléphone ?",
        answer: "Depuis la page Compte, « Changer de numéro ». Vous gardez votre compte, vos groupes et tout votre historique.",
      },
      {
        question: "J'ai oublié mon code PIN.",
        answer: "Touchez « Code PIN oublié ? » : un code vous est envoyé par SMS, et vous choisissez un nouveau code PIN.",
      },
      {
        question: "Comment supprimer mon compte ?",
        answer:
          "Depuis la page Compte, « Demander la suppression de mon compte » : le support s'en occupe. Pour ne laisser personne en suspens, elle se fait une fois vos engagements bouclés (présidence transmise, tontine terminée, opérations finalisées). Vos opérations passées restent dans l'historique des groupes, sous le nom « Compte supprimé ».",
      },
      {
        question: "Puis-je consulter mes groupes sans connexion ?",
        answer: "Oui : vos groupes, leur solde et leurs dernières opérations restent consultables, même sans réseau.",
      },
    ],
  },
];

const terms: LegalSection[] = [
  {
    id: "objet",
    title: "Objet",
    body: (
      <>
        <p>
          Les présentes conditions régissent l&apos;utilisation de l&apos;application mobile Yua et du site yua-app.io, édités et
          exploités par {site.company.name}. Yua permet aux tontines, mutuelles et associations de suivre l&apos;argent de leur groupe : soldes, cotisations,
          retraits et tours de tontine, visibles des membres.
        </p>
        <p>
          Yua est un outil de suivi et de transparence. Les paiements sont exécutés par des services de paiement mobile tiers ; Yua
          n&apos;est ni une banque ni un établissement de crédit, ne verse aucun intérêt et n&apos;accorde aucun prêt.
        </p>
        <p>En créant un compte, vous acceptez ces conditions.</p>
      </>
    ),
  },
  {
    id: "editeur",
    title: "Éditeur et exploitant",
    body: (
      <>
        <p>
          Yua est édité et exploité par <strong>{site.company.name}</strong>, société à responsabilité limitée au
          capital de {site.company.capital.fr}, immatriculée en Côte d&apos;Ivoire au Registre du
          commerce et du crédit mobilier (RCCM) sous le numéro {site.company.rccm}. Yua est un produit de {site.publisher}, marque de{" "}
          {site.company.name} spécialisée dans l&apos;édition et la réalisation d&apos;applications et de solutions informatiques.
        </p>
        <p>
          Ces conditions forment un contrat entre vous et {site.company.name}. Quand elles prévoient un droit, un engagement ou une
          responsabilité de « Yua », il s&apos;agit de ceux de {site.company.name}. Voir aussi les{" "}
          <Link href="/fr/mentions-legales">mentions légales</Link>.
        </p>
      </>
    ),
  },
  {
    id: "compte",
    title: "Compte et accès",
    body: (
      <ul>
        <li>Un compte est rattaché à un numéro de téléphone, confirmé par un code à usage unique envoyé par SMS.</li>
        <li>Votre nom et votre photo de profil sont facultatifs. Vous pouvez les modifier à tout moment, ainsi que votre numéro.</li>
        <li>
          Vous choisissez un code PIN à 4 chiffres, qui verrouille l&apos;application et confirme vos retraits. Vous êtes responsable de sa
          confidentialité et de celle de votre téléphone. Après 5 erreurs, il est bloqué et se réinitialise par code SMS.
        </li>
        <li>Prévenez le support sans attendre en cas de perte de votre téléphone ou d&apos;utilisation suspecte de votre compte.</li>
      </ul>
    ),
  },
  {
    id: "groupes",
    title: "Groupes, rôles et invitations",
    body: (
      <>
        <p>Un groupe est une tontine ou une organisation (mutuelle ou association).</p>
        <ul>
          <li>
            Dans une organisation, il y a toujours un seul président, qui cumule les droits du secrétaire, du trésorier et du commissaire aux
            comptes. Les droits de chacun dépendent de son rôle dans ce groupe et sont vérifiés à chaque opération.
          </li>
          <li>Dans une tontine, tous les participants sont égaux ; son créateur fixe la cotisation et l&apos;ordre des bénéficiaires.</li>
          <li>
            Une invitation ne peut être adressée qu&apos;à une personne disposant déjà d&apos;un compte Yua, et ne prend effet qu&apos;après
            son acceptation. Un lien d&apos;invitation est valable 24 heures et ne s&apos;ouvre qu&apos;avec un compte connecté.
          </li>
          <li>
            Dans une tontine, seul le créateur invite, et les adhésions ferment au premier retrait réussi, y compris par un lien déjà partagé.
          </li>
          <li>
            Un membre ne quitte pas un groupe de lui-même : dans une organisation, il peut être retiré par un membre suffisamment habilité ;
            dans une tontine, sa désactivation est demandée par le créateur et confirmée par la majorité des participants.
          </li>
          <li>Le retrait ou la désactivation d&apos;un membre ne supprime jamais l&apos;historique de ses opérations.</li>
        </ul>
        <p>
          Les règles internes de votre groupe (montants, échéances, sanctions éventuelles) relèvent de ses membres. Yua les rend visibles mais
          n&apos;arbitre pas les différends entre membres.
        </p>
      </>
    ),
  },
  {
    id: "operations",
    title: "Dépôts et retraits",
    body: (
      <ul>
        <li>
          Un dépôt est un montant entier de 100 à 2 000 000 FCFA, multiple de 5. Il est payé par un service de paiement mobile ouvert dans
          l&apos;application et comptabilisé pour le membre bénéficiaire choisi (vous-même par défaut). Vérifiez le bénéficiaire avant de
          payer : il ne peut plus être changé ensuite.
        </li>
        <li>
          Un dépôt n&apos;est crédité au groupe qu&apos;après la confirmation du service de paiement. Tant que l&apos;issue n&apos;est pas
          connue, il reste « En cours » ; il n&apos;est jamais déclaré échoué sans vérification.
        </li>
        <li>
          Dans une organisation, seuls le président et le trésorier retirent, à partir de 500 FCFA, multiple de 5, vers un numéro de paiement
          mobile. Les retraits du trésorier peuvent être soumis à des limites et, au-delà d&apos;un seuil, à la validation du président ; une
          demande non validée expire au bout de 24 heures.
        </li>
        <li>Un retrait ne peut pas dépasser le solde du groupe, qui n&apos;est jamais négatif.</li>
        <li>
          L&apos;auteur d&apos;un retrait est responsable du numéro du destinataire qu&apos;il saisit. Une fois versé par le service de paiement,
          un retrait ne peut être ni annulé ni récupéré par Yua.
        </li>
        <li>
          Un retrait échoué, refusé ou expiré ne coûte rien au groupe : son montant est rendu au solde. Un dépôt échoué n&apos;est visible que de
          son auteur et ne crédite rien.
        </li>
        <li>Chaque retrait est confirmé par votre code PIN ou votre biométrie.</li>
        <li>
          Chaque opération porte une référence unique et reste visible dans le journal du groupe, avec son auteur, son montant, sa date et son
          statut.
        </li>
      </ul>
    ),
  },
  {
    id: "frais",
    title: "Frais",
    body: (
      <>
        <p>L&apos;ouverture d&apos;un compte et la création d&apos;un groupe sont gratuites. Seul un dépôt porte des frais, en deux parts :</p>
        <ul>
          <li>
            les frais du service de paiement (1 % par défaut), mis de côté pour le groupe, dans sa provision de retrait, afin de couvrir la
            commission du service utilisé (Wave, MTN MoMo, Orange Money ou Moov Money) lors de ses retraits ;
          </li>
          <li>les frais de l&apos;opération (0,5 % par défaut), qui rémunèrent Yua.</li>
        </ul>
        <p>
          Chaque part est arrondie au franc supérieur et payée en plus du montant : le groupe est crédité du montant complet. Les taux peuvent
          évoluer ; les frais applicables sont toujours affichés avant la confirmation d&apos;un dépôt, et un changement intervenu entre
          l&apos;affichage et la confirmation vous est signalé avant tout paiement.
        </p>
        <p>
          Un retrait ne coûte rien au membre : la commission du service de paiement est prise sur la provision de retrait du groupe. Un retrait
          est refusé si cette provision ne la couvre pas.
        </p>
      </>
    ),
  },
  {
    id: "tontines",
    title: "Règles propres aux tontines",
    body: (
      <ul>
        <li>Le montant et la périodicité de la cotisation sont fixés par le créateur et ne changent plus dès le premier dépôt reçu.</li>
        <li>
          L&apos;ordre des bénéficiaires est défini par le créateur, généré par Yua puis validé, ou tiré au sort à chaque tour. Il est visible
          de tous et figé dès que l&apos;argent du premier tour est réuni.
        </li>
        <li>Le tour suivant s&apos;ouvre une fois l&apos;argent du tour en cours réuni.</li>
        <li>
          Seul le bénéficiaire d&apos;un tour retire l&apos;argent de ce tour, quand toutes les cotisations du tour sont validées et que son
          échéance est atteinte. Seule exception : le créateur retire le tour d&apos;un participant désactivé pendant son tour.
        </li>
        <li>Les adhésions ferment au premier retrait réussi. La tontine prend fin au versement du dernier tour.</li>
      </ul>
    ),
  },
  {
    id: "services-paiement",
    title: "Services de paiement",
    body: (
      <>
        <p>
          Les paiements passent par des services de paiement mobile (Wave aujourd&apos;hui ; Orange Money, MTN MoMo et Moov Money annoncés).
          Leur utilisation est soumise à leurs propres conditions. La disponibilité d&apos;un service peut être suspendue, dans un sens ou dans
          l&apos;autre, notamment pour maintenance ou lorsque sa réserve ne permet plus de verser.
        </p>
        <p>
          Yua n&apos;est pas responsable d&apos;une indisponibilité ou d&apos;une erreur d&apos;un service de paiement, mais vérifie auprès de
          lui l&apos;issue de chaque opération et peut régulariser une opération restée sans réponse, après contrôle et avec un motif tracé.
        </p>
      </>
    ),
  },
  {
    id: "operations-incidents",
    title: "Opérations en attente, échouées ou contestées",
    body: (
      <>
        <p>Chaque opération affiche son statut dans le journal du groupe et dans son détail :</p>
        <ul>
          <li>
            <strong>Validé</strong> : le service de paiement a confirmé l&apos;opération ; le solde du groupe est à jour.
          </li>
          <li>
            <strong>En cours</strong> : l&apos;issue n&apos;est pas encore connue. La confirmation prend en général quelques minutes. Yua
            interroge lui-même le service de paiement et met l&apos;opération à jour : ne payez pas une seconde fois.
          </li>
          <li>
            <strong>Échec</strong> : l&apos;opération n&apos;a pas abouti. Un dépôt échoué ne crédite rien et ne donne lieu à aucuns frais ;
            vous pouvez le refaire, avec le même service ou un autre.
          </li>
          <li>
            <strong>En attente de validation</strong> : retrait du trésorier soumis au président, qui l&apos;accepte ou le refuse dans les 24
            heures ; refusée (« Refusée ») ou sans réponse (« Expirée »), la demande rend son montant au solde du groupe.
          </li>
          <li>
            <strong>Annulé</strong> : opération close par le support après vérification auprès du service de paiement.
          </li>
        </ul>
        <p>Contactez le support (voir « Support et réclamations ») si :</p>
        <ul>
          <li>un dépôt ou un retrait reste « En cours » plus de 24 heures ;</li>
          <li>votre compte de paiement a été débité alors que le dépôt est en échec ou n&apos;apparaît pas ;</li>
          <li>un retrait est « Validé » mais le destinataire n&apos;a rien reçu ;</li>
          <li>vous ne reconnaissez pas une opération faite en votre nom ou dans votre groupe.</li>
        </ul>
        <p>
          Le support vérifie l&apos;issue réelle auprès du service de paiement. Si le paiement est confirmé, l&apos;opération est validée et le
          groupe crédité ; si le service confirme qu&apos;aucun paiement n&apos;a eu lieu, l&apos;opération est annulée. Yua ne modifie jamais
          une opération sur simple déclaration : la décision suit la réponse du service de paiement. Chaque régularisation est faite une seule
          fois, avec un motif, et reste tracée.
        </p>
        <p>
          Un différend entre membres d&apos;un groupe (montant dû, retrait jugé abusif, ordre des tours…) se règle entre eux : le journal du
          groupe fait foi des opérations enregistrées, et Yua les communique aux autorités qui les demandent dans un cadre légal.
        </p>
      </>
    ),
  },
  {
    id: "support",
    title: "Support et réclamations",
    body: (
      <>
        <p>Pour contacter le support :</p>
        <ul>
          <li>dans l&apos;application, Menu → Nous écrire, par le formulaire ou sur WhatsApp ;</li>
          <li>
            par courriel à <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> ou par téléphone au{" "}
            <a href={`tel:${site.supportPhone}`}>{site.supportPhoneLabel}</a>.
          </li>
        </ul>
        <p>
          Chaque demande reçoit une référence de la forme SUP-XXXXXX : aussitôt par le formulaire, ou dès son enregistrement par le support
          pour une demande reçue sur WhatsApp, par téléphone ou par courriel. Rappelez-la dans vos échanges.
        </p>
        <p>
          <strong>Délais.</strong> Une réclamation sur une opération doit être faite dans les 30 jours qui suivent sa date : au-delà, sa
          vérification auprès du service de paiement peut ne plus être possible. Le support vous répond sous 3 jours ouvrés ; quand la
          réponse dépend du service de paiement, il vous tient informé jusqu&apos;à la décision. La perte de votre téléphone ou une utilisation
          suspecte de votre compte se signalent sans attendre.
        </p>
        <p>
          <strong>Éléments à fournir.</strong> Pour qu&apos;une réclamation puisse être vérifiée, indiquez :
        </p>
        <ul>
          <li>la référence de l&apos;opération (TX-…), visible dans son détail ;</li>
          <li>le nom du groupe, la date et l&apos;heure, le montant ;</li>
          <li>le numéro de téléphone qui a payé ou qui devait recevoir l&apos;argent ;</li>
          <li>
            le reçu ou le SMS du service de paiement, avec son identifiant de transaction ; joignez-en la capture d&apos;écran (3 au plus) au
            formulaire, ou envoyez-la sur WhatsApp.
          </li>
        </ul>
        <p>
          Le support ne vous demandera jamais votre code PIN, un code reçu par SMS ni le code secret de votre compte de paiement : ne les
          communiquez à personne.
        </p>
      </>
    ),
  },
  {
    id: "usage",
    title: "Usage acceptable",
    body: (
      <>
        <p>Vous vous engagez à ne pas utiliser Yua :</p>
        <ul>
          <li>pour une activité illégale, notamment le blanchiment d&apos;argent ou le financement d&apos;activités illicites ;</li>
          <li>pour tromper les membres d&apos;un groupe ou vous faire passer pour une autre personne ;</li>
          <li>pour perturber le service ou tenter d&apos;accéder aux données d&apos;autrui.</li>
        </ul>
        <p>
          En cas de manquement, d&apos;usage frauduleux ou à la demande d&apos;une autorité, Yua peut désactiver un compte. Un compte désactivé ne
          peut plus se connecter ; il peut être réactivé après vérification. À la suite d&apos;une réclamation, le support Yua peut remplacer le
          président d&apos;une organisation ou le créateur d&apos;une tontine ; ce changement est tracé et annoncé aux membres.
        </p>
      </>
    ),
  },
  {
    id: "suppression",
    title: "Suppression du compte",
    body: (
      <>
        <p>
          Vous pouvez demander la suppression de votre compte depuis l&apos;application (Compte → Demander la suppression de mon compte). Elle
          est refusée tant que vous présidez une organisation, participez à une tontine en cours ou êtes l&apos;auteur ou le bénéficiaire
          d&apos;une transaction en cours.
        </p>
        <p>
          La suppression anonymise votre compte : votre nom est remplacé par « Compte supprimé » et votre numéro est libéré. Les opérations
          passées restent dans l&apos;historique des groupes, pour la traçabilité due aux autres membres.
        </p>
      </>
    ),
  },
  {
    id: "responsabilite",
    title: "Disponibilité et responsabilité",
    body: (
      <p>
        Yua s&apos;efforce de rendre le service disponible en continu, sans pouvoir le garantir : maintenances, coupures de réseau ou incidents
        des services de paiement peuvent l&apos;interrompre. Hors connexion, l&apos;application affiche les dernières données reçues, en lecture
        seule. Yua ne répond pas des décisions prises par les membres d&apos;un groupe ni des engagements qu&apos;ils prennent entre eux, ni
        d&apos;une perte due à un numéro ou à un bénéficiaire mal saisi, à la communication de votre code PIN ou d&apos;un code reçu par SMS, ou
        à une opération signalée après le délai de réclamation.
      </p>
    ),
  },
  {
    id: "donnees",
    title: "Données personnelles",
    body: (
      <p>
        Le traitement de vos données est décrit dans la <Link href="/fr/privacy">politique de confidentialité</Link>.
      </p>
    ),
  },
  {
    id: "modifications",
    title: "Modification des conditions",
    body: (
      <p>
        Ces conditions peuvent évoluer. La date de dernière mise à jour figure en tête de page ; un changement important vous sera annoncé
        dans l&apos;application avant son entrée en vigueur. Continuer à utiliser Yua après cette date vaut acceptation.
      </p>
    ),
  },
  {
    id: "droit-applicable",
    title: "Droit applicable et contact",
    body: (
      <>
        <p>
          Ces conditions sont soumises au droit ivoirien. En cas de différend, une solution amiable sera recherchée avec le support avant toute
          action devant les juridictions compétentes d&apos;Abidjan.
        </p>
        <p>
          Contact : <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> · WhatsApp{" "}
          <a href={site.whatsAppUrl} target="_blank" rel="noopener noreferrer">
            {site.supportPhoneLabel}
          </a>
          .
        </p>
      </>
    ),
  },
];

const privacy: LegalSection[] = [
  {
    id: "responsable",
    title: "Responsable du traitement",
    body: (
      <>
        <p>
          Le responsable du traitement de vos données personnelles est <strong>{site.company.name}</strong>, société à responsabilité limitée au
          capital de {site.company.capital.fr}, immatriculée en Côte
          d&apos;Ivoire au Registre du commerce et du crédit mobilier (RCCM) sous le numéro {site.company.rccm}. Elle décide pourquoi et comment
          vos données sont utilisées, et répond de leur protection.
        </p>
        <p>
          {site.company.name} édite et exploite Yua sous sa marque {site.publisher}. Dans cette politique, « Yua » et « nous » désignent{" "}
          {site.company.name} lorsqu&apos;il s&apos;agit de l&apos;utilisation de vos données.
        </p>
        <p>
          Pour toute question ou pour exercer vos droits : <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> ou{" "}
          <a href={`tel:${site.supportPhone}`}>{site.supportPhoneLabel}</a>. Voir aussi les{" "}
          <Link href="/fr/mentions-legales">mentions légales</Link>.
        </p>
      </>
    ),
  },
  {
    id: "donnees",
    title: "Données collectées",
    body: (
      <>
        <ul>
          <li>
            <strong>Compte</strong> : numéro de téléphone ; nom et photo de profil si vous les ajoutez ; biographie facultative.
          </li>
          <li>
            <strong>Sécurité</strong> : une version protégée de votre code PIN, jamais le code lui-même. Votre empreinte digitale ou votre visage ne quittent jamais votre téléphone.
          </li>
          <li>
            <strong>Groupes</strong> : groupes, rôles, dates d&apos;adhésion, invitations envoyées et reçues.
          </li>
          <li>
            <strong>Opérations</strong> : montant, frais, date, motif, statut, bénéficiaire, service de paiement, numéro payeur ou destinataire
            et référence de l&apos;opérateur.
          </li>
          <li>
            <strong>Notifications</strong> : ce qui permet d&apos;envoyer les notifications sur votre téléphone.
          </li>
          <li>
            <strong>Support</strong> : le contenu de vos demandes et, pour un signalement de problème ou une réclamation, les captures d&apos;écran que vous joignez.
          </li>
          <li>
            <strong>Mesure et stabilité</strong> : statistiques d&apos;utilisation et rapports d&apos;erreur anonymes.
          </li>
        </ul>
        <p>Yua ne collecte ni pièce d&apos;identité, ni coordonnées bancaires, ni position géographique.</p>
      </>
    ),
  },
  {
    id: "contacts",
    title: "Vos contacts",
    body: (
      <p>
        Si vous l&apos;autorisez, l&apos;application lit les numéros de votre répertoire pour vous montrer lesquels ont un compte Yua et vous
        permettre de les inviter. Ces numéros servent uniquement à cette comparaison : ils ne sont ni conservés ni enregistrés. Vous pouvez aussi inviter en saisissant un numéro, sans donner accès à vos contacts.
      </p>
    ),
  },
  {
    id: "finalites",
    title: "Pourquoi nous les utilisons",
    body: (
      <ul>
        <li>Créer et sécuriser votre compte, vous connecter et confirmer vos opérations sensibles.</li>
        <li>Faire fonctionner vos groupes : journal, solde, cotisations, tours de tontine, retraits et leurs validations.</li>
        <li>Exécuter et vérifier les paiements auprès des services de paiement mobile.</li>
        <li>Vous prévenir d&apos;une opération, d&apos;une invitation ou de votre tour de tontine.</li>
        <li>Répondre à vos demandes au support et traiter les réclamations.</li>
        <li>Prévenir la fraude, assurer la traçabilité financière et respecter nos obligations légales.</li>
        <li>Corriger les plantages et améliorer l&apos;application.</li>
      </ul>
    ),
  },
  {
    id: "visibilite",
    title: "Qui voit quoi",
    body: (
      <ul>
        <li>
          Les membres d&apos;un groupe voient les opérations de ce groupe : auteur, bénéficiaire, montant, date, motif et statut, ainsi que le
          nom et la photo des membres.
        </li>
        <li>Un dépôt échoué n&apos;est visible que de son auteur.</li>
        <li>
          Le numéro vers lequel est versé un retrait d&apos;organisation n&apos;est visible que du président, du trésorier et de l&apos;auteur du
          retrait.
        </li>
        <li>Le détail du profil d&apos;un membre n&apos;est visible que des rôles habilités du groupe.</li>
        <li>
          Les administrateurs de Yua accèdent aux données nécessaires au support, à la supervision des opérations et à la lutte contre la
          fraude, selon leurs habilitations ; chacune de leurs actions est inscrite dans un journal d&apos;audit qui ne peut être modifié.
        </li>
      </ul>
    ),
  },
  {
    id: "partage",
    title: "Partage avec des tiers",
    body: (
      <>
        <p>Yua ne vend pas vos données et n&apos;affiche aucune publicité. Elles ne sont transmises qu&apos;aux prestataires nécessaires au service :</p>
        <ul>
          <li>les services de paiement mobile, pour exécuter et vérifier vos dépôts et retraits ;</li>
          <li>ChapChapSend, qui envoie par SMS les codes de confirmation : il reçoit votre numéro de téléphone et le code ;</li>
          <li>Google Firebase, pour les notifications, les statistiques d&apos;utilisation et les rapports de plantage ;</li>
          <li>YouTube, uniquement lorsque vous lancez un tutoriel vidéo.</li>
        </ul>
        <p>
          L&apos;identifiant publicitaire et la personnalisation publicitaire sont désactivés. Vos données peuvent aussi être communiquées à une
          autorité qui les demande légalement.
        </p>
      </>
    ),
  },
  {
    id: "conservation",
    title: "Durée de conservation",
    body: (
      <ul>
        <li>Les données du compte sont conservées tant que le compte existe.</li>
        <li>
          Les opérations financières et le journal d&apos;audit sont conservés durablement, y compris après le départ d&apos;un membre ou la
          suppression d&apos;un groupe : c&apos;est la garantie de traçabilité due aux autres membres.
        </li>
        <li>
          Les captures d&apos;écran jointes au support sont effacées 90 jours après la clôture de la demande, et aussitôt en cas de suppression du
          compte. Le texte de la demande et son historique sont conservés.
        </li>
        <li>Les codes de confirmation expirent au bout de 2 minutes et ne servent qu&apos;une fois.</li>
      </ul>
    ),
  },
  {
    id: "securite",
    title: "Sécurité",
    body: (
      <p>
        Vos échanges avec Yua sont protégés. Votre connexion est gardée en sécurité sur votre téléphone, les informations affichées hors
        connexion sont protégées par le téléphone, et votre code PIN n&apos;est jamais conservé tel quel. Voir aussi la page{" "}
        <Link href="/fr/securite">Confiance</Link>.
      </p>
    ),
  },
  {
    id: "droits",
    title: "Vos droits",
    body: (
      <>
        <p>Vous pouvez à tout moment :</p>
        <ul>
          <li>consulter et modifier votre nom, votre photo et votre numéro depuis la page Compte ;</li>
          <li>retirer l&apos;accès aux contacts ou aux notifications dans les réglages de votre téléphone ;</li>
          <li>demander une copie de vos données, leur rectification ou vous opposer à un traitement, en écrivant au support ;</li>
          <li>
            demander la suppression de votre compte (Compte → Demander la suppression de mon compte) : votre compte est anonymisé, vos
            opérations passées restent dans l&apos;historique des groupes sous le nom « Compte supprimé ».
          </li>
        </ul>
        <p>
          Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir l&apos;autorité de protection des données personnelles de Côte
          d&apos;Ivoire (ARTCI).
        </p>
      </>
    ),
  },
  {
    id: "site",
    title: "Ce site",
    body: (
      <p>
        Le site yua-app.io ne dépose aucun cookie de mesure ni de publicité. Les vidéos
        des tutoriels ne se chargent que lorsque vous les lancez.
      </p>
    ),
  },
  {
    id: "modifications",
    title: "Modifications",
    body: (
      <p>
        Cette politique peut évoluer avec l&apos;application. La date de dernière mise à jour figure en tête de page ; un changement important
        vous sera annoncé dans l&apos;application. Voir aussi les <Link href="/fr/terms">conditions générales d&apos;utilisation</Link>.
      </p>
    ),
  },
];

const legalNotice: LegalSection[] = [
  {
    id: "editeur",
    title: "Éditeur",
    body: (
      <>
        <p>
          Le site yua-app.io et l&apos;application mobile Yua sont édités et exploités par <strong>{site.company.name}</strong>, société à responsabilité limitée au
          capital de {site.company.capital.fr}, immatriculée en Côte d&apos;Ivoire au Registre du commerce et du crédit mobilier (RCCM) sous le numéro {site.company.rccm}.
        </p>
        <p>
          Yua est un produit de {site.publisher}, marque de {site.company.name} spécialisée dans l&apos;édition et la réalisation
          d&apos;applications et de solutions informatiques.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <ul>
        <li>
          Courriel : <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
        </li>
        <li>
          Téléphone : <a href={`tel:${site.supportPhone}`}>{site.supportPhoneLabel}</a>
        </li>
        <li>
          WhatsApp :{" "}
          <a href={site.whatsAppUrl} target="_blank" rel="noopener noreferrer">
            {site.supportPhoneLabel}
          </a>
        </li>
      </ul>
    ),
  },
  {
    id: "activite",
    title: "Nature du service",
    body: (
      <p>
        Yua est un outil de suivi et de transparence pour les tontines, mutuelles et associations. {site.company.name} n&apos;est ni une banque
        ni un établissement de crédit : les paiements sont exécutés par des services de paiement mobile tiers. Les règles d&apos;utilisation et
        les frais sont décrits dans les <Link href="/fr/terms">conditions générales d&apos;utilisation</Link>.
      </p>
    ),
  },
  {
    id: "propriete-intellectuelle",
    title: "Propriété intellectuelle",
    body: (
      <>
        <p>
          Sauf mention contraire, le nom et le logo Yua, la marque {site.publisher}, les textes, les visuels, les vidéos et les logiciels du site
          et de l&apos;application appartiennent à {site.company.name}. Toute reproduction, modification ou diffusion, totale ou partielle, sans
          son autorisation écrite est interdite, hors exceptions prévues par la loi.
        </p>
        <p>
          Les noms et logos des services de paiement, des boutiques d&apos;applications et des autres tiers cités restent la propriété de leurs
          titulaires.
        </p>
      </>
    ),
  },
  {
    id: "donnees",
    title: "Données personnelles",
    body: (
      <p>
        {site.company.name} est responsable du traitement des données personnelles des utilisateurs de Yua. Les données collectées, leur usage et
        vos droits sont décrits dans la <Link href="/fr/privacy">politique de confidentialité</Link>.
      </p>
    ),
  },
  {
    id: "liens",
    title: "Liens vers d'autres sites",
    body: (
      <p>
        Le site renvoie vers des services tiers (boutiques d&apos;applications, WhatsApp, YouTube). {site.company.name} ne maîtrise pas leur
        contenu et n&apos;en est pas responsable.
      </p>
    ),
  },
  {
    id: "droit-applicable",
    title: "Droit applicable",
    body: <p>Le site et ces mentions légales sont soumis au droit ivoirien.</p>,
  },
];

export const fr = {
  locale: "fr" as Locale,
  numberLocale: "fr-FR",
  meta: {
    title: "Yua app : tontine, mutuelle, association — Clair. Transparent. Fiable.",
    template: "%s · Yua",
    description:
      "Yua app, l'application pour gérer tontine, mutuelle et association : chaque membre voit l'argent du groupe en direct. Clair. Transparent. Fiable.",
    keywords: ["Yua", "Yua app", "application Yua", "application tontine", "tontine en ligne", "gestion de tontine", "mutuelle", "cotisation association", "épargne collective", "Mobile Money", "Côte d'Ivoire"],
    imageAlt: "L'application Yua sur un téléphone, avec les cotisations d'un groupe",
    ogLocale: "fr_CI",
    ogAlternateLocale: "en_US",
  },
  skipLink: "Aller au contenu",
  header: {
    home: "Yua, accueil",
    mainNav: "Navigation principale",
    mobileNav: "Navigation mobile",
    openMenu: "Ouvrir le menu",
    download: "Télécharger l'app",
    language: "Langue",
  },
  nav,
  footer: {
    columns: [
      {
        title: "Produit",
        links: [
          { href: "/#fonctionnalites", label: "Fonctionnalités" },
          { href: "/#tarifs", label: "Tarifs" },
          { href: "/securite", label: "Confiance" },
          { href: "/#telecharger", label: "Télécharger l'app" },
        ],
      },
      {
        title: "Légal",
        links: [
          { href: "/terms", label: "Conditions générales d'utilisation" },
          { href: "/privacy", label: "Politique de confidentialité" },
          { href: "/mentions-legales", label: "Mentions légales" },
        ],
      },
      {
        title: "Support",
        links: [
          { href: "/aide", label: "Centre d'aide" },
          { href: "/tutoriels", label: "Tutoriels vidéo" },
          { href: "/blog", label: "Blog" },
          { href: "/a-propos", label: "À propos & contact" },
        ],
      },
    ],
    rights: `Une marque de ${site.company.name}. Tous droits réservés.`,
    tagline: "Clair. Transparent. Fiable.",
  },
  status: { success: "Validé", pending: "En cours", failed: "Échec" },
  stores: { appStore: "Télécharger sur", googlePlay: "Disponible sur" },
  download: {
    metaTitle: "Télécharger Yua app sur Android et iPhone",
    metaDescription:
      "Téléchargez gratuitement l'application Yua sur Google Play et l'App Store : gérez votre tontine, votre mutuelle ou votre association depuis votre téléphone.",
    tag: "Yua sur votre téléphone",
    title: "Téléchargez Yua sur votre téléphone",
    intro: "Scannez ce code avec l'appareil photo de votre téléphone, ou choisissez votre boutique.",
    qrLabel: "Code QR pour télécharger Yua",
  },
  notFound: {
    title: "Page introuvable.",
    text: "Cette adresse ne mène à aucune page de Yua.",
    home: "Retour à l'accueil",
  },
  home: {
    hero: {
      tag: "Clair. Transparent. Fiable.",
      title: "L'argent du groupe, visible de tous.",
      text: "Fini le cahier, les captures d'écran et les « tu as payé ? ». Avec Yua, chaque cotisation et chaque retrait de votre tontine, mutuelle ou association s'affiche en direct, comme un message.",
      download: "Télécharger l'app",
      discover: "Découvrir Yua",
      sms: "Inscription en un SMS",
      mobileMoney: "Opération par Mobile Money",
    },
    phone: {
      group: "Mutuelle Espoir",
      initials: "ME",
      kind: "24 membres",
      live: "En direct",
      balanceLabel: "Solde du groupe",
      balance: "1 245 000 FCFA",
      balanceNote: "Visible de tous les membres",
      today: "Aujourd'hui",
      member: "Aïcha Traoré",
      contribution: "+10 000 FCFA",
      memberDetails: "Cotisation périodique",
      treasurer: "Koffi Yao · Trésorier",
      expense: "−75 000 FCFA",
      expenseDetails: "Dépense · Aide maladie",
      you: "Vous",
      myDetails: "Cotisation périodique",
      pay: "Payer ma cotisation",
    },
    fees: {
      eyebrow: "Tarifs",
      title: "Gratuit pour commencer. Clair ensuite.",
      text: "Créer votre compte et votre groupe ne coûte rien, et il n'y a pas d'abonnement. Une petite contribution s'ajoute seulement quand vous cotisez, affichée avant de payer : votre groupe reçoit toujours le montant complet.",
      withdrawalsEyebrow: "Retraits",
      withdrawalsTitle: "Retirer ne coûte rien",
      withdrawalsText: "Le groupe retire exactement le montant demandé, sans frais en plus : la commission du service de paiement est déjà couverte.",
      statusesEyebrow: "En direct",
      statusesTitle: "Vous savez où en est votre argent",
      statusesText: "Chaque paiement affiche son état en temps réel, et tout le groupe le voit.",
    },
    simulator,
    features: {
      eyebrow: "Pourquoi Yua",
      title: "La rigueur d'un registre, la simplicité d'une messagerie.",
      items: [
        {
          title: "Tout le monde voit tout",
          text: "Chaque cotisation et chaque retrait apparaît dans le groupe, en direct, comme un message : qui, combien, quand et pourquoi.",
        },
        {
          title: "Des tontines sans disputes",
          text: "L'ordre des tours est connu de tous, et la cagnotte va à la bonne personne, au bon moment.",
        },
        {
          title: "Un bureau bien organisé",
          text: "Président, secrétaire, trésorier : dans votre mutuelle ou votre association, chacun a son rôle, et les membres suivent les comptes sans attendre la réunion.",
        },
        {
          title: "Le président garde la main",
          text: "Il fixe les règles du trésorier : au-delà du montant choisi, un retrait attend son feu vert.",
        },
        {
          title: "Simple comme un SMS",
          text: "Pas de mot de passe : votre numéro suffit. Un code PIN ou votre empreinte, et vous êtes dans l'app.",
        },
        {
          title: "Votre groupe prêt en quelques minutes",
          text: "Invitez vos contacts, un numéro, ou partagez un lien : vos membres vous rejoignent en un geste.",
        },
      ] satisfies TextItem[],
      extras: [
        "Tout votre historique retrouvé en un instant.",
        "Une notification à chaque cotisation, retrait et tour de tontine.",
        "Vos groupes consultables même sans réseau.",
      ],
    },
    steps: {
      eyebrow: "Comment ça marche",
      title: "Trois étapes, et le groupe est en route.",
      items: [
        { title: "Créez votre compte", text: "Votre numéro, un code reçu par SMS : c'est parti." },
        { title: "Créez ou rejoignez un groupe", text: "Tontine, mutuelle ou association : invitez vos membres en quelques secondes." },
        { title: "Cotisez et suivez tout", text: "Payez par Mobile Money et voyez le solde du groupe bouger en direct." },
      ] satisfies TextItem[],
      helpPrefix: "Besoin d'un coup de main ?",
      helpLink: "Regardez les tutoriels vidéo",
    },
    cases: {
      eyebrow: "Pour qui ?",
      title: "Pensé pour chaque collectif.",
      items: [
        {
          title: "Tontines",
          text: "Chacun voit qui a cotisé, et chaque tour arrive à son heure. La cagnotte va à celui dont c'est le tour.",
        },
        {
          title: "Mutuelles",
          text: "Cotisations régulières ou exceptionnelles, suivies membre par membre : fini les relances gênantes.",
        },
        {
          title: "Associations",
          text: "Adhésions, participations et dépenses : le bureau gère, les membres voient où va chaque franc.",
        },
      ] satisfies TextItem[],
      securityLink: "Pourquoi vous pouvez compter sur Yua",
    },
    download: {
      title: "Prêt à lancer votre groupe ?",
      text: "Yua est disponible sur iPhone et Android. Créez votre tontine, votre mutuelle ou votre association en quelques minutes, et invitez vos membres.",
      questionEyebrow: "Une question avant de commencer ?",
      questionTitle: "L'équipe Yua vous répond.",
      contact: "Nous contacter",
    },
  },
  security: {
    metaTitle: "Confiance : une tontine transparente avec Yua",
    metaDescription:
      "Chaque cotisation visible de tous, des retraits sous contrôle, un accès simple et protégé : pourquoi votre tontine ou association peut compter sur Yua app.",
    tag: "Confiance",
    title: "Tout le monde voit. Personne ne doute.",
    intro: "Avec Yua, chaque franc du groupe a un nom, une date et une raison, sous les yeux de tous les membres.",
    traceEyebrow: "01 · Transparence",
    traceTitle: "Tout se voit, rien ne se perd.",
    journalTitle: "Un historique qui reste",
    journalText:
      "Chaque cotisation et chaque retrait reste dans le groupe, au nom de son auteur. Même quand un membre s'en va, son historique demeure.",
    withdrawalsTitle: "Des retraits sous contrôle",
    withdrawalsText:
      "Dans une mutuelle ou une association, seuls le président et le trésorier retirent. Au-delà du montant que vous fixez, le président donne son feu vert.",
    requestLabel: "Demande du trésorier",
    requestStatus: "En attente de validation",
    approvalLabel: "Validation du président",
    approvalStatus: "Validée",
    rightsTitle: "Chacun à sa place",
    rightsText:
      "Chaque membre agit selon son rôle dans le groupe. Dans une tontine, la cagnotte ne va qu'au bénéficiaire du tour, quand son tour arrive.",
    statusesTitle: "Votre argent, suivi en direct",
    statusesText: "Validé ou en cours : chaque paiement affiche son état en temps réel, pour vous comme pour tout le groupe.",
    accountEyebrow: "02 · Simplicité",
    accountTitle: "Protégé, sans complication.",
    accountText: "Rien à retenir : votre numéro, un code PIN et, si vous le voulez, votre empreinte ou votre visage.",
    pinNote: "Votre code PIN reste secret : même Yua ne le connaît pas.",
    protections: [
      {
        title: "Connexion par SMS",
        text: "Un code arrive sur votre téléphone, et vous voilà connecté. Pas de mot de passe à oublier.",
      },
      {
        title: "Un code PIN rien qu'à vous",
        text: "Il ouvre l'application et confirme vos retraits.",
      },
      {
        title: "Empreinte ou Face ID",
        text: "Ouvrez Yua d'un geste. Votre empreinte et votre visage restent sur votre téléphone.",
      },
    ] satisfies TextItem[],
    alertEyebrow: "Une question ?",
    alertTitle: "Une équipe à votre écoute.",
    alertText: "Écrivez-nous depuis l'application, sur WhatsApp ou par courriel : nous vous répondons.",
    contactSupport: "Nous contacter",
    dataCommitments: "Nos engagements sur vos données",
  },
  tutorials: {
    metaTitle: "Tutoriels vidéo : bien utiliser Yua app",
    metaDescription:
      "Des vidéos courtes pour bien utiliser l'application Yua et mieux gérer l'argent du groupe : tontines, Mobile Money, trésorerie d'une association.",
    tag: "Tutoriels vidéo",
    title: "Apprendre en quelques minutes.",
    intro:
      "Des vidéos pour bien démarrer et mieux gérer l'argent de votre groupe. Vous les retrouvez aussi dans l'application, depuis le menu « Tutoriels ».",
    emptyTitle: "Aucun tutoriel pour le moment.",
    emptyPrefix: "Revenez bientôt, ou consultez le",
    emptyLink: "centre d'aide",
    play: "Lire le tutoriel :",
    openInYouTube: "Ouvrir dans YouTube",
    details: "Lire les détails",
    close: "Fermer",
    replay: "Revoir la vidéo",
    os: { android: "Android", ios: "iOS" },
  },
  blog: {
    metaTitle: "Blog Yua : tontine, mutuelle, association et épargne",
    metaDescription:
      "Guides et conseils de Yua app pour réussir votre tontine, gérer les cotisations d'une association, créer une mutuelle et épargner à plusieurs.",
    keywords: ["blog Yua", "Yua app", "guide tontine", "conseils association", "mutuelle d'entraide", "épargne collective", "Mobile Money"],
    tag: "Le blog de Yua",
    title: "Blog",
    heading: "Tontine, association : l'argent du groupe, sans prise de tête.",
    intro: "Tontine, mutuelle, association, épargne à plusieurs : des guides concrets pour bien démarrer, garder la confiance et avancer ensemble.",
    home: "Accueil",
    breadcrumb: "Fil d'Ariane",
    author: "L'équipe Yua",
    updated: "mis à jour le",
    minutes: "min de lecture",
    takeaways: "L'essentiel",
    toc: "Dans cet article",
    faq: "Questions fréquentes",
    related: "À lire ensuite",
    ctaTitle: "Passez de la lecture à l'action.",
    ctaText: "Créez votre tontine, votre mutuelle ou votre association sur Yua app en quelques minutes. C'est gratuit pour commencer.",
    homeEyebrow: "Le blog",
    homeTitle: "Bien gérer l'argent à plusieurs.",
    homeLink: "Voir tous les articles",
  },
  help: {
    metaTitle: "Centre d'aide : tontine, cotisation, retrait",
    metaDescription:
      "Réponses aux questions fréquentes sur Yua app : compte, cotisations, retraits, tontines, mutuelles et associations. Une équipe vous répond aussi sur WhatsApp.",
    tag: "Centre d'aide",
    title: "Comment pouvons-nous vous aider ?",
    intro: "Tout ce qu'il faut savoir pour gérer vos tontines, mutuelles et associations avec Yua.",
    themes: "Thèmes",
    questions: "questions",
    faqEyebrow: "Questions fréquentes",
    faqTitle: "Des réponses rapides et concrètes.",
    searchLabel: "Rechercher une question",
    searchPlaceholder: "Rechercher : cotisation, retrait, code PIN, tontine…",
    searchEmpty: "Aucune question ne correspond. Essayez un autre mot, ou écrivez-nous.",
    categories: faq,
    supportBadge: "Une vraie équipe",
    supportTitle: "Vous n'avez pas trouvé votre réponse ?",
    supportText: "Écrivez-nous depuis l'application (Menu → Nous écrire), sur WhatsApp ou par courriel : nous vous répondons.",
    whatsapp: "Écrire sur WhatsApp",
  },
  about: {
    metaTitle: "À propos de Yua, l'app des tontines",
    metaDescription:
      "La mission de Yua app, conçue en Côte d'Ivoire : rendre l'argent des tontines, mutuelles et associations visible de tous. Clair. Transparent. Fiable.",
    tag: "Notre mission",
    title: "Rendre l'argent du groupe visible de tous.",
    intro: "Yua réunit la rigueur d'un registre et la simplicité d'une messagerie pour les tontines, les mutuelles et les associations.",
    whyEyebrow: "Pourquoi Yua",
    whyTitle: "Fini le cahier, les captures d'écran et les doutes.",
    whyText1:
      "Depuis toujours, nos tontines, mutuelles et associations reposent sur la confiance : un cahier tenu par le trésorier, des captures d'écran de paiements partagées sur WhatsApp, des comptes refaits en réunion.",
    whyText2:
      "Yua garde cette confiance et lui donne un registre : chaque cotisation, chaque retrait et chaque tour de tontine s'affiche dans le groupe, en temps réel, comme une conversation. Chacun voit, personne ne doute.",
    whyNote: "Chaque membre suit la cagnotte et les échéances depuis son téléphone.",
    madeBy: `Un produit de ${site.publisher}, conçu en Côte d'Ivoire pour les collectifs d'épargne d'Afrique de l'Ouest.`,
    valuesEyebrow: "Nos piliers",
    valuesTitle: "Clair. Transparent. Fiable.",
    values: [
      {
        title: "Clair",
        text: "Un solde, un historique, une contribution affichée avant de payer : tout se comprend d'un coup d'œil.",
        tag: "Zéro surprise",
      },
      {
        title: "Transparent",
        text: "Chaque membre voit chaque mouvement du groupe : qui, combien, quand et pourquoi.",
        tag: "Tout se voit",
      },
      {
        title: "Fiable",
        text: "Chaque opération reste dans l'historique, et la cagnotte va à la bonne personne, au bon moment.",
        tag: "Rien ne se perd",
      },
    ],
    contactEyebrow: "Parlons-nous",
    contactTitle: "Contact.",
    inAppEyebrow: "Depuis l'application",
    inAppTitle: "Le plus simple : écrire depuis Yua.",
    inAppItems: [
      { path: "Menu → Nous écrire", text: "une question ou une réclamation, sur WhatsApp ou par le formulaire, captures d'écran à l'appui." },
      { path: "Menu → Envoyer des commentaires", text: "une idée ou une remarque, captures d'écran à l'appui." },
    ],
    colon: " : ",
    inAppNote: "Chaque message reçoit une réponse de l'équipe Yua.",
    channels: { whatsapp: "WhatsApp", phone: "Téléphone", email: "Courriel", website: "Site" },
  },
  legal: {
    tag: "Document légal",
    updated: "Dernière mise à jour : 28 décembre 2026",
    toc: "Sommaire",
  },
  terms: {
    metaTitle: "Conditions générales d'utilisation",
    metaDescription: "Les règles d'utilisation de Yua : compte, groupes, cotisations, retraits, frais, tontines et responsabilités.",
    title: "Conditions générales d'utilisation",
    intro: "Les règles qui encadrent l'utilisation de Yua par les membres des tontines, mutuelles et associations.",
    sections: terms,
  },
  privacy: {
    metaTitle: "Politique de confidentialité",
    metaDescription: "Les données que Yua collecte, pourquoi, combien de temps elles sont conservées, et vos droits.",
    title: "Politique de confidentialité",
    intro: "Ce que Yua sait de vous, pourquoi, avec qui c'est partagé, combien de temps c'est gardé, et comment exercer vos droits.",
    sections: privacy,
  },
  legalNotice: {
    metaTitle: "Mentions légales",
    metaDescription: `L'éditeur de Yua, ${site.company.name}, ses coordonnées et les règles de propriété intellectuelle.`,
    title: "Mentions légales",
    intro: "Qui édite et exploite Yua, et comment nous joindre.",
    sections: legalNotice,
  },
};

export type Dictionary = typeof fr;
