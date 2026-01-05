// === Мобільне меню 2.0: керує бургером, підменю та затемненням ===
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.getElementById('main-nav');
let navOverlay = document.querySelector('.nav-overlay');

// Якщо підкладка з затемненням не створена в HTML, генеруємо її тут.
if (!navOverlay && navToggle) {
  navOverlay = document.createElement('div');
  navOverlay.className = 'nav-overlay';
  navOverlay.setAttribute('aria-hidden', 'true');
  document.body.appendChild(navOverlay);
}
const submenuParents = document.querySelectorAll('.main-nav li.has-submenu');

// toggle допомагає додавати/знімати клас show-submenu та оновлює aria-атрибут.
const setSubmenuState = (item, isOpen) => {
  item.classList.toggle('show-submenu', isOpen);
  const trigger = item.querySelector('.nav-link');
  if (trigger) {
    trigger.setAttribute('aria-expanded', String(isOpen));
  }
};

// Закриваємо всі відкриті підменю (використовується при кліку поза меню/перезапуску).
const closeAllSubmenus = () => {
  submenuParents.forEach(item => setSubmenuState(item, false));
};

// Єдина функція для керування станом меню: мобільний/десктопний режим.
const setMenuState = (isOpen) => {
  if (!navToggle || !mainNav) return;
  const isDesktop = window.innerWidth > 900;
  if (isDesktop) {
    mainNav.classList.remove('open');
    navToggle.classList.remove('active');
    document.body.classList.remove('menu-open');
    navOverlay?.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    mainNav.removeAttribute('aria-hidden');
    navOverlay?.setAttribute('aria-hidden', 'true');
    closeAllSubmenus();
    return;
  }
  mainNav.classList.toggle('open', isOpen);
  navToggle.classList.toggle('active', isOpen);
  document.body.classList.toggle('menu-open', isOpen);
  navOverlay?.classList.toggle('active', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  mainNav.setAttribute('aria-hidden', String(!isOpen));
  navOverlay?.setAttribute('aria-hidden', String(!isOpen));
  if (!isOpen) {
    closeAllSubmenus();
  }
};

if (navToggle && mainNav) {
  // Бургер відкриває/закриває меню на мобільних.
  navToggle.addEventListener('click', () => {
    const willOpen = !mainNav.classList.contains('open');
    setMenuState(willOpen);
  });

  // Клік по затемненню закриває меню.
  navOverlay?.addEventListener('click', () => setMenuState(false));

  // Перехід у десктопний режим примусово ховає мобільне меню.
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
      setMenuState(false);
    }
  });

  // На мобільному будь-який пункт (окрім відкриття підменю) закриває меню.
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth > 900) return;
      const parentLi = link.closest('li');
      const isTopLevel = link.classList.contains('nav-link');
      const hasSubmenu = parentLi?.classList.contains('has-submenu');
      if (isTopLevel && hasSubmenu) {
        return;
      }
      setMenuState(false);
    });
  });
}

// Логіка роботи підменю: перший клік відкриває, другий — діє залежно від пристрою.
submenuParents.forEach(item => {
  const trigger = item.querySelector('.nav-link');
  if (!trigger) return;
  trigger.addEventListener('click', (event) => {
    const isOpen = item.classList.contains('show-submenu');
    const isMobile = window.innerWidth <= 900;
    if (!isOpen) {
      event.preventDefault();
      closeAllSubmenus();
      setSubmenuState(item, true);
      return;
    }

    if (isMobile) {
      setTimeout(() => setMenuState(false), 150);
    } else {
      closeAllSubmenus();
    }
  });
});

// На десктопі підменю закривається при кліку поза навігацією.
document.addEventListener('click', (event) => {
  if (window.innerWidth <= 900) return;
  if (!event.target.closest('.main-nav')) {
    closeAllSubmenus();
  }
});

setMenuState(false);

// === Додаємо/прибираємо клас scrolled у шапки при прокрутці ===
window.addEventListener("scroll", () => {
  const header = document.querySelector(".site-header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});







// === Модальне вікно для кнопок «Детальніше» з головної сторінки ===
const modalOverlay = document.getElementById('modal-overlay');
const modalTitle = document.querySelector('.modal-title');
const modalContent = document.querySelector('.modal-content');
const closeModal = document.querySelector('.close-modal');

if (modalOverlay && modalTitle && modalContent && closeModal) {
  // Контент для опису пропозицій (ключ — індекс кнопки).
  const offerDetails = {
    0: {
      title: 'Романтичний вікенд',
      text: `Це ідеальна можливість відпочити удвох у затишній атмосфері нашого готелю.
      Вас чекає розкішний номер, романтична вечеря при свічках, шампанське та фрукти у номері.
      Наступного дня — сніданок у ліжко, відвідування SPA-зони та можливість пізнього виїзду.
      Усе створено для того, щоб ви могли насолодитися кожною хвилиною разом.`
    },
    1: {
      title: 'Сімейний відпочинок',
      text: `Пропозиція для сімей із дітьми: комфортні номери, дитяча кімната, басейн і спеціальне дитяче меню.
      Ви зможете розслабитися у SPA або фітнес-залі, поки малюки насолоджуються розвагами під наглядом аніматорів.
      У вартість входить сніданок \"шведський стіл\" і безкоштовне відвідування басейну.`
    },
    2: {
      title: 'Бізнес-пакет',
      text: `Ідеальний варіант для ділових подорожей. Зручні номери з робочою зоною, швидкий Wi-Fi, ранній сніданок.
      У розпорядженні гостей конференц-зал, коворкінг-зона та можливість бронювання трансферу.
      Ми дбаємо про ваш комфорт, щоб ви могли ефективно працювати і відпочивати одночасно.`
    }
  };

  // Навішуємо обробник на всі кнопки «Детальніше».
  document.querySelectorAll('.btn-details').forEach((btn, index) => {
    btn.addEventListener('click', () => {
      modalTitle.textContent = offerDetails[index].title;
      modalContent.textContent = offerDetails[index].text;
      modalOverlay.style.display = 'flex';
    });
  });

  // Закриваємо модалку по кліку на хрестик.
  closeModal.addEventListener('click', () => {
    modalOverlay.style.display = 'none';
  });

  // Закриваємо при кліку на затемнення навколо вікна.
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.style.display = 'none';
    }
  });
}










// Плавне вмикання анімації .reveal при прокрутці сторінки.
  const reveals = document.querySelectorAll('.reveal');

  function revealOnScroll() {
    const windowHeight = window.innerHeight;
    reveals.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;
      if (elementTop < windowHeight - 100) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  window.addEventListener('load', revealOnScroll);
