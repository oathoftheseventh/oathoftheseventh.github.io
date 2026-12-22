(() => {
  const form = document.querySelector('.story-filters');
  const art = document.querySelector('.story-reader img[data-alt-tr]');
  const title = document.querySelector('.story-reader h1');
  const rows = Array.from(document.querySelectorAll('.story-list > a'));
  const fields = form ? Array.from(form.querySelectorAll('select')) : [];
  const record = document.querySelector('[data-age-record]');
  const status = document.querySelector('.filter-status');
  const options = form ? Array.from(form.querySelectorAll('option[data-tr]')) : [];
  for (const option of options) option.dataset.en = option.textContent;

  function matches(row, field, value) {
    if (!value) return true;
    const values = (row.dataset[field.name] || '').split(' ');
    if (field.name === 'type' && value === 'prophecies-relics') {
      return values.includes('prophecies') || values.includes('relics');
    }
    return values.includes(value);
  }

  function writeUrl() {
    const url = new URL(location.href);
    for (const field of fields) {
      if (field.value) url.searchParams.set(field.name, field.value);
      else url.searchParams.delete(field.name);
    }
    if (location.protocol !== 'file:' && url.href !== location.href) {
      history.replaceState(null, '', url);
    }
  }

  // Keep the most specific valid prefix of a bookmarked selection.
  let adjusted = false;
  let possible = rows;
  const params = new URLSearchParams(location.search);
  for (const field of fields) {
    const value = (params.get(field.name) || '').toLowerCase();
    const subset = possible.filter(row => matches(row, field, value));
    if (subset.length && Array.from(field.options).some(option => option.value === value)) {
      field.value = value;
      possible = subset;
    } else {
      field.value = '';
      adjusted = true;
    }
  }
  if (adjusted) writeUrl();

  function render() {
    const tr = document.documentElement.lang === 'tr';
    if (art) art.alt = tr ? art.dataset.altTr : art.dataset.altEn;
    if (title) document.title = title.querySelector(tr ? '.story-tr' : '.story-en').textContent + ' — Avaris';
    if (!form) return;
    for (const option of options) option.textContent = tr ? option.dataset.tr : option.dataset.en;
    for (const field of fields) {
      const candidates = rows.filter(row => fields.every(other =>
        field === other || matches(row, other, other.value)));
      for (const option of field.options) {
        option.disabled = !!option.value && !candidates.some(row => matches(row, field, option.value));
      }
    }
    if (record) {
      const era = form.elements.namedItem('era').value;
      const anchor = era && matches(record, {name: 'era'}, era) ? '#' + era : '';
      record.setAttribute('href', 'archive/ages.html' + anchor);
    }
    let count = 0;
    for (const row of rows) {
      row.hidden = !fields.every(field => matches(row, field, field.value));
      if (!row.hidden) count++;
    }
    status.textContent = (tr ? count + ' kayıt' : count + (count === 1 ? ' entry' : ' entries')) +
      (adjusted ? (tr ? ' · Sonuç vermeyen filtreler kaldırıldı.' : ' · Filters with no matches were cleared.') : '');
  }
  function update() {
    adjusted = false;
    render();
    writeUrl();
  }
  form?.addEventListener('change', update);
  form?.addEventListener('reset', () => setTimeout(update, 0));
  document.addEventListener('avaris:languagechange', render);
  render();
})();