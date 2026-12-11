export function showModal(title, text) {
  const modal = document.querySelector('.modal');
  if (!modal) return;
  modal.querySelector('.modal__title').textContent = title;
  modal.querySelector('.modal__text').textContent = text;
  modal.showModal();
}
