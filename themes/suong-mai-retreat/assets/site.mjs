/**
 * Progressive enhancements for Suong Mai Retreat.
 * Vanilla ESM module with zero external dependencies.
 */

const CONTROLLERS = new WeakMap();

export function initSite(root = document) {
  const prev = CONTROLLERS.get(root);
  if (prev) {
    prev.abort();
  }
  const controller = new AbortController();
  CONTROLLERS.set(root, controller);
  const { signal } = controller;

  promoteLazyImages(root);
  initVillaGallerySwitcher(root, signal);
  initStayInquiryPrefill(root, signal);
}

function promoteLazyImages(root) {
  for (const img of root.querySelectorAll('img[loading="lazy"]')) {
    img.loading = 'eager';
    img.setAttribute('loading', 'eager');
  }
}

function initVillaGallerySwitcher(root, signal) {
  const mainImg = root.querySelector('#smr-hero-stage img');
  const thumbs = Array.from(root.querySelectorAll('[data-smr-gallery-thumb]'));
  if (!mainImg || thumbs.length === 0) {
    return;
  }

  for (const btn of thumbs) {
    btn.addEventListener(
      'click',
      () => {
        const nextSrc = btn.getAttribute('data-smr-src');
        const nextAlt = btn.getAttribute('data-smr-alt') || mainImg.alt;
        if (!nextSrc) {
          return;
        }
        mainImg.src = nextSrc;
        if (mainImg.parentElement && mainImg.parentElement.tagName === 'PICTURE') {
          for (const source of mainImg.parentElement.querySelectorAll('source')) {
            source.remove();
          }
        }
        mainImg.alt = nextAlt;

        for (const el of thumbs) {
          el.classList.remove('is-active');
          el.setAttribute('aria-pressed', 'false');
        }
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
      },
      { signal },
    );
  }
}

function initStayInquiryPrefill(root, signal) {
  const form = root.querySelector('.builder-contact-form');
  if (!form) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const preVilla = params.get('villa');
  if (preVilla) {
    const select = form.querySelector('select[name="villa_preference"]');
    if (select) {
      const normalized = preVilla.toLowerCase();
      for (const opt of select.options) {
        if (opt.value.toLowerCase().includes(normalized) || opt.text.toLowerCase().includes(normalized.replace(/-/g, ' '))) {
          select.value = opt.value;
          break;
        }
      }
    }
  }

  const expTriggers = root.querySelectorAll('[data-smr-experience]');
  for (const link of expTriggers) {
    link.addEventListener(
      'click',
      () => {
        const key = link.getAttribute('data-smr-experience');
        if (!key) {
          return;
        }
        const cb = form.querySelector(`input[type="checkbox"][name="${key}"]`);
        if (cb instanceof HTMLInputElement) {
          cb.checked = true;
        }
      },
      { signal },
    );
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initSite(document), { once: true });
  } else {
    initSite(document);
  }
}
