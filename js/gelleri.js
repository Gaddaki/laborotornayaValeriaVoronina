
/* ===================================================
   gallery.js — фиксированная сетка 5 в ряд,
   автопрокрутка, модал, управление стрелками и клавиатурой
=================================================== */

const mainImage = document.getElementById('main-image');
const prevBtn = document.querySelector('.nav.prev');
const nextBtn = document.querySelector('.nav.next');
const thumbsGrid = document.getElementById('thumbsGrid');
let thumbs = Array.from(document.querySelectorAll('.thumb'));
const galleryModal = document.getElementById('modal');
const galleryModalImage = document.getElementById('modalImage');
const galleryModalLink = document.getElementById('modalLink');
const galleryModalClose = document.getElementById('modalClose');
let currentIndex = 0;

let autoScroll = true; // флаг автопрокрутки
let autoTimer = null;
let autoStartTimer = null;

const updateNavState = () => {
  if (!prevBtn || !nextBtn || !thumbs.length) return;
  const isAtStart = currentIndex === 0;
  const isAtEnd = currentIndex === thumbs.length - 1;

  const toggleBtn = (btn, disabled) => {
    btn.classList.toggle('disabled', disabled);
    if (disabled) {
      btn.setAttribute('aria-disabled', 'true');
      btn.tabIndex = -1;
    } else {
      btn.removeAttribute('aria-disabled');
      btn.tabIndex = 0;
    }
  };

  toggleBtn(prevBtn, isAtStart);
  toggleBtn(nextBtn, isAtEnd);
};

/* === УСТАНОВИТЬ ГЛАВНОЕ ФОТО === */
function setMainByIndex(index, options = {}) {
  if (!thumbs.length) return;
  const { allowLoop = false } = options;
  const lastIndex = thumbs.length - 1;

  if (allowLoop) {
    if (index < 0) index = lastIndex;
    if (index > lastIndex) index = 0;
  } else {
    if (index < 0) index = 0;
    if (index > lastIndex) index = lastIndex;
  }

  currentIndex = index;

  const src = thumbs[currentIndex].getAttribute('src');

  // плавная смена изображения
  mainImage.style.opacity = '0';
  setTimeout(() => {
    mainImage.src = src;
    mainImage.style.opacity = '1';
  }, 120);

  thumbs.forEach(t => t.classList.remove('active'));
  thumbs[currentIndex].classList.add('active');

  // обновляем ссылку в viewer-footer
  const viewerFooterLink = document.querySelector('.viewer-footer-link');
  if (viewerFooterLink) {
    viewerFooterLink.href = thumbs[currentIndex].dataset.link || '#';
  }

  updateNavState();
}

/* === АВТОПРОКРУТКА === */
function getAutoScrollInterval() {
  return window.matchMedia('(max-width: 768px)').matches ? 3500 : 2000;
}

function startAutoScroll() {
  clearTimeout(autoStartTimer);
  clearInterval(autoTimer);
  if (!autoScroll) return;
  const interval = getAutoScrollInterval();
  autoStartTimer = setTimeout(() => {
    if (!autoScroll) return;
    autoTimer = setInterval(() => {
      if (!autoScroll) return;
      setMainByIndex(currentIndex + 1, { allowLoop: true });
    }, interval);
  }, 400);
}

function stopAutoScroll() {
  autoScroll = false;
  clearTimeout(autoStartTimer);
  clearInterval(autoTimer);
}

/* === ИНИЦИАЛИЗАЦИЯ ГАЛЕРЕИ === */
function initGallery() {
  thumbs = Array.from(document.querySelectorAll('.thumb'));

  thumbs.forEach((thumb, idx) => {
    thumb.addEventListener('click', (e) => {
      setMainByIndex(idx);
      openModalForIndex(idx);
      stopAutoScroll();
    });

    // фикс для ссылок под миниатюрами
    const container = thumb.closest('.thumb-card');
    if (container) {
      const a = container.querySelector('.thumb-link');
      if (a) a.setAttribute('target', '_self');
    }
  });

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (prevBtn.classList.contains('disabled')) return;
      setMainByIndex(currentIndex - 1);
      stopAutoScroll();
    });

    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (nextBtn.classList.contains('disabled')) return;
      setMainByIndex(currentIndex + 1);
      stopAutoScroll();
    });
  }

  if (thumbs.length > 0) setMainByIndex(0);
  startAutoScroll();

  if (mainImage) {
    mainImage.addEventListener('click', () => openModalForIndex(currentIndex));
  }
}

/* === МОДАЛЬНОЕ ОКНО === */
function openModalForIndex(idx) {
  setMainByIndex(idx, { allowLoop: true });
  const activeThumb = thumbs[currentIndex];
  if (!activeThumb || !galleryModal) return;
  const src = activeThumb.getAttribute('src');
  const link = activeThumb.dataset.link || '#';
  galleryModalImage.src = src;
  galleryModalLink.href = link;
  galleryModal.classList.add('visible');
}

function closeGalleryModal() {
  if (!galleryModal) return;
  galleryModal.classList.remove('visible');
  galleryModalImage.src = '';
  galleryModalLink.href = '#';
}

/* === СОБЫТИЯ МОДАЛКИ === */
if (galleryModalClose) {
  galleryModalClose.addEventListener('click', closeGalleryModal);
}
if (galleryModal) {
  galleryModal.addEventListener('click', (ev) => {
    if (ev.target === galleryModal) closeGalleryModal();
  });
}
document.addEventListener('keydown', (ev) => {
  if (!galleryModal || !galleryModal.classList.contains('visible')) return;

  if (ev.key === 'Escape') closeGalleryModal();
  else if (ev.key === 'ArrowRight') {
    currentIndex = (currentIndex + 1) % thumbs.length;
    openModalForIndex(currentIndex);
  } else if (ev.key === 'ArrowLeft') {
    currentIndex = (currentIndex - 1 + thumbs.length) % thumbs.length;
    openModalForIndex(currentIndex);
  }
});

/* === СТРЕЛКИ ВНУТРИ МОДАЛКИ (если добавишь кнопки .modal-nav.prev/.next) === */
function handleModalNav(direction) {
  if (!thumbs.length) return;
  currentIndex = (currentIndex + direction + thumbs.length) % thumbs.length;
  openModalForIndex(currentIndex);
}

const modalPrevTriggers = document.querySelectorAll('.modal-nav.prev, .modal-switch-prev');
modalPrevTriggers.forEach((btn) => {
  btn.addEventListener('click', (ev) => {
    ev.stopPropagation();
    handleModalNav(-1);
  });
});

const modalNextTriggers = document.querySelectorAll('.modal-nav.next, .modal-switch-next');
modalNextTriggers.forEach((btn) => {
  btn.addEventListener('click', (ev) => {
    ev.stopPropagation();
    handleModalNav(1);
  });
});

/* === СТАРТ === */
document.addEventListener('DOMContentLoaded', initGallery);
