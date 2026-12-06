/**
 * The Meridian — Progressive Broadsheet Enhancements
 * Eager local plate loading, accessible mobile section drawer, keyboard '/' search shortcut,
 * copy-link clipboard action, and article TOC active highlight.
 */

function initEagerLocalPlates() {
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    img.loading = 'eager';
  });
}

function initMobileDrawer() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const drawer = document.getElementById('tm-mobile-drawer');
  const backdrop = document.querySelector('[data-menu-backdrop]');
  const closeBtn = drawer ? drawer.querySelector('[data-drawer-close]') : null;
  if (!toggle || !drawer) {
    return;
  }

  let isOpen = false;

  const setOpen = (open, returnFocus = false) => {
    isOpen = open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    drawer.hidden = !open;
    if (backdrop) {
      backdrop.hidden = !open;
    }
    if (open) {
      document.documentElement.style.overflow = 'hidden';
      const firstFocusable = closeBtn || drawer.querySelector('a, button');
      if (firstFocusable) {
        firstFocusable.focus();
      }
    } else {
      document.documentElement.style.overflow = '';
      if (returnFocus) {
        toggle.focus();
      }
    }
  };

  toggle.addEventListener('click', () => setOpen(!isOpen, !isOpen));

  if (closeBtn) {
    closeBtn.addEventListener('click', () => setOpen(false, true));
  }

  if (backdrop) {
    backdrop.addEventListener('click', () => setOpen(false, true));
  }

  drawer.addEventListener('click', (event) => {
    if (event.target && event.target.closest('a')) {
      setOpen(false, false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      setOpen(false, true);
    }
  });
}

function initSearchShortcut() {
  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }
    const active = document.activeElement;
    if (active && ['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName)) {
      return;
    }
    if (active && active.isContentEditable) {
      return;
    }
    const input = document.querySelector('header input[type="search"], main input[type="search"]');
    if (input) {
      event.preventDefault();
      input.focus();
    }
  });
}

function initCopyLinkButtons() {
  const buttons = document.querySelectorAll('[data-copy-link]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetUrl = window.location.href;
      const feedbackId = btn.getAttribute('data-copy-feedback');
      const feedback = feedbackId ? document.getElementById(feedbackId) : null;

      const showFeedback = () => {
        if (!feedback) return;
        feedback.textContent = 'Copied!';
        feedback.classList.remove('opacity-0');
        window.setTimeout(() => {
          feedback.classList.add('opacity-0');
        }, 1800);
      };

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(targetUrl).then(showFeedback).catch(showFeedback);
      } else {
        showFeedback();
      }
    });
  });
}

function initArticleToc() {
  const prose = document.querySelector('.tm-article-prose');
  const tocList = document.getElementById('tm-toc-list');
  const tocWrap = document.getElementById('tm-toc-rail');
  if (!prose || !tocList) {
    return;
  }

  const headings = Array.from(prose.querySelectorAll('h2, h3'));
  if (!headings.length) {
    if (tocWrap) tocWrap.hidden = true;
    return;
  }

  const usedIds = new Set(Array.from(document.querySelectorAll('[id]')).map((el) => el.id));
  const slugify = (txt) =>
    txt
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-') || 'section';

  tocList.textContent = '';
  const links = [];

  headings.forEach((heading, idx) => {
    if (!heading.id) {
      const base = slugify(heading.textContent || `section-${idx + 1}`);
      let candidate = base;
      let n = 2;
      while (usedIds.has(candidate)) {
        candidate = `${base}-${n++}`;
      }
      usedIds.add(candidate);
      heading.id = candidate;
    }

    const li = document.createElement('li');
    if (heading.tagName === 'H3') {
      li.className = 'pl-3';
    }
    const a = document.createElement('a');
    a.href = `#${heading.id}`;
    a.textContent = (heading.textContent || '').trim();
    a.className =
      idx === 0
        ? 'tm-toc-link block pl-3 border-l-2 border-[#1D4ED8] text-[#1D4ED8] font-medium transition-colors'
        : 'tm-toc-link block pl-3 border-l-2 border-transparent text-[#434655] hover:text-[#1D4ED8] transition-colors';

    a.addEventListener('click', () => {
      links.forEach((other) => {
        other.classList.remove('border-[#1D4ED8]', 'text-[#1D4ED8]', 'font-medium');
        other.classList.add('border-transparent', 'text-[#434655]');
      });
      a.classList.remove('border-transparent', 'text-[#434655]');
      a.classList.add('border-[#1D4ED8]', 'text-[#1D4ED8]', 'font-medium');
    });

    li.appendChild(a);
    tocList.appendChild(li);
    links.push(a);
  });
}

function initActiveNavLinks() {
  const cur = window.location.pathname.replace(/\/+$/, '') || '/';
  document.querySelectorAll('.tm-nav-link, .tm-drawer-link').forEach((link) => {
    const href = (link.getAttribute('href') || '').split('#')[0].split('?')[0].replace(/\/+$/, '') || '/';
    if (href === cur) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });
}

function bootstrap() {
  initEagerLocalPlates();
  initActiveNavLinks();
  initMobileDrawer();
  initSearchShortcut();
  initCopyLinkButtons();
  initArticleToc();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
