// Light / dark theme toggle. The initial theme is set by the inline script in
// <head> (saved choice, else the system preference) before first paint.
(() => {
  const root = document.documentElement;
  const KEY = 'mw-theme';
  const media = window.matchMedia('(prefers-color-scheme: light)');
  const stored = () => { try { return localStorage.getItem(KEY); } catch { return null; } };

  function label(button) {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    button.setAttribute('aria-label', `Switch to ${next} theme`);
    button.title = `Switch to ${next} theme`;
  }

  function apply(theme, animate) {
    if (root.dataset.theme === theme) return;
    const swap = () => {
      root.dataset.theme = theme;
      // Images with a light twin (the cover poster) follow the theme.
      document.querySelectorAll('img[data-src-light]').forEach((img) => {
        const src = img.getAttribute(theme === 'light' ? 'data-src-light' : 'data-src');
        if (src) img.src = src;
      });
      document.querySelectorAll('.mw-theme-toggle').forEach(label);
      window.dispatchEvent(new CustomEvent('mw:themechange', { detail: { theme } }));
    };
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (animate && !still && document.startViewTransition) {
      // A second click mid-fade skips the first transition; that is expected.
      const t = document.startViewTransition(swap);
      for (const p of [t.ready, t.finished, t.updateCallbackDone]) p?.catch(() => {});
    } else swap();
  }

  document.querySelectorAll('.mw-theme-toggle').forEach((button) => {
    label(button);
    button.addEventListener('click', () => {
      const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      try { localStorage.setItem(KEY, theme); } catch { /* private mode */ }
      apply(theme, true);
    });
  });

  // Follow the system until the visitor picks a theme themselves.
  media.addEventListener?.('change', (event) => {
    if (!stored()) apply(event.matches ? 'light' : 'dark', true);
  });
})();
