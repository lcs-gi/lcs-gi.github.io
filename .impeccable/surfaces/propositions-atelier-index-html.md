---
version: 1
slug: "propositions-atelier-index-html"
primary_target: "propositions/atelier/index.html"
related_targets: []
---

# Surface brief : propositions/atelier/index.html

- Scope : proposition de page d'accueil pour ludicogito.com (comparaison, ne remplace pas index.html).
- Mode : Persuade.
- Audience : visiteur venu de Google Play ou d'un lien, sur téléphone, pressé, qui vérifie que le développeur est sérieux et que l'appli ne le piste pas.
- Job : rassurer puis mener à « Devenir testeur », ou à la politique / au contact cherché.
- Proof : vraies icônes montées comme outils, vraies captures (FR/EN), statut et politique appli par appli (PRODUCT.md).
- Constraints : contenu repris de l'index racine (FR + EN via assets/langue.js), aucune ressource tierce, polices auto-hébergées dans propositions/atelier/fonts/, « sans pub » jamais pour Tornade Urbaine, pas de prix, avis, chiffres de téléchargement ni liens Play. Build code-led, pas de génération d'images. Pas de DESIGN.md (comparaison).
- Open decisions : aucune (direction choisie par l'utilisateur).

## Direction contract

- **THESIS:** le panneau à outils de l'atelier, où chaque outil a sa place peinte : chaque appli Pure est un outil accroché, qui fait un seul travail, et une appli pas encore prête n'est que sa silhouette peinte qui l'attend. Refuse la page d'appli type (téléphone à côté du titre, grille de cartes icône+titre+texte).
- **OWN-WORLD:** panneau perforé (trous ronds réguliers, en motif CSS/SVG) d'une couleur franche qui couvre de grandes zones de la page (stratégie de couleur « Committed » : vert atelier, bleu machine-outil ou orange sécurité, à toi de trancher et de justifier), silhouettes des outils peintes en aplat plus sombre derrière chaque objet, crochets métalliques, étiquettes peintes au pochoir ou sérigraphiées pour les noms, plaque de règlement d'atelier vissée pour les 3 engagements. Les jeux ont leur propre panneau, d'une autre couleur, plus loin dans la page, sans dominer. Bois, métal, peinture : pas de crème, pas de néon, pas d'ombres portées dures décalées.
- **STORY:** le visiteur voit le panneau entier : les outils prêts (En test) sont accrochés, ceux en préparation sont des silhouettes vides avec leur nom ; il lit ce que fait chaque outil et la plaque d'engagements, voit les vraies captures, trouve chaque politique, et peut demander à tester.
- **FIRST VIEWPORT:** titre fort et chapeau peints sur le haut du panneau, action « Devenir testeur » ; le panneau avec les six emplacements occupe le reste et continue sous le pli. Sur téléphone, titre, chapeau et action d'abord, le panneau ensuite.
- **FORM:** grounded candidate 1 of 7 (panneau d'atelier, choix d'impeccable), seed:186c1eaaab33decf.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Choix de couleur : vert atelier (peinture de machine-outil / Hammerite). Le bleu machine-outil se confondrait avec le bleu des icônes Pure, l'orange sécurité crierait et ferait jouet ; le vert fait sérieux et chaud, et l'orange sécurité devient la couleur réservée à l'élément actif. Les jeux : panneau d'Isorel brut (brun).
Renforts : affiche polonaise (une couleur chaude réservée à l'élément actif, survol/focus) ; borne d'arcade (l'outil à l'œuvre, vraies captures, avant la demande d'engagement) ; boîte à rythmes (la grille de trous commande toute la mise en page).
Interaction signature : au survol ou au tap, l'outil se décroche légèrement de son crochet (petit balancement amorti, une fois) et révèle sa silhouette ; désactivé par prefers-reduced-motion, lisible et utilisable au clavier.
Scène physique : panneau mural d'atelier sous éclairage de néon, un seul état : pas de thème sombre.
