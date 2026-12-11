import { showModal } from './modal.js';

export function initForm() {
  const form = document.querySelector('.form');
  if (!form) return;
  const status = form.querySelector('.form__status');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = [...form.elements].filter((f) => f.willValidate);
    fields.forEach((f) => f.setAttribute('aria-invalid', !f.validity.valid));
    const bad = fields.find((f) => !f.validity.valid);
    if (bad) {
      const label = bad.labels[0]?.textContent.trim().replace(/:$/, '') || bad.name;
      status.textContent = `Проверьте поле «${label}»: ${bad.validationMessage}`;
      bad.focus();
      return;
    }
    const { name, msg, faction } = Object.fromEntries(new FormData(form)); // пароль не сохраняем
    const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
    reviews.push({ name, msg, faction, date: new Date().toISOString() });
    localStorage.setItem('reviews', JSON.stringify(reviews));
    form.reset();
    showModal('Отзыв сохранён', `Спасибо, ${name}!`);
  });

  form.addEventListener('reset', () => {
    status.textContent = '';
    form.querySelectorAll('[aria-invalid]').forEach((f) => f.removeAttribute('aria-invalid'));
  });
}
