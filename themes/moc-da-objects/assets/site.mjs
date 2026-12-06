/**
 * Progressive enhancement module for Moc & Da Objects.
 * Handles detail gallery thumbnail switching and finish swatch syncing
 * on furniture_object specification pages.
 */

function initSpecSheet(root) {
  const mainImage = root.querySelector('#moc-spec-main-media img, #moc-spec-main-image');
  const mainBadge = root.querySelector('#moc-spec-main-caption');
  const thumbButtons = root.querySelectorAll('[data-moc-thumb-src]');

  if (mainImage && thumbButtons.length > 0) {
    thumbButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextSrc = btn.getAttribute('data-moc-thumb-src');
        const nextAlt = btn.getAttribute('data-moc-thumb-alt') || mainImage.alt;
        const nextCaption = btn.getAttribute('data-moc-thumb-caption');
        if (nextSrc) {
          const picture = mainImage.closest('picture');
          if (picture) {
            picture.querySelectorAll('source').forEach((s) => s.remove());
          }
          mainImage.removeAttribute('srcset');
          mainImage.src = nextSrc;
          mainImage.alt = nextAlt;
        }
        if (mainBadge && nextCaption) {
          mainBadge.textContent = nextCaption;
        }
        thumbButtons.forEach((b) => {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
          b.classList.toggle('is-active', b === btn);
        });
      });
    });
  }

  const swatchButtons = root.querySelectorAll('[data-moc-finish]');
  const finishLabel = root.querySelector('#moc-selected-finish-label');
  const finishSelect = root.querySelector('.builder-contact-form select[name="finish"]');
  const finishInput = root.querySelector('.builder-contact-form input[name="finish"]');

  if (swatchButtons.length > 0) {
    swatchButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const finish = btn.getAttribute('data-moc-finish');
        if (!finish) return;
        if (finishLabel) {
          finishLabel.textContent = finish;
        }
        if (finishSelect) {
          for (const opt of finishSelect.options) {
            if (opt.value.toLowerCase() === finish.toLowerCase()) {
              finishSelect.value = opt.value;
              break;
            }
          }
        }
        if (finishInput) {
          finishInput.value = finish;
        }
        swatchButtons.forEach((el) => {
          const active = el === btn;
          el.setAttribute('aria-pressed', active ? 'true' : 'false');
          el.classList.toggle('border-[#3B2F2F]', active);
          el.classList.toggle('bg-[#F8F7F4]', active);
          el.classList.toggle('border-[#DCD8CF]', !active);
          el.classList.toggle('bg-white', !active);
        });
      });
    });
  }

  const skuField = root.querySelector('[data-moc-object-sku]');
  const objectInput = root.querySelector('.builder-contact-form input[name="object_ref"]');
  if (skuField && objectInput && !objectInput.value) {
    objectInput.value = skuField.getAttribute('data-moc-object-sku') || '';
  }
}

if (typeof document !== 'undefined') {
  const promoteLazyImages = () => {
    document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
      img.loading = 'eager';
    });
  };
  promoteLazyImages();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      promoteLazyImages();
      initSpecSheet(document);
    }, { once: true });
  } else {
    initSpecSheet(document);
  }
}
