const templates = {
  news: (n) => `<article><h3>${n.title}</h3><p>${n.text}</p></article>`,
  generals: (g) => `<article class="card"><img class="card__image" src="${g.image}" alt="${g.name}">
    <div class="card__body"><h3 class="card__title">${g.name}</h3><p class="card__text">${g.text}</p>
    <button type="button" class="card__link" data-name="${g.name}" data-text="${g.text}">Подробнее</button></div></article>`,
  magic: (m) => `<div class="magic-card"><h3 class="magic-card__title">${m.title}</h3><p class="magic-card__text">${m.text}</p></div>`,
  artifacts: (a) => `<div class="artifact" data-type="${a.type}"><h3 class="artifact__title">${a.title}</h3></div>`,
  advisors: (a) => `<div class="advisor"><h3 class="advisor__title">${a.title}</h3><p class="advisor__text">${a.text}</p></div>`,
};

export async function renderContent() {
  const targets = document.querySelectorAll('[data-render]');
  if (!targets.length) return;
  try {
    const response = await fetch('data/content.json');
    if (!response.ok) throw new Error(response.status);
    const data = await response.json();
    targets.forEach((el) => {
      const key = el.dataset.render;
      el.innerHTML = data[key].map(templates[key]).join('');
    });
  } catch (error) {
    console.error(error);
    targets.forEach((el) => { el.textContent = 'Не удалось загрузить данные. Обновите страницу.'; });
  }
}
