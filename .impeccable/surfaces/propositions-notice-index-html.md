---
version: 1
slug: "propositions-notice-index-html"
primary_target: "propositions/notice/index.html"
related_targets: []
---

# Surface brief : propositions/notice/index.html

- Scope : proposition de page d'accueil pour ludicogito.com (comparaison, ne remplace pas index.html).
- Mode : Persuade.
- Audience : visiteur venu de Google Play ou d'un lien, sur téléphone, pressé, qui vérifie que le développeur est sérieux et que l'appli ne le piste pas.
- Job : rassurer puis mener à « Devenir testeur », ou à la politique / au contact cherché.
- Proof : vraies icônes, vraies captures, fiches techniques vraies appli par appli (PRODUCT.md).
- Constraints : contenu repris de l'index racine (FR + EN via assets/langue.js), aucune ressource tierce, polices auto-hébergées dans propositions/notice/fonts/, « sans pub » jamais pour Tornade Urbaine, pas de prix, avis, chiffres de téléchargement ni liens Play. Build code-led, pas de génération d'images.
- Open decisions : aucune (direction choisie par l'utilisateur).

## Direction contract

- **THESIS:** la notice d'utilisation illustrée d'un petit appareil des années 70 : la gamme Ludi Cogito se présente comme un mode d'emploi honnête, avec sa vue éclatée numérotée et une fiche technique par appli qui dit noir sur blanc ce qu'elle fait et ce qu'elle ne fait pas. Refuse la page d'appli type (téléphone à côté du titre, grille de cartes icône+titre+texte).
- **OWN-WORLD:** couverture de notice en couleur imprimée franche qui occupe tout le premier écran (aplat saturé, deux ou trois encres d'impression offset, léger repérage décalé assumé), pages intérieures blanc papier offset froid (pas de crème), dessins au trait en couleur (vue éclatée, flèches de repère, numéros cerclés), tableaux de caractéristiques à filets, encadrés « Important » pour les engagements, numéros de figure. Typo : une grotesque de notice technique à caractère + chiffres tabulaires. Chaleur obligatoire : couleur de couverture, dessins à la main au trait, petites notes du développeur en marge.
- **STORY:** le visiteur ouvre la notice : couverture (titre, chapeau, « Devenir testeur »), vue éclatée où chaque pièce numérotée est une appli, fiches techniques (Fonction : une seule. Données collectées : aucune. Publicité : aucune. Abonnement : aucun. Statut. Politique de confidentialité), figures = vraies captures, puis une annexe séparée pour les jeux (autre papier/encre, sans dominer), et la page de garantie/contact en fin de notice.
- **FIRST VIEWPORT:** couverture pleine page : nom de la gamme et titre en grand, chapeau, action principale ; une vue éclatée au trait (les 6 applis comme pièces numérotées 1 à 6, dessinées autour de leurs vraies icônes) occupe la moitié droite ; sur téléphone sous l'action.
- **FORM:** grounded candidate 2 of 7 (notice d'appareil), seed:186c1eaaab33decf.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Renforts : une seule image dominante par double page, l'encre la plus chaude réservée à la pièce active ; repères précis (numéros, cotes, références) qui font des promesses vérifiables ; figures = vraies captures avant toute demande d'engagement.
Interaction signature : survol/toucher d'une pièce de la vue éclatée met en évidence la pièce et sa fiche (ligne de repère tracée une fois) ; numéros = ancres vers les fiches ; désactivé par prefers-reduced-motion, utilisable au clavier.
