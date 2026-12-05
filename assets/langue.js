// Bascule FR / EN commune aux propositions. Le texte français est dans le HTML,
// l'anglais dans data-en (texte) ou data-en-src / data-en-alt / data-en-href (attributs).
(() => {
  const root = document.documentElement;
  const swaps = [...document.querySelectorAll('[data-en],[data-en-src],[data-en-alt],[data-en-href],[data-en-aria]')];
  for (const el of swaps) {
    if (el.hasAttribute('data-en')) el.dataset.fr = el.innerHTML;
    if (el.hasAttribute('data-en-src')) el.dataset.frSrc = el.getAttribute('src');
    if (el.hasAttribute('data-en-alt')) el.dataset.frAlt = el.getAttribute('alt');
    if (el.hasAttribute('data-en-href')) el.dataset.frHref = el.getAttribute('href');
    if (el.hasAttribute('data-en-aria')) el.dataset.frAria = el.getAttribute('aria-label');
  }
  function apply(lang) {
    const en = lang === 'en';
    root.lang = lang;
    for (const el of swaps) {
      if (el.dataset.fr !== undefined) el.innerHTML = en ? el.dataset.en : el.dataset.fr;
      if (el.dataset.frSrc !== undefined) el.setAttribute('src', en ? el.dataset.enSrc : el.dataset.frSrc);
      if (el.dataset.frAlt !== undefined) el.setAttribute('alt', en ? el.dataset.enAlt : el.dataset.frAlt);
      if (el.dataset.frHref !== undefined) el.setAttribute('href', en ? el.dataset.enHref : el.dataset.frHref);
      if (el.dataset.frAria !== undefined) el.setAttribute('aria-label', en ? el.dataset.enAria : el.dataset.frAria);
    }
    for (const b of document.querySelectorAll('[data-lang-toggle]')) {
      b.textContent = en ? 'FR' : 'EN';
      b.setAttribute('aria-label', en ? 'Passer en français' : 'Switch to English');
    }
  }
  const asked = new URLSearchParams(location.search).get('lang');
  let lang = asked === 'en' || asked === 'fr' ? asked : (navigator.language || 'en').toLowerCase().startsWith('fr') ? 'fr' : 'en';
  apply(lang);
  for (const b of document.querySelectorAll('[data-lang-toggle]')) {
    b.addEventListener('click', () => { lang = lang === 'fr' ? 'en' : 'fr'; apply(lang); });
  }
})();
