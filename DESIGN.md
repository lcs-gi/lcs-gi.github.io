---
name: Ludi Cogito Studio
description: Site vitrine des applis Pure et des jeux, dans le Material 3 des applis.
colors:
  pure-blue: "#1565C0"
  on-pure-blue: "#FFFFFF"
  pale-blue-container: "#DCE9FB"
  on-pale-blue-container: "#0B3A75"
  test-teal: "#00796B"
  test-teal-container: "#D5F2EE"
  blue-white-ground: "#F7F9FC"
  surface-white: "#FFFFFF"
  surface-mist: "#EEF2F8"
  ink-navy: "#15202E"
  ink-slate: "#4E596B"
  outline-haze: "#D5DCE6"
  games-yellow: "#FFE14D"
  games-ink: "#2A1A0A"
  quizz-cream-card: "#FFF6CC"
  tornade-sky: "#BFE3FF"
  tornade-grass: "#9ED67A"
typography:
  display:
    fontFamily: "Roboto Flex, system-ui, sans-serif"
    fontSize: "clamp(40px, 5.4vw, 66px)"
    fontWeight: 780
    lineHeight: 1.02
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 92"
  headline:
    fontFamily: "Roboto Flex, system-ui, sans-serif"
    fontSize: "clamp(30px, 3.6vw, 42px)"
    fontWeight: 760
    lineHeight: 1.08
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 94"
  title:
    fontFamily: "Roboto Flex, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Roboto Flex, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
  body-small:
    fontFamily: "Roboto Flex, system-ui, sans-serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Roboto Flex, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
  games-display:
    fontFamily: "Baloo 2, cursive"
    fontSize: "clamp(36px, 4.4vw, 54px)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  games-title:
    fontFamily: "Baloo 2, cursive"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1.05
rounded:
  chip: "8px"
  icon-tile: "30%"
  promise: "20px"
  card: "28px"
  game-card: "36px"
  games-band: "48px"
  pill: "100px"
spacing:
  gutter: "24px"
  grid-gap: "16px"
  card-padding: "24px"
  section: "96px"
  container: "1160px"
components:
  button-filled:
    backgroundColor: "{colors.pure-blue}"
    textColor: "{colors.on-pure-blue}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-tonal:
    backgroundColor: "{colors.pale-blue-container}"
    textColor: "{colors.on-pale-blue-container}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  app-card:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  promise-card:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.promise}"
    padding: "26px"
  chip-status-test:
    backgroundColor: "{colors.test-teal-container}"
    textColor: "{colors.test-teal}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "5px 12px"
  chip-status-soon:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink-slate}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "5px 12px"
  game-card:
    backgroundColor: "{colors.quizz-cream-card}"
    textColor: "{colors.games-ink}"
    rounded: "{rounded.game-card}"
    padding: "30px"
  game-pill:
    backgroundColor: "{colors.games-ink}"
    textColor: "{colors.games-yellow}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
---

# Design System: Ludi Cogito Studio

## Overview

**Creative North Star: "La vitrine de l'appli"**

Le site prolonge les applis Pure au lieu de les présenter de l'extérieur. Un visiteur qui vient de la fiche Play doit retrouver le même bleu, la même police et les mêmes formes arrondies que dans l'appli qu'il a en main : c'est ce qui rend le site crédible. Le ton visuel est calme, net et sans effet de marketing ; les vraies icônes et les vraies captures portent la page.

Les jeux vivent dans un second monde, volontairement différent : fond jaune, police ronde Baloo 2, bordures d'encre épaisses. Le passage d'un monde à l'autre se fait par une bande arrondie en haut, sans transition progressive.

**Key Characteristics:**
- Material 3 des applis Pure : surfaces blanches sur fond blanc bleuté, un seul bleu d'accent.
- Typographie Roboto Flex serrée (largeur 92 à 94 %) et très grasse pour les titres.
- Formes en pilule pour les actions, grands arrondis pour les cartes.
- Monde Jeux séparé, jaune et dessiné à l'encre.
- Thème clair et sombre suivant le système, avec bouton de bascule.
- Polices auto-hébergées, aucune ressource tierce.

