export function initTheme() {
  const button = document.querySelector('.theme-toggle');
  const apply = (theme) => {
    document.body.classList.toggle('light-theme', theme === 'light');
    button.textContent = theme === 'light' ? '🌙' : '☀️';
  };
  apply(localStorage.getItem('theme') || 'dark');
  button.addEventListener('click', () => {
    const next = document.body.classList.contains('light-theme') ? 'dark' : 'light';
    localStorage.setItem('theme', next);
    apply(next);
  });
}
