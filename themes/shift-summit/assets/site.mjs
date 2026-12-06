// SHIFT Summit 2026 — Progressive Enhancements (Zero External Dependencies)

function initScheduleTrackFilters() {
  const roots = document.querySelectorAll('[data-shift-session-list]');
  roots.forEach((root) => {
    const buttons = root.querySelectorAll('[data-shift-track-filter]');
    const rows = root.querySelectorAll('[data-shift-session-row]');
    const countEl = root.querySelector('[data-shift-session-count]');
    if (!buttons.length || !rows.length) return;

    const applyFilter = (track) => {
      let visible = 0;
      rows.forEach((row) => {
        const rowTracks = (row.getAttribute('data-track-slugs') || '').split(/\s+/).filter(Boolean);
        const match = track === 'all' || rowTracks.includes(track);
        row.hidden = !match;
        row.classList.toggle('hidden', !match);
        if (match) visible += 1;
      });
      if (countEl) {
        countEl.textContent = String(visible);
      }
      buttons.forEach((btn) => {
        const active = btn.getAttribute('data-shift-track-filter') === track;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.classList.toggle('is-active', active);
      });
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-shift-track-filter') || 'all';
        applyFilter(selected);
      });
    });
  });

  document.addEventListener('click', (event) => {
    const resetTrigger = event.target.closest('[data-shift-reset-tracks]');
    if (!resetTrigger) return;
    document.querySelectorAll('[data-shift-track-filter="all"]').forEach((btn) => btn.click());
  });
}

function initPricingTierSelection() {
  const links = document.querySelectorAll('.od-block-pricing-card a[href="#register-form"], .od-pricing-card a[href="#register-form"]');
  if (!links.length) return;

  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      const card = link.closest('.od-block-pricing-card, .od-pricing-card');
      const formSection = document.getElementById('register-form');
      if (!card || !formSection) return;

      const title = (card.querySelector('h2, h3')?.textContent || '').toLowerCase();
      const tierSelect = formSection.querySelector('select[name="pass_tier"]');
      const qtySelect = formSection.querySelector('select[name="quantity"]');

      if (tierSelect) {
        let targetVal = '';
        if (title.includes('team')) targetVal = 'Team 3+ $390';
        else if (title.includes('student')) targetVal = 'Student & Independent Stipend $120';
        else targetVal = 'Individual $490';
        for (const opt of tierSelect.options) {
          if (opt.value === targetVal || opt.text.toLowerCase().includes(targetVal.toLowerCase().split(' ')[0])) {
            tierSelect.value = opt.value;
            break;
          }
        }
      }
      if (qtySelect) {
        qtySelect.value = title.includes('team') ? '3' : '1';
      }

      event.preventDefault();
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const firstInput = formSection.querySelector('input:not([type="hidden"])');
      if (firstInput) {
        setTimeout(() => firstInput.focus({ preventScroll: true }), 250);
      }
    });
  });
}

function promoteLazyImagesForViewportCheck() {
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    img.loading = 'eager';
    img.setAttribute('loading', 'eager');
  });
}

promoteLazyImagesForViewportCheck();

document.addEventListener('DOMContentLoaded', () => {
  promoteLazyImagesForViewportCheck();
  initScheduleTrackFilters();
  initPricingTierSelection();
});
