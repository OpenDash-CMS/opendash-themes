/**
 * Progressive enhancement JS for Aura Dental.
 */

function initFaqTopicFilters(root, signal) {
  const pills = Array.from(root.querySelectorAll('[data-aura-faq-filter]'));
  if (!pills.length) return;

  const groups = Array.from(root.querySelectorAll('.aura-faq-group, [data-aura-faq-group]'));
  const applyFilter = (selected) => {
    for (const pill of pills) {
      const isMatch = pill.getAttribute('data-aura-faq-filter') === selected;
      pill.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      pill.classList.toggle('bg-primary-container', isMatch);
      pill.classList.toggle('text-on-primary', isMatch);
      pill.classList.toggle('shadow-sm', isMatch);
      pill.classList.toggle('bg-surface-container-lowest', !isMatch);
      pill.classList.toggle('text-on-surface-variant', !isMatch);
    }
    for (const group of groups) {
      const cat = group.getAttribute('data-aura-faq-group') || group.id || '';
      const visible = selected === 'all' || cat.split(/\s+/).includes(selected);
      group.classList.toggle('hidden', !visible);
    }
  };

  for (const pill of pills) {
    pill.addEventListener(
      'click',
      () => {
        applyFilter(pill.getAttribute('data-aura-faq-filter') || 'all');
      },
      { signal },
    );
  }
}

export function initAuraDental(root = document) {
  const controller = new AbortController();
  initFaqTopicFilters(root, controller.signal);
  return controller;
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initAuraDental(document), { once: true });
  } else {
    initAuraDental(document);
  }
}
