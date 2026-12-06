// Maison Living progressive enhancement module
document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
  img.loading = 'eager';
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    img.loading = 'eager';
  });

  // Mark active top-level navigation item cleanly based on current path
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  document.querySelectorAll('.ml-header .od-menu a').forEach((link) => {
    try {
      const hrefPath = new URL(link.href, window.location.origin).pathname.replace(/\/+$/, '') || '/';
      if (hrefPath === currentPath || (hrefPath !== '/' && currentPath.startsWith(hrefPath + '/'))) {
        link.setAttribute('aria-current', 'page');
      }
    } catch {
      // Ignore invalid href
    }
  });
});
