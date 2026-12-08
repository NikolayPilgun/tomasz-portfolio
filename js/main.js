'use strict';

/**
 * Хедер: затемняется при скролле, показывает прогресс чтения
 */
(function initHeaderScroll() {
  const header = document.querySelector('[data-header]');
  const progress = document.querySelector('[data-progress]');
  if (!header) return;

  const SCROLL_THRESHOLD = 50; // px, после которого включается тёмный фон
  let ticking = false;

  function updateHeader() {
    const scrolled = window.scrollY;
    header.classList.toggle('is-scrolled', scrolled > SCROLL_THRESHOLD);

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const percent = max > 0 ? (scrolled / max) * 100 : 0;
      progress.style.width = `${percent}%`;
    }
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  updateHeader(); // сразу при загрузке (на случай перезагрузки на середине)
})();

/**
 * Мобильное меню (бургер-оверлей)
 */
(function initMobileMenu() {
  const burger = document.querySelector('[data-burger]');
  const menu = document.querySelector('[data-menu]');
  if (!burger || !menu) return;

  const links = menu.querySelectorAll('a');

  function toggleMenu(open) {
    burger.classList.toggle('is-active', open);
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('is-locked', open);

    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    menu.setAttribute('aria-hidden', String(!open));

    if (open) {
      // Переносим фокус в меню — для доступности
      const firstLink = links[0];
      if (firstLink) firstLink.focus();
    } else {
      burger.focus();
    }
  }

  burger.addEventListener('click', () => {
    toggleMenu(!menu.classList.contains('is-open'));
  });

  // Закрытие по клику на ссылку
  links.forEach((link) => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  // Закрытие по Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      toggleMenu(false);
    }
  });

  // Закрытие по клику вне меню (на оверлей)
  menu.addEventListener('click', (e) => {
    if (e.target === menu) toggleMenu(false);
  });
})();
