document.querySelectorAll('img.portfolio-image').forEach(img => {
  img.addEventListener('contextmenu', event => event.preventDefault());
  img.addEventListener('dragstart', event => event.preventDefault());
});

(function () {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function getActiveTheme() {
    const attr = root.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') return attr;
    return mediaQuery.matches ? 'dark' : 'light';
  }

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    const isDark = theme === 'dark';
    const nextLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.setAttribute('aria-label', nextLabel);
    toggle.setAttribute('title', nextLabel);
    if (persist) {
      try {
        localStorage.setItem('calvin-theme', theme);
      } catch (e) {}
    }
  }

  applyTheme(getActiveTheme(), false);

  toggle.addEventListener('click', () => {
    const nextTheme = getActiveTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme, true);
  });

  if (typeof mediaQuery.addEventListener === 'function') {
    mediaQuery.addEventListener('change', event => {
      try {
        if (!localStorage.getItem('calvin-theme')) {
          applyTheme(event.matches ? 'dark' : 'light', false);
        }
      } catch (e) {
        applyTheme(event.matches ? 'dark' : 'light', false);
      }
    });
  }
})();
