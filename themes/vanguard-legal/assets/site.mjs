/**
 * Vanguard Legal progressive enhancement bundle (zero external dependencies).
 */

export function initSite(root = document) {
  // Wrap wide tables inside .vl-prose in bounded horizontal scroll containers
  const proseTables = root.querySelectorAll('.vl-prose table');
  for (const table of proseTables) {
    if (!table.parentElement || !table.parentElement.classList.contains('vl-table-scroll')) {
      const wrapper = document.createElement('div');
      wrapper.className = 'vl-table-scroll';
      table.parentNode?.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    }
  }

  // Ensure core/menu mobile drawer closes on link navigation
  const drawers = root.querySelectorAll('dialog[data-od-menu-drawer="1"]');
  for (const dlg of drawers) {
    if (dlg.dataset.vlBound === '1') continue;
    dlg.dataset.vlBound = '1';
    dlg.addEventListener('click', (event) => {
      if (event.target instanceof Element && event.target.closest('a[href]')) {
        if (typeof dlg.close === 'function' && dlg.open) {
          dlg.close();
        }
      }
    });
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initSite(document), { once: true });
  } else {
    initSite(document);
  }
}
