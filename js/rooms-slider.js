// === Слайдер у сторінках номерів: листаємо фото, точки, автоплей ===
document.addEventListener("DOMContentLoaded", function () {
  const slides = Array.from(document.querySelectorAll(".slide")); // усі кадри галереї
  const prevBtn = document.querySelector(".slide-btn.prev"); // кнопка «назад»
  const nextBtn = document.querySelector(".slide-btn.next"); // кнопка «вперед»
  const dotsContainer = document.querySelector(".dots");      // контейнер для індикаторів

  if (!slides.length || !dotsContainer) return;

  let current = slides.findIndex(s => s.classList.contains('active'));
  if (current < 0) current = 0; // запасний варіант, якщо клас не задано

  // Генеруємо крапки відповідно до кількості фото.
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === current ? ' active' : '');
    dot.dataset.index = i;
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.querySelectorAll('.dot'));

  // Переключаємо активний слайд та індикатор.
  function showSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;

    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));

    slides[index].classList.add('active');
    dots[index].classList.add('active');
    current = index;
  }

  // Навігація стрілками.
  prevBtn && prevBtn.addEventListener('click', () => {
    showSlide(current - 1);
  });

  nextBtn && nextBtn.addEventListener('click', () => {
    showSlide(current + 1);
  });

  // Клік по крапці переходить до відповідного фото.
  dots.forEach(d => d.addEventListener('click', (e) => {
    const i = parseInt(e.currentTarget.dataset.index, 10);
    showSlide(i);
  }));

  // Автоматичне перелистування кожні 4 секунди.
  let auto = setInterval(() => showSlide(current + 1), 4000);

  // Після взаємодії ставимо авто-плей на паузу, щоб користувача не «перекидало».
  function pauseAuto() {
    clearInterval(auto);
    clearTimeout(window._sliderResumeTO);
    window._sliderResumeTO = setTimeout(() => {
      auto = setInterval(() => showSlide(current + 1), 4000);
    }, 8000); // через 8 сек возобновляем автоплей
  }

  // Зупиняємо автоплей на кліки чи тапи по будь-якому елементу слайдера.
  [prevBtn, nextBtn, ...dots, ...slides].forEach(el => {
    if (el) el.addEventListener('click', pauseAuto);
  });

  // Додаємо підтримку клавіш зі стрілками.
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { showSlide(current + 1); pauseAuto(); }
    if (e.key === 'ArrowLeft')  { showSlide(current - 1); pauseAuto(); }
  });
});



