// Theme for pages embedded in index.html (iframes). Follows the parent
// page live; opened on their own, they use the saved choice or the system.
(() => {
  const root = document.documentElement;
  let host = null;
  try { if (window.parent !== window) host = window.parent.document.documentElement; } catch { host = null; }
  function read() {
    const fromHost = host && host.getAttribute('data-theme');
    if (fromHost === 'light' || fromHost === 'dark') return fromHost;
    try {
      const saved = localStorage.getItem('mw-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch { /* storage blocked */ }
    return window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  const sync = () => root.setAttribute('data-theme', read());
  sync();
  if (host) new MutationObserver(sync).observe(host, { attributes: true, attributeFilter: ['data-theme'] });
  else window.addEventListener('storage', (event) => { if (event.key === 'mw-theme') sync(); });
})();
