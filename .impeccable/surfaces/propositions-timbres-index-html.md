---
version: 1
slug: "propositions-timbres-index-html"
primary_target: "propositions/timbres/index.html"
related_targets: []
---

# Surface brief: propositions/timbres/index.html

- Scope: proposition de page d'accueil ludicogito.com (comparaison), dossier propositions/timbres/.
- Mode: Persuade. Build code-led, pas de génération d'images.
- Audience: visiteur venu de Google Play, sur téléphone, pressé, vérifie le sérieux et l'absence de pistage.
- Job: rassurer, montrer les 6 applis Pure et leurs politiques, action « Devenir testeur ».
- Proof: icônes et captures réelles, politiques de confidentialité, engagements vrais.
- Constraints: contenu repris de l'index racine et de PRODUCT.md, FR+EN via assets/langue.js, aucune ressource tierce, pas de prix ni d'avis, « sans pub » limité aux Pure et à Quizz Insolite.

- Thème : sombre uniquement, sans thème clair. Le visiteur feuillette un classeur de philatéliste, dont les pages sont noires pour faire ressortir le papier blanc des timbres sous la lampe. Un thème clair trahirait l'objet.

## Direction contract

THESIS: Ludi Cogito émet une série de timbres : chaque appli Pure est un timbre gravé et dentelé, rangé dans un classeur de philatéliste ; une petite chose officielle, faite avec soin, qui fait une seule chose. Refuse la page d'appli type (téléphone à côté du titre, grille de cartes icône+titre+texte).

OWN-WORLD: page de classeur à bandes (fond profond, velouté, presque noir teinté d'une couleur d'encre, pas un noir néon) avec des bandes de cristal translucides où glissent les timbres ; timbres sur papier blanc gommé, dents de perforation réelles (masque/SVG), vignette gravée en taille-douce (traits, hachures en motifs SVG) d'une seule encre forte par timbre : bleu de Prusse, vermillon, vert émeraude, violet, ocre, sépia ; mention « LUDI COGITO » et la « valeur faciale » remplacée par un engagement vrai (ex. « 0 donnée »). Cachet d'oblitération rond à l'encre pour le statut (« En test · 2026 », « En préparation »). Les jeux : un bloc-feuillet « émission spéciale » à part, sur sa propre feuille, autre papier et autres encres, sans dominer. Pas de crème ni de parchemin comme fond de page.

STORY: le visiteur voit d'un coup d'œil la série complète (6 timbres), lit sur chaque timbre ce qu'il fait et la garantie, retourne un timbre pour trouver sa politique de confidentialité, voit les vraies captures comme les « maquettes d'essai » de la série, et peut demander à tester.

FIRST VIEWPORT: à gauche un titre fort et le chapeau, l'action « Devenir testeur » ; à droite (sous les actions sur téléphone) un grand timbre de tête de série à l'échelle d'un objet, légèrement de biais, avec cachet. La bande du classeur avec la série commence juste sous le pli.

FORM: grounded candidate 3 of 7 (planche de timbres), seed:186c1eaaab33decf.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Renforts
- Une seule image dominante par feuille ; la couleur la plus chaude (vermillon) réservée au timbre actif (survol / focus).
- Chaque timbre montre l'appli à l'œuvre (vignette tirée de la vraie icône, gravée), jamais une icône générique.
- La série forme une seule rangée continue dans la bande ; scroll-snap horizontal sur téléphone, jamais de grille.
- Interaction signature : au survol/tap le timbre sort de sa bande et le cachet s'imprime une fois ; bouton « Verso » qui retourne le timbre ; lien politique accessible sans JS et sans retourner.
