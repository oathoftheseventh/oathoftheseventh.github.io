(() => {
  const form = document.querySelector('.story-filters');
  const rows = Array.from(document.querySelectorAll('.story-list > a'));
  const params = new URLSearchParams(location.search);
  if (form) {
    for (const field of form.querySelectorAll('select')) {
      const value = (params.get(field.name) || '').toLowerCase();
      if (Array.from(field.options).some(option => option.value === value)) field.value = value;
    }
  }
  function render() {
    const tr = document.documentElement.lang === 'tr';
    const title = document.querySelector('.story-reader h1');
    if (title) document.title = title.querySelector(tr ? '.story-tr' : '.story-en').textContent + ' — Avaris';
    if (!form) return;
    for (const option of form.querySelectorAll('option[data-tr]')) {
      if (!option.dataset.en) option.dataset.en = option.textContent;
      option.textContent = tr ? option.dataset.tr : option.dataset.en;
    }
    const filters = Array.from(form.querySelectorAll('select'));
    const record = document.querySelector('[data-age-record]');
    if (record) {
      const era = filters.find(field => field.name === 'era')?.value;
      const anchor = era && record.dataset.era.split(' ').includes(era) ? '#' + era : '';
      record.setAttribute('href', 'archive/ages.html' + anchor);
    }
    let count = 0;
    for (const row of rows) {
      row.hidden = !filters.every(field => !field.value || (row.dataset[field.name] || '').split(' ').includes(field.value));
      if (!row.hidden) count++;
    }
    document.querySelector('.filter-status').textContent = count
      ? (tr ? count + ' kayıt' : count + (count === 1 ? ' entry' : ' entries'))
      : (tr ? 'Bu seçimle eşleşen kayıt bulunamadı.' : 'No matching entries.');
  }
  function update() {
    render();
    const url = new URL(location.href);
    for (const field of form.querySelectorAll('select')) {
      if (field.value) url.searchParams.set(field.name, field.value);
      else url.searchParams.delete(field.name);
    }
    if (location.protocol !== 'file:') history.replaceState(null, '', url);
  }
  form?.addEventListener('change', update);
  form?.addEventListener('reset', () => setTimeout(update, 0));
  document.addEventListener('avaris:languagechange', render);
  render();
})();