# CLAUDE.md / AGENTS.md — site de présentation (`apps/web`)

Site public de Yua (`https://yua-app.io`), construit à partir des maquettes de `yua_app_landing_page/` (référence visuelle
seulement : leurs textes ne décrivent pas Yua). Tout texte du site doit refléter le fonctionnement réel de l'application
(`CLAUDE.md` racine, `docs/`) : ne jamais annoncer d'agrément, de chiffres d'utilisateurs, de témoignages, d'export PDF, de
virement bancaire ni de devise étrangère, qui n'existent pas.

## Commandes (depuis `apps/web`)

```bash
npm run dev     # serveur de développement sur le port 3001 (le backend occupe le 3000)
npm run build   # compilation de production, vérification TypeScript comprise
npm start       # sert la compilation sur le port 3001
npm run lint    # ESLint
```

`YUA_API_BASE_URL` (défaut `http://localhost:3000`) désigne l'API lue par la page Tutoriels ; voir `.env.example`.

La CI (job `web` de `.github/workflows/ci.yml`) lance `npm ci`, `npm run lint` et `npm run build` sans backend : la page
Tutoriels se construit alors avec une liste vide, ce qui ne fait pas échouer le build.

## Pages et langues

Site bilingue, français et anglais : chaque page existe sous `/fr/…` et `/en/…` (`app/[lang]/`, mise en page racine comprise,
les deux langues prérendues). `proxy.ts` redirige toute adresse sans langue — `/`, `/aide`, et `/terms` ou `/privacy` ouverts
par l'application — vers la langue du navigateur (`Accept-Language`, `fr-CI`, `en-US`… comptent), le français si le navigateur
ne demande ni l'un ni l'autre, comme les tutoriels du serveur. Aucun choix n'est retenu (ni cookie ni stockage) : le sélecteur
FR / EN de l'en-tête ouvre seulement la même page dans l'autre langue. Les adresses restent les mêmes dans les deux langues
(`/en/securite`).

| Route | Contenu |
|---|---|
| `/[lang]` | accueil : aperçu du journal façon messagerie, fonctionnalités (`#fonctionnalites`), cas d'usage, étapes, tarifs avec le simulateur de cotisation (`#tarifs`), téléchargement (`#telecharger`) |
| `/[lang]/securite` | page « Confiance » (« Trust ») : transparence, retraits sous contrôle, accès simple (code PIN, empreinte) |
| `/[lang]/tutoriels` | tutoriels vidéo YouTube de `US-INFRA-17` : `GET /api/v1/content/tutorials` dans la langue de la page, sans `os` : **toutes** les vidéos, titre suivi de « (Android) » ou « (iOS) » (`displayTitle`), un clic sur la carte ouvre une fenêtre presque plein écran (`<dialog>`) avec la vidéo en grand, la description et les détails (`_components/tutorial-details.tsx` : paragraphes, gras `**…**`, listes « 1. » et « • », mêmes règles que les applications ; décisions du 2026-12-21) (mis en cache une heure par langue, liste vide si le serveur est injoignable), lecteur `youtube-nocookie.com` chargé à l'ouverture de la fenêtre, retiré à la fermeture et juste avant la fin de la vidéo, remplacé par un écran Yua (« Revoir la vidéo », « Fermer ») pour ne pas montrer les suggestions de YouTube (`_components/tutorial-player.tsx`) |
| `/[lang]/blog`, `/[lang]/blog/<article>` | blog : liste des articles et article (accroche, tags, essentiel, sommaire, FAQ, appel à télécharger, articles liés) ; flux `/[lang]/blog/rss.xml` ; voir « Blog et référencement » |
| `/[lang]/aide` | centre d'aide : thèmes, FAQ avec recherche sans accents, contacts du support |
| `/[lang]/a-propos` | mission, valeurs, contact (`#contact`) |
| `/[lang]/terms`, `/[lang]/privacy` | CGU et politique de confidentialité ; à faire valider par un juriste |
| `/[lang]/mentions-legales` | mentions légales (« Legal notice ») : éditeur, contact, propriété intellectuelle, sans nommer l'hébergeur (décision du 2026-12-27) ; à faire valider par un juriste |

