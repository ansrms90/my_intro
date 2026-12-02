(() => {
  'use strict';
  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  const menuButton = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('#mobile-nav');
  if (menuButton && mobileNav) {
    const closeMenu = () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', '메뉴 열기');
      mobileNav.hidden = true;
    };
    menuButton.addEventListener('click', () => {
      const willOpen = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(willOpen));
      menuButton.setAttribute('aria-label', willOpen ? '메뉴 닫기' : '메뉴 열기');
      mobileNav.hidden = !willOpen;
    });
    mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  }

  const copyButton = document.querySelector('[data-copy-email]');
  if (copyButton) {
    copyButton.addEventListener('click', async () => {
      const email = copyButton.dataset.copyEmail;
      try {
        await navigator.clipboard.writeText(email);
        copyButton.textContent = '복사되었습니다 ✓';
        window.setTimeout(() => { copyButton.innerHTML = '주소 복사 <span aria-hidden="true">⧉</span>'; }, 2200);
      } catch (_) {
        window.location.href = `mailto:${email}`;
      }
    });
  }
})();
