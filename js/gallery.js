import { showModal } from './modal.js';

export function initCards() {
  document.addEventListener('click', (event) => {
    const more = event.target.closest('.card__link');
    if (more) showModal(more.dataset.name, more.dataset.text);

    const filter = event.target.closest('[data-filter] [data-type]');
    if (!filter) return;
    const { type } = filter.dataset;
    filter.parentElement.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === filter));
    document.querySelectorAll('.artifact').forEach((item) => {
      item.hidden = type !== 'all' && item.dataset.type !== type;
    });
  });
}
