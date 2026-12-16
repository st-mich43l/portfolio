(() => {
  const root = document.documentElement;
  const storageKey = 'mich43l-theme';
  root.classList.add('js');
  let mode = 'system';
  try {
    mode = localStorage.getItem(storageKey) || 'system';
  } catch {
    /* Storage can be unavailable in private contexts. */
  }
  const media = window.matchMedia('(prefers-color-scheme: light)');
  const apply = () => {
    const theme = mode === 'system' ? (media.matches ? 'light' : 'dark') : mode;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'light' ? '#faf9fc' : '#0d0a15');
  };
  apply();
  document.addEventListener('DOMContentLoaded', () => {
    for (const option of document.querySelectorAll('[data-theme-option]')) {
      option.checked = option.value === mode;
      option.addEventListener('change', () => {
        mode = option.value;
        try {
          localStorage.setItem(storageKey, mode);
        } catch {
          /* The selected mode still applies for this page. */
        }
        apply();
      });
    }
  });
  media.addEventListener?.('change', () => {
    if (mode === 'system') apply();
  });
})();
