/* Keep browser tabs and descriptions in the language selected in the portal. */
(() => {
  function updateKingdomTitle() {
    const tr = document.documentElement.lang === 'tr';
    const body = document.body;
    const name = body.dataset.kingdom.replace(/^./, c => c.toUpperCase());
    const title = document.querySelector('.equira-reading-text h1:not(.equira-reading-' + (tr ? 'en' : 'tr') + ')');
    const text = title?.querySelector(tr ? '.k-tr' : '.k-en') || title;
    if (text) document.title = name + ' — ' + text.textContent.trim() + ' | Avaris';
    const heading = document.querySelector('.equira-overview-copy.equira-reading-' + (tr ? 'tr' : 'en') + ' h3');
    const intro = document.querySelector('.page-intro ' + (tr ? '.k-tr' : '.k-en'));
    const description = document.querySelector('meta[name="description"]');
    if (description && (heading || intro)) description.content = name + ' · ' + (heading || intro).textContent.trim();
    const hero = document.querySelector('.visual[role="img"]');
    if (hero) hero.setAttribute('aria-label', name);
  }
  document.addEventListener('avaris:languagechange', updateKingdomTitle);
  updateKingdomTitle();
})();
