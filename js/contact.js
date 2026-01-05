// === Плавне з’явлення блоків ===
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

// === Обробка форми ===
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('.contact-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      alert('Дякуємо! Ми зв’яжемось із вами найближчим часом 💜');
      form.reset();
    });
  });
});



// === МОДАЛЬНА КАРТА ===
document.addEventListener('DOMContentLoaded', () => {
  const mapModal = document.getElementById('mapModal');
  const openMapBtn = document.getElementById('openMapBtn');
  const mapClose = document.getElementById('mapClose');

  if (openMapBtn && mapModal) {
    openMapBtn.addEventListener('click', (e) => {
      e.preventDefault();
      mapModal.classList.add('visible');
    });
  }

  if (mapModal) {
    if (mapClose) {
      mapClose.addEventListener('click', () => {
        mapModal.classList.remove('visible');
      });
    }

    mapModal.addEventListener('click', (e) => {
      if (e.target === mapModal) {
        mapModal.classList.remove('visible');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        mapModal.classList.remove('visible');
      }
    });
  }
});

