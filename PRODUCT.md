# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: someone who met one of the apps on the Google Play Store, or received a link (a Quizz Insolite duel link, a privacy-policy link), and comes to check that the developer is serious and that the app does not track them before installing. Mostly on a phone. Confirmed by the user on 2026-12-05.

Secondary, not designed for first: testers who follow the projects.

## Product Purpose

The shared showcase site of Ludi Cogito Studio, an independent Android developer. It presents every app and game, hosts their privacy policies and the technical files the apps need, and gives a way to contact the developer. Success: a visitor coming from Play leaves reassured and goes to install, or finds the policy or contact they came for.

## Positioning

The "Pure" utility apps share one promise: no advertising, no tracking or data collection, the free features stay free, and a Pro version is a one-time purchase (no subscription). Each app does one job. The games are a separate family with their own character.

## Operating Context

- Static site on GitHub Pages, repository `lcs-gi/lcs-gi.github.io` (public). No server code, no cookies, no analytics.
- Custom domain: `https://ludicogito.com/` (bought at OVHcloud, linked 2026-12-05). Old `https://lcs-gi.github.io/` addresses redirect to it.
- The same repository serves files the apps depend on, which must stay at their paths: `/.well-known/assetlinks.json` (App Links), `/QuizzInsolite/duel/` (duel fallback page), `/<App>/privacy/` policy pages, later `app-ads.txt`.

## Capabilities and Constraints

Apps (status on 2026-12-05):
- Pure WiFi Scanner: who is on your Wi-Fi, devices, channels, ping, ports, network audit. Internal/closed testing.
- Pure Call Recorder: automatic call recording. Internal testing.
- Pure Barcode Scanner: QR and barcode scanning, content checked before opening, local history, QR generation. In development.
- Pure Bubble Level: bubble level and inclinometer, surface, wall, plumb. In development.
- Pure PDF Reader: read, search, annotate and sign PDFs. In development.
- Pure Camera Scanner: in development; short description not written yet (undecided).
- Quizz Insolite (game): strange but true questions, answer by degree of certainty, asynchronous duels by link. Educational game: no ads, one in-app pass. Testing.
- Tornade Urbaine (game, Godot): steer a small tornado through a toy city and swallow what is smaller than you to grow. Same-Wi-Fi multiplayer. In development. Entertainment game: ads and in-app purchases.

Monetization by family (confirmed 2026-12-05): Pure apps and educational games (Quizz Insolite and future ones) never show ads; Pure apps sell Pro as a one-time purchase. Entertainment games (Tornade Urbaine and future ones) carry ads and in-app purchases. The "no ads" promise on the site applies to Pure apps and educational games only, never to the games family as a whole.

No app is in production on Play yet: no download counts, ratings or store links exist. Draft Pro prices sit in some `store/listing.md` files (Bubble Level 3,99 €, PDF Reader and Camera Scanner 4,99 €) but are not final; the site shows no prices.

Languages: French and English (apps default to English, French on French phones). Site copy must exist in both; all copy is reviewed with the Humanizer skill.

## Brand Commitments

- Studio name: Ludi Cogito Studio. Public contact: contact@ludicogito.com.
- The Pure apps share one visual identity in code (Material 3, blue `#1565C0`, teal `#00897B`, coral and lime accents in the icons). The user asked for one site proposal that stays faithful to it and two that explore other worlds (2026-12-05).
- The games are visually apart from the Pure line.
- An approved homepage mockup exists at `vitrine/index.html` (Pure Material style).

## Evidence on Hand

- App icons, 512 px: `~/AndroidStudioProjects/{WifiScanner,BubbleLevel,QuizzInsolite}/store/graphics/icon-512.png`, `CallRecorder/docs/store/icon-512.png`, `BarcodeScanner/docs/play/icon-512.png`, `UrbanTornade/docs/play-store/graphics/icon-512.png`. PDF Reader and Camera Scanner have no icon yet.
- Play Store screenshots (1080x2160, FR and EN): WifiScanner, BubbleLevel, QuizzInsolite under `store/screenshots/`.
- Store texts: each project's `store/listing.md`.
- Absent, never to be invented: testimonials, ratings, download numbers, press, customer logos.

## Product Principles

1. Prove the promise: show the apps themselves rather than adjectives about them.
2. Every claim on the site must be true for every app it covers.
3. The visitor from Play is in a hurry and on a phone: trust and the way to install come first.
4. Nothing on the site tracks the visitor, so the site practises what the apps promise.