Adresse inconnue → page introuvable de la langue (`app/[lang]/[...rest]` et `not-found.tsx`).

## Ton éditorial

Le site vend l'application : il parle en commercial, pas en documentation. Slogan : « Clair. Transparent. Fiable. »
(« Clear. Transparent. Reliable. »), repris dans l'accroche de l'accueil, le titre du site, le pied de page et les valeurs.

- Mettre en avant les bénéfices (tout le monde voit tout, la cagnotte va à la bonne personne, fini le cahier) plutôt que les
  mécanismes ; aucun terme technique (algorithme de chiffrement, durée de validité d'un code, nombre d'essais, « provision »,
  « échéance », « seuil », « habilitation »…).
- Frais : abordés en douceur et toujours vrais — « gratuit pour commencer », « petite contribution » : 1 % de « frais du
  service de paiement » (Wave, MTN, OM ou Moov) et 0,5 % de « frais de l'opération » (libellés du 2026-12-27, jamais « frais de
  service » ni « retraits du groupe couverts »), affichée avant de payer, groupe crédité du montant complet. Pas de « Frais »
  dans la navigation (« Tarifs »), pas de lien vers le simulateur depuis l'accroche.
- Sécurité : par petites touches rassurantes (simple, protégé, rien à retenir), jamais d'alerte ni de scénario d'incident
  (compte suspect, opération échouée, suspension) sur les pages de présentation ; la page `/securite` s'intitule « Confiance ».
- Les détails précis (limites de montant, délais, conditions de suppression) restent dans la FAQ, dits simplement, et dans
  les CGU et la politique de confidentialité, qui gardent un ton juridique exact.

## Traductions

- Tout le texte est dans `app/_i18n/fr.tsx` et `app/_i18n/en.tsx` (FAQ et textes légaux compris) ; `en.tsx` est typé
  `Dictionary` (= forme de `fr.tsx`) : une clé oubliée casse la compilation. Toute modification de texte se fait dans les deux.
- Les pages et composants serveur lisent `getDictionary()` / `getLocale()` (`app/_i18n/dictionaries.ts`, langue tirée de
  `next/root-params`) ; les composants client reçoivent leurs chaînes en props (jamais de fonction).
- Liens internes : `localizedHref(locale, "/aide")` ; dans les textes légaux, adresse déjà préfixée (`/fr/privacy`).
- L'anglais reprend les termes de l'application traduite (`values/strings.xml`, `en.lproj`) : « Withdraw the pot »,
  « Credited to the group », « Total paid », statuts « Confirmed / In progress / Failed » (en français « Validé / En cours /
  Échec », comme `values-fr`).
- Montants : `formatFcfa(montant, dict.numberLocale)` (« 50 000 FCFA » / « 50,000 FCFA ») ; le simulateur accepte aussi
  « 50,000 ».

## Blog et référencement (SEO)

- Un article = une adresse dans `app/_lib/blog.ts` (dates réelles, articles liés), ses textes dans `app/_i18n/blog/fr.ts` **et** `en.ts` (type `ArticleText` : titre, accroche, tags, mots-clés, sections, FAQ, appel à l'action), une illustration sans texte `public/blog/<adresse>.jpg` (1600 × 840). Un oubli de texte casse la compilation. Mêmes règles éditoriales que le reste du site : rien que l'application ne fasse.
- Un article vise une recherche précise, présente dans `metaTitle`, le titre, l'adresse et un intertitre ; « Yua », « Yua app » et « application Yua » sont cités naturellement, jamais empilés. Pas deux articles sur la même recherche.
- `metaTitle` : 55 caractères environ ; `description` : 160 au plus. `updated` ne change que si le contenu change vraiment.
- Toute page passe par `pageMetadata` (adresse canonique, `hreflang`, aperçu de partage) et s'ajoute à `app/sitemap.ts`. `site.url` porte `www`, car `yua-app.io` y redirige.
- Données structurées dans `app/_lib/structured-data.ts` : seulement ce que la page montre, jamais de note ni d'avis inventé.
- `proxy.ts` renvoie un vrai 404 pour un article inconnu (la page prérendue répondrait 200). `next/root-params` n'existe pas dans les Route Handlers : `dictionaryOf(lang)` et `articlesOf(lang)`.
- `GOOGLE_SITE_VERIFICATION` (facultatif) : code de la Search Console, lu à la compilation.

## Conventions

- Next.js 16 avec `cacheComponents` : jamais de `new Date()` ni de lecture réseau hors d'une fonction `"use cache"` (voir
  `copyrightYear` du pied de page et `getTutorials`). Lire `node_modules/next/dist/docs/` avant d'écrire du code Next.
