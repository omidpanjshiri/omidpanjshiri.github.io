(() => {
  const initMenu = () => {
    const menu = document.querySelector('.header .menu');
    const nav = document.querySelector('.header nav');
    if (!menu || !nav) return;

    const closeMenu = () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
    };

    menu.setAttribute('type', 'button');
    menu.setAttribute('aria-controls', 'site-navigation');
    menu.setAttribute('aria-expanded', 'false');
    nav.id = 'site-navigation';

    menu.addEventListener('click', (event) => {
      event.preventDefault();
      const isOpen = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 620) closeMenu();
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMenu, { once: true });
  } else {
    initMenu();
  }

  const updateYear = () => {
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateYear, { once: true });
  } else {
    updateYear();
  }
})();