## Colors

Une seule couleur d'accent pour la gamme Pure, plus une sarcelle réservée à l'état « En test ». Chaque couleur a une valeur sombre, déclarée avec `light-dark()` (voir `.impeccable/design.json`).

### Primary
- **Bleu Pure** : la couleur de marque des applis. Bouton principal, liens de politique, icônes des engagements, focus. **Conteneur bleu pâle** pour le bouton secondaire et les pastilles d'icônes.

### Secondary
- **Sarcelle d'essai** : uniquement sur la puce d'état « En test » (texte sarcelle sur conteneur sarcelle pâle). Elle signale qu'on peut déjà essayer l'appli.

### Tertiary
- **Jaune des jeux** et **encre brune** : tout le monde Jeux, et rien d'autre. Carte Quizz en crème jaune ; carte Tornade en ciel bleu avec une bande d'herbe de 18 px en bas.

### Neutral
- **Fond blanc bleuté** pour la page, **blanc** pour les cartes, **brume** pour le pied de page et les survols, **marine** pour le texte, **ardoise** pour le texte secondaire, **voile** pour les filets.

### Named Rules
**The One Blue Rule.** Le bleu Pure est le seul accent du monde des applis. La sarcelle sert à l'état « En test » et à rien d'autre ; aucune autre teinte n'entre dans la partie Pure.

**The Two Worlds Rule.** Le jaune, l'encre brune et Baloo 2 restent dans la section Jeux ; le bleu Pure et les cartes blanches n'y entrent pas.

## Typography

**Display Font:** Roboto Flex (variable, auto-hébergée)
**Body Font:** Roboto Flex
**Games Font:** Baloo 2 (auto-hébergée)

Roboto Flex est la voix des applis. Les titres sont serrés en largeur et très gras, avec un interlettrage négatif ; le corps reste à 17 px avec un interligne de 1,5. Les titres longs utilisent `text-wrap: balance`.

### Hierarchy
- **Display** (780, largeur 92 %, de 40 à 66 px) : le titre d'accueil, une seule fois par page.
- **Headline** (760, largeur 94 %, de 30 à 42 px) : titres de section.
- **Title** (700, 20 px) : noms d'applis et titres des engagements.
- **Body** (400, 17 px) ; **Body small** (15,5 px, ardoise) pour les textes de carte ; le chapeau d'accueil passe à 19 px.
- **Label** (600, 13 px) : puces d'état. Les titres de colonnes du pied de page sont en capitales espacées.
- **Games display / title** (Baloo 2, 800) : titre et noms de jeux, dans la section Jeux uniquement.

### Named Rules
**The Inline Range Rule.** « Pure » s'écrit sur la même ligne que le nom de l'appli, en graisse 450 et en ardoise, suivi du nom en gras. Jamais en petite ligne de capitales au-dessus du nom.

**The Self-Hosted Rule.** Toute police est servie par le site (`vitrine/fonts/`), sous licence libre. Pas de Google Fonts ni de CDN, pour ne transmettre l'adresse IP des visiteurs à personne.

## Layout

- Conteneur centré de 1160 px avec une marge de 24 px.
- Sections espacées de 96 à 104 px.
- Accueil : grille deux colonnes (texte 1,1 fr, mosaïque 0,9 fr, écart 56 px).
- Engagements et cartes d'applis : grille de trois colonnes égales, écart de 16 px.
- Jeux : deux colonnes, écart de 22 px.
- Captures : bande qui défile à l'horizontale, avec arrêt sur chaque capture.
- Sous 900 px, les applis passent à 2 colonnes et les jeux à 1. Sous 760 px, tout passe sur une colonne, la navigation disparaît (les outils restent), et la mosaïque passe sous le texte (290 px de large au plus).
- La barre du haut reste collée en haut de l'écran, translucide avec un flou. Un filet apparaît dès qu'on fait défiler la page.

**The Action First Rule.** Sur téléphone, le titre, le chapeau et les deux boutons tiennent dans le premier écran ; la mosaïque vient après.

## Elevation & Depth

