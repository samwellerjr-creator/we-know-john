const filters = document.querySelector('.news-filters');
const cards = [...document.querySelectorAll('.news-card')];
const status = document.querySelector('#news-status');

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;

  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  const category = selected.dataset.filter;
  for (const card of cards) {
    card.hidden = category !== 'All' && card.dataset.category !== category;
  }
  const count = cards.filter((card) => !card.hidden).length;
  status.textContent = `${count} ${count === 1 ? 'story' : 'stories'} shown`;
});
