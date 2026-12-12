---
version: 1
slug: "propositions-notice-ludicogito-index-html"
primary_target: "propositions/notice-ludicogito/index.html"
related_targets: []
---

# Surface brief : propositions/notice-ludicogito/index.html

- Scope : nouvelle version de la proposition « notice » pour la page d'accueil de ludicogito.com (la version propositions/notice/ reste pour comparaison).
- Mode : Persuade.
- Audience : visiteur venu de Google Play ou d'un lien, sur téléphone, pressé, qui vérifie que le développeur est sérieux et que l'appli ne le piste pas.
- Job : rassurer puis mener à « Devenir testeur », ou à la politique / au contact cherché.
- Proof : vraies icônes de la mosaïque du site, vraies captures, fiches techniques vraies appli par appli (PRODUCT.md).
- Constraints : contenu repris de l'index racine (FR + EN via assets/langue.js), statut « En développement / In development » à la place de « En préparation », aucune ressource tierce, polices auto-hébergées dans propositions/notice-ludicogito/fonts/, « sans pub » jamais pour Tornade Urbaine, pas de prix, avis, chiffres ni liens Play. Build code-led.
- Open decisions : aucune.

## Direction contract

- **THESIS:** la notice d'utilisation illustrée d'un petit appareil des années 70 : la gamme Ludi Cogito se présente comme un mode d'emploi honnête, avec sa vue éclatée numérotée et une fiche technique par appli qui dit noir sur blanc ce qu'elle fait et ce qu'elle ne fait pas. Refuse la page d'appli type (téléphone à côté du titre, grille de cartes icône+titre+texte).
- **OWN-WORLD:** couverture et quatrième de couverture en aplat bleu Pure #1565C0 imprimé franc, texte blanc ; vue éclatée au trait bleu nuit #0B1A33 sur socle bleu clair #64A8F5, avec une deuxième encre sarcelle claire #6FD3C5 décalée de 4 × 3 unités sous les aplats (repérage décalé assumé, aussi sur « Pure ») et un trait légèrement tremblé ; pièces = vraies tuiles d'icônes du site (rayon 30 %, symboles #ic-pdf et #ic-cam pour PDF Reader et Camera Scanner) ; corail #FF8A80 des icônes réservé à la pièce et à la fiche actives, chiffre en encre sombre ; pages intérieures en surface bleutée #F7F9FC, encre ardoise #15202E / #4E596B, tableaux de caractéristiques à filets, encadré « Important », numéros de figure ; carré sarcelle #00796B pour « En test ». Annexe jeux dans le monde jeux du site : jaune #FFE14D, encre brune #2A1A0A / #5C4413, à petite échelle. Typo : Archivo, chiffres tabulaires ; notes du développeur en Kalam au stylo bille #0D47A1.
- **STORY:** le visiteur ouvre la notice : couverture (titre, chapeau, « Devenir testeur »), vue éclatée où chaque pièce numérotée est une appli, fiches techniques (Fonction, Compte, Données collectées : aucune, Publicité : aucune, Abonnement : aucun, Statut, Politique de confidentialité ; regroupées en une ligne sous 720 px), figures = vraies captures, puis une annexe séparée pour les jeux, et la quatrième de couverture contact.
- **FIRST VIEWPORT:** couverture bleue pleine page : « Pure » et le titre en grand, chapeau, bouton blanc « Devenir testeur » ; la vue éclatée en V (pièces 1 à 6 sur leurs vraies icônes, repères vers le haut) occupe la moitié droite avec sa nomenclature ; sur téléphone sous l'action.
- **FORM:** seed: none (pinned) « Je préfère le Notice, mais reprends les couleurs de ludicogito actuel et intègre les icônes des apps du ludicogito actuel »
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Interaction signature : survol, toucher ou focus d'une pièce, d'un repère ou d'une ligne de nomenclature allume la pièce et sa fiche en corail (ligne de repère tracée une fois) ; numéros = ancres vers les fiches ; sans transition en prefers-reduced-motion ; tabulable.
