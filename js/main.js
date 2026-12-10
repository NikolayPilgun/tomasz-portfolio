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
/**
 * Portfolio: фильтрация карточек по табам
 */
(function initPortfolioFilter() {
  const tabs = Array.from(document.querySelectorAll('.portfolio__tab'));
  const cards = Array.from(document.querySelectorAll('[data-cards] .work'));
  const panel = document.getElementById('portfolio-panel');
  if (!tabs.length || !cards.length) return;

  function applyFilter(filter) {
    cards.forEach((card) => {
      const categories = card.dataset.category.split(/\s+/);
      const matches = filter === 'all' || categories.includes(filter);
      card.classList.toggle('is-hidden', !matches);
    });

    // Обновляем aria-labelledby панели на активный таб
    const activeTab = tabs.find((t) => t.dataset.filter === filter);
    if (activeTab && panel) {
      panel.setAttribute('aria-labelledby', activeTab.id);
    }
  }

  function activateTab(tab, { focus = true } = {}) {
    tabs.forEach((t) => {
      const isActive = t === tab;
      t.setAttribute('aria-selected', String(isActive));
      t.tabIndex = isActive ? 0 : -1;
    });

    applyFilter(tab.dataset.filter);
    if (focus) tab.focus();
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activateTab(tab, { focus: false }));
  });

  // Клавиатурная навигация внутри tablist
  tabs.forEach((tab, index) => {
    tab.addEventListener('keydown', (e) => {
      let nextIndex = null;

      switch (e.key) {
        case 'ArrowRight':
          nextIndex = (index + 1) % tabs.length;
          break;
        case 'ArrowLeft':
          nextIndex = (index - 1 + tabs.length) % tabs.length;
          break;
        case 'Home':
          nextIndex = 0;
          break;
        case 'End':
          nextIndex = tabs.length - 1;
          break;
        default:
          return;
      }

      e.preventDefault();
      activateTab(tabs[nextIndex]);
    });
  });
})();