- Dossiers privés `app/_components` (composants) et `app/_lib` (données et calculs) ; composants client seulement pour
  l'interactif (simulateur, recherche de la FAQ, lecteur vidéo).
- Identité légale (décision du 2026-12-28) : Yua est un produit de « The Labyrinth » (`site.publisher`), marque de la société
  Kwesi SARL, au capital de 1 000 000 F CFA (`site.company`, avec son numéro RCCM). Les CGU la présentent comme éditeur et exploitant, la politique de
  confidentialité comme responsable du traitement ; ne jamais écrire que The Labyrinth est l'entreprise.
- Coordonnées du support dans `app/_lib/site.ts` ; frais et limites de montant dans `app/_lib/fees.ts`, au calcul du
  serveur (chaque part arrondie au franc supérieur, taux par défaut 1 % + 0,5 %) — à tenir à jour si une règle change.
- Charte : jetons de couleur dans `app/globals.css` (`@theme`), jaune Soleil `#FFCC00` sur noir, vert réservé au statut
  « validé », motif africain de l'application (`public/brand/motif-afrique.svg`), icône `app/icon.svg` = logo jaune sur fond transparent (`yua.svg`).
- Thème clair et thème sombre, automatiques selon le réglage du système (`prefers-color-scheme`), sans bouton ni script :
  en sombre, `globals.css` redéfinit les jetons neutres (`canvas`, `card`, `line`, `text`, `muted`, `strong`, `sun-ink`…) aux
  teintes de `YuaDarkColors`. Surfaces en `bg-card` (jamais `bg-white`), texte fort et bordure active sur fond neutre en
  `strong` ; `ink` reste noir, pour le texte posé sur le jaune (tout bloc `bg-sun` porte `text-ink`) et les bandeaux noirs.
- Polices : MD Nichrome pour les titres (`font-display`), Poppins pour le texte (`font-sans`), toujours, fichiers de
  `app/fonts/` copiés de l'application. La version « Test » de MD Nichrome n'a ni accents ni `? ! ( )` : ces caractères
  retombent sur Poppins de même graisse (`--font-display`), jamais sur une police système. Remplacer les fichiers par la
  version complète sous licence dès qu'elle est disponible.
- Icônes : `lucide-react` (vérifier qu'un nom existe dans la version installée, certains ont été renommés).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Lien de partage `/app` et page `/telecharger` (lot 4)

`https://www.yua-app.io/app` est l'unique lien que les applications partagent. `proxy.ts` le traite avant la logique de langue : Android (`User-Agent` contenant `Android`) → Google Play avec `&referrer=utm_source%3Dyua_share`, iPhone/iPad/iPod → App Store, tout autre agent → `/<fr|en>/telecharger` (langue d'`Accept-Language`). Redirection 302, `Cache-Control: no-store`, `Vary: User-Agent, Accept-Language`. La règle de détection (`app/_lib/deviceOs.ts`) est la même que celle du backend (`deviceOs.ts`). La page `/<fr|en>/telecharger` affiche les deux boutiques et un code QR du lien de partage, généré côté serveur par `qrcode` (SVG) ; elle n'est pas dans la navigation.
