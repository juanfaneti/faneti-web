/* ====================================================
   FANETI — Cookie Consent Banner
   ==================================================== */

(function () {
  const STORAGE_KEY = 'faneti_cookie_consent';

  function getConsent() {
    try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
  }

  function setConsent(value) {
    try { localStorage.setItem(STORAGE_KEY, value); } catch {}
  }

  function dismiss(banner) {
    banner.classList.add('cookie-banner--hidden');
    banner.addEventListener('transitionend', () => banner.remove(), { once: true });
  }

  function init() {
    if (getConsent()) return;

    const banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-modal', 'false');
    banner.setAttribute('aria-label', 'Aviso de cookies');

    banner.innerHTML = `
      <div class="cookie-banner__inner">
        <div class="cookie-banner__icon" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="14" cy="14" r="12" stroke="currentColor" stroke-width="1.8"/>
            <circle cx="9"  cy="11" r="2" fill="currentColor"/>
            <circle cx="17" cy="9"  r="1.5" fill="currentColor"/>
            <circle cx="18" cy="17" r="2" fill="currentColor"/>
            <circle cx="11" cy="18" r="1.5" fill="currentColor"/>
            <circle cx="14" cy="14" r="1" fill="currentColor"/>
          </svg>
        </div>
        <div class="cookie-banner__text">
          <p class="cookie-banner__title">Este sitio web usa cookies</p>
          <p class="cookie-banner__desc">
            Utilizamos cookies técnicas estrictamente necesarias para el funcionamiento del sitio.
            No usamos cookies de publicidad ni de analítica.
            <a href="cookies.html" class="cookie-banner__link">Más información</a>
          </p>
        </div>
        <div class="cookie-banner__actions">
          <button class="cookie-banner__btn cookie-banner__btn--reject" id="cookie-reject" type="button">
            Solo esenciales
          </button>
          <button class="cookie-banner__btn cookie-banner__btn--accept" id="cookie-accept" type="button">
            Aceptar todas
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(banner);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => banner.classList.add('cookie-banner--visible'));
    });

    banner.querySelector('#cookie-accept').addEventListener('click', () => {
      setConsent('accepted');
      dismiss(banner);
    });

    banner.querySelector('#cookie-reject').addEventListener('click', () => {
      setConsent('essential');
      dismiss(banner);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