Le monde Pure est presque plat : les cartes sont posées par un filet de 1 px, sans ombre. Les ombres sont réservées à ce qui se tient au-dessus de la page.

### Shadow Vocabulary
- **Ombre d'icône** : diffuse et bleutée, sous les tuiles de la mosaïque.
- **Ombre de capture** : longue et douce, sous les captures d'écran.
- **Halo de bouton** : légère au repos, plus large au survol, sur le bouton principal seulement.
- **Ombre des jeux** : brune et plus franche, sous les cartes de jeu.

### Named Rules
**The Flat Card Rule.** Une carte d'appli ou d'engagement n'a pas d'ombre : un filet et un fond blanc suffisent. L'ombre signale un objet (icône, capture, jeu), pas un conteneur.

## Shapes

- Pilules complètes pour les boutons, la navigation et les pastilles des jeux.
- Icônes d'appli en squircle (rayon 30 %), comme sur le téléphone.
- Cartes d'applis à 28 px, engagements à 20 px, pastilles d'icône à 14 px, puces d'état à 8 px.
- Jeux plus ronds et plus épais : cartes à 36 px, icônes à 32 px, bordure de 3 px en encre. La section s'ouvre par des coins de 48 px.

## Components

### Buttons
- **Plein** (bleu Pure, texte blanc, pilule de 52 px de haut) : l'action principale « Voir les applis ».
- **Tonal** (conteneur bleu pâle) : l'action secondaire « Devenir testeur », qui ouvre un e-mail.
- Au survol, le bouton monte de 1 px. Le bouton plein gagne aussi un halo. Le focus est un contour bleu de 3 px, décalé de 3 px.
- Boutons d'icône (thème, langue) : ronds de 44 px, transparents ; fond brume au survol.

### Chips
- **Puce d'état** : point coloré et libellé de 13 px. « En test » en sarcelle sur conteneur sarcelle ; « En préparation » en ardoise, avec un filet.

### Cards / Containers
- **Carte d'appli** : blanche, rayon de 28 px, filet. En haut, l'icône (64 px) et le nom ; au milieu, la description ; en bas, la puce d'état et le lien « Politique de confidentialité ». Si la politique n'existe pas encore, on affiche « Politique à venir » en ardoise, sans lien.
- **Carte d'engagement** : blanche, rayon de 20 px. Pastille d'icône bleu pâle, titre de 20 px et une phrase.

### Navigation
- Liens en pilule, ardoise, fond brume au survol. Le logo est un carré bleu arrondi suivi du nom du studio.
- Le pied de page est sur fond brume, en trois colonnes : studio, politiques, contact. Une ligne légale termine la page.

### Mosaïque d'icônes (signature)
Les six vraies icônes d'applis, en grille 3 × 3 inclinée de −6°. La colonne du milieu est décalée de 40 px vers le bas, et chaque tuile flotte de 8 px sur 6 s avec un départ décalé. L'animation s'arrête avec `prefers-reduced-motion`.

### Bande de captures
De vraies captures de l'appli, au format portrait et à coins arrondis, avec une légende. Chaque image change selon la langue (version FR et version EN).

## Do's and Don'ts

### Do:
- **Do** utiliser les vraies icônes et les vraies captures des applis, dans la langue de la page.
- **Do** écrire « Pure » sur la ligne du nom de l'appli, plus léger que le nom.
- **Do** garder chaque couleur avec sa valeur sombre (`light-dark()`) et vérifier les deux thèmes.
- **Do** fournir chaque texte en français et en anglais (attributs `data-en`).
- **Do** servir les polices et les images depuis le site.

### Don't:
- **Don't** placer une ligne de capitales au-dessus d'un titre (surtitre).
- **Don't** faire entrer le jaune, Baloo 2 ou les bordures d'encre dans la partie Pure, ni le bleu Pure dans la section Jeux.
- **Don't** ajouter d'ombre aux cartes d'applis ou d'engagements.
- **Don't** afficher des avis, des notes, des nombres de téléchargements ou des prix tant qu'ils n'existent pas.
- **Don't** charger une ressource tierce : police, script de statistiques ou image.
