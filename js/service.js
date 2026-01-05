// === Плавне показування елементів сервісів (IntersectionObserver) ===
document.addEventListener("DOMContentLoaded", () => {
  const fadeElements = document.querySelectorAll('.fade-element');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  fadeElements.forEach(el => observer.observe(el));
});


document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById('serviceModal');
  const modalImage = document.getElementById('modalImage');
  const modalDots = document.getElementById('modalDots');
  const modalClose = document.getElementById('modalClose');
  const prevBtn = modal.querySelector('.modal-nav.prev');
  const nextBtn = modal.querySelector('.modal-nav.next');

  // Галереї для кожної послуги
  const galleries = {
    banya: ['../../img/service/banya/ba1.jpeg', '../../img/service/banya/ba2.jpg', '../../img/service/banya/ba3.jpg','../../img/service/banya/ba4.jpg','../../img/service/banya/ba5.jpg'],
    bassein: ['../../img/service/pool/pool2.jpg', '../../img/service/pool/pool3.jpg', '../../img/service/pool/pool4.jpg'],
    bilyard: ['../../img/service/bilyard/bil1.jpg', '../../img/service/bilyard/bil2.jpg', '../../img/service/bilyard/bil3.jpg','../../img/service/bilyard/bil4.jpg'],
    bar: ['../../img/service/bar/bar1.jpg', '../../img/service/bar/bar2.jpg', '../../img/service/bar/bar3.jpg', '../../img/service/bar/bar4.jpg', '../../img/service/bar/bar5.jpg', '../../img/service/bar/bar6.jpg', '../../img/service/bar/bar7.jpg'],
    spa: ['../../img/service/spa/spa1.jpg', '../../img/service/spa/spa2.jpg', '../../img/service/spa/spa3.jpg', '../../img/service/spa/spa4.jpg'],
    fitnes: ['../../img/service/sport/sport1.jpg', '../../img/service/sport/sport2.jpg', '../../img/service/sport/sport3.jpg', '../../img/service/sport/sport4.jpg', '../../img/service/sport/sport5.jpg', '../../img/service/sport/sport6.jpg']
  };

  let currentGallery = [];
  let currentIndex = 0;

  // відкриваємо модалку з відповідним набором фото
  function openModal(galleryKey) {
    currentGallery = galleries[galleryKey] || [];
    currentIndex = 0;
    updateModal();
    modal.classList.add('visible');
  }

  // закриваємо вікно та приховуємо фон
  function closeModal() {
    modal.classList.remove('visible');
  }

  // оновлюємо головне зображення та крапки
  function updateModal() {
    if (!currentGallery.length) return;
    modalImage.src = currentGallery[currentIndex];
    updateDots();
  }

  // будуємо набір крапок і навішуємо обробники кліку
  function updateDots() {
    modalDots.innerHTML = '';
    currentGallery.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.classList.add('modal-dot');
      if (i === currentIndex) dot.classList.add('active');
      dot.addEventListener('click', () => {
        currentIndex = i;
        updateModal();
      });
      modalDots.appendChild(dot);
    });
  }

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
    updateModal();
  });
  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % currentGallery.length;
    updateModal();
  });
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // Прив'язуємо всі елементи з data-gallery та відкриваємо відповідну підбірку
  document.querySelectorAll('[data-gallery]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const key = el.dataset.gallery;
      openModal(key);
    });
  });
});


  // Скрол


/* Плавне прокручування з урахуванням фіксованої шапки.
   Вішємо делегований обробник, щоб працювало навіть для динамічних посилань.
*/
document.addEventListener('DOMContentLoaded', () => {
  // Делегуємо кліки по всьому документу
  document.addEventListener('click', function (e) {
    // Шукаємо найближчий <a>
    const a = e.target.closest('a[href^="#"]');
    if (!a) return; // це не анкор — пропускаємо

    const href = a.getAttribute('href');
    // Ігноруємо пусти/«#», щоб не збивати функціонал кнопок
    if (!href || href === '#') {
      return;
    }

    // Якщо посилання вказує не на секцію цієї сторінки — нічого не робимо
    if (!href.startsWith('#')) return;

    const targetEl = document.querySelector(href);
    if (!targetEl) return; // секція не знайдена

    // Скасовуємо дефолт, щоб уникнути ривка
    e.preventDefault();

    // Обчислюємо висоту шапки (якщо немає — беремо 0)
    const header = document.querySelector('.site-header');
    // getBoundingClientRect().height працює навіть із трансформаціями
    const headerHeight = header ? Math.round(header.getBoundingClientRect().height) : 0;

    // Трохи відступу, щоб контент не притискався до шапки
    const extraOffset = 10;

    // Вираховуємо позицію секції відносно документа
    const targetTop = targetEl.getBoundingClientRect().top + window.scrollY;
    const scrollToY = Math.max(0, Math.round(targetTop - headerHeight - extraOffset));

    // Запускаємо плавну прокрутку
    window.scrollTo({
      top: scrollToY,
      behavior: 'smooth'
    });

    // За потреби можна оновити URL:
    // history.pushState(null, '', href);
  }, { passive: false }); // пасивний слухач не підходить, бо використовуємо preventDefault
});

