# lcs-gi.github.io

Pages publiques de mes applis Android (politiques de confidentialité, plus tard `app-ads.txt`).

- `<App>/privacy/index.html` : généré depuis le `PRIVACY.md` de l'appli :
  `python3 tools/privacy_html.py ~/AndroidStudioProjects/<App>/PRIVACY.md <App>/privacy/index.html`

Site en ligne : https://ludicogito.com/ (domaine OVHcloud, fichier `CNAME`). Les anciennes adresses `lcs-gi.github.io/...` redirigent vers lui.

- `index.html` : page d'accueil du site vitrine (proposition A « Pure », voir `DESIGN.md` et `PRODUCT.md`).
- `assets/` : polices auto-hébergées, images et captures, `langue.js` (bascule FR/EN).
- `.well-known/assetlinks.json`, `QuizzInsolite/duel/` : utilisés par les applis, ne pas déplacer.
