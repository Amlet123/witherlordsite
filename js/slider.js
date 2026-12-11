export function initSlider() {
  const slider = document.querySelector('.slider');
  if (!slider) return;
  const track = slider.querySelector('.slider__track');
  const slides = [...track.children];
  const caption = slider.querySelector('.slider__caption');
  let current = 0;

  function show(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    slides.forEach((slide, i) => { slide.inert = i !== current; });
    const image = slides[current].querySelector('img');
    caption.textContent = `${image.alt} (${current + 1} из ${slides.length})`;
  }

  slider.querySelector('.slider__button--prev').addEventListener('click', () => show(current - 1));
  slider.querySelector('.slider__button--next').addEventListener('click', () => show(current + 1));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });

  let startX = 0;
  track.addEventListener('touchstart', (event) => { startX = event.touches[0].clientX; });
  track.addEventListener('touchend', (event) => {
    const shift = event.changedTouches[0].clientX - startX;
    if (Math.abs(shift) > 50) show(shift > 0 ? current - 1 : current + 1);
  });

  show(0);
}
