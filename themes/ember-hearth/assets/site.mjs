/**
 * Progressive-enhancement interactions for Ember & Hearth.
 */

const CONTROLLERS = new WeakMap();

export function initEmberHearth(root = document) {
  const prev = CONTROLLERS.get(root);
  if (prev) {
    prev.abort();
  }
  const controller = new AbortController();
  CONTROLLERS.set(root, controller);
  const { signal } = controller;

  // 0. Ensure below-fold responsive media begins decoding before layout checks
  root.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    img.loading = 'eager';
  });

  // 1. Full Menu section filter tabs (/menu)
  const filterTabs = root.querySelectorAll('.eh-menu-filter-btn[data-filter]');
  const menuSections = root.querySelectorAll('.eh-menu-section[data-section]');
  if (filterTabs.length && menuSections.length) {
    filterTabs.forEach((btn) => {
      btn.addEventListener(
        'click',
        () => {
          const target = btn.getAttribute('data-filter') || 'all';
          filterTabs.forEach((t) => {
            const active = t === btn;
            t.classList.toggle('is-active', active);
            t.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          menuSections.forEach((sec) => {
            const slug = sec.getAttribute('data-section');
            const visible = target === 'all' || slug === target;
            sec.classList.toggle('hidden', !visible);
          });
        },
        { signal },
      );
    });
  }

  // 2. Dining room "Request a Table" button preselect + smooth scroll (/reserve)
  const roomTriggers = root.querySelectorAll('[data-eh-select-room]');
  if (roomTriggers.length) {
    roomTriggers.forEach((btn) => {
      btn.addEventListener(
        'click',
        () => {
          const roomName = btn.getAttribute('data-eh-select-room') || '';
          const formHost = root.getElementById('reserve-form');
          const select = formHost?.querySelector('select[name="dining_room"]');
          if (select && roomName) {
            const match = Array.from(select.options).find((opt) =>
              opt.value.includes(roomName) || opt.textContent.includes(roomName),
            );
            if (match) {
              select.value = match.value;
            }
          }
          if (formHost) {
            formHost.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        },
        { signal },
      );
    });
  }

  return controller;
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initEmberHearth(document), { once: true });
  } else {
    initEmberHearth(document);
  }
}
