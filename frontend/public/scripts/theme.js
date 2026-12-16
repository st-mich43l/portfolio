(() => {
  const root = document.documentElement;
  let mode = 'system';
  try {
    mode = localStorage.getItem('mich43l-theme') || 'system';
  } catch {
    /* Storage can be unavailable in private contexts. */
  }
  const media = window.matchMedia('(prefers-color-scheme: light)');
  const apply = () => {
    const theme = mode === 'system' ? (media.matches ? 'light' : 'dark') : mode;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
  };
  apply();
  document.addEventListener('DOMContentLoaded', () => {
    const select = document.querySelector('[data-theme-select]');
    if (!select) return;
    select.value = mode;
    select.addEventListener('change', () => {
      mode = select.value;
      try {
        localStorage.setItem('mich43l-theme', mode);
      } catch {
        /* The selected mode still applies for this page. */
      }
      apply();
    });
  });
  media.addEventListener?.('change', () => {
    if (mode === 'system') apply();
  });
})();
