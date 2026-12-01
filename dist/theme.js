(() => {
  'use strict';
  const key = 'cites-ghana.theme';
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = 'system';
  try { const saved = localStorage.getItem(key); if (['light', 'dark', 'system'].includes(saved)) preference = saved; } catch (_) {}
  function apply() {
    const theme = preference === 'system' ? (media.matches ? 'dark' : 'light') : preference;
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#0b1712' : '#f7faf6';
    document.querySelectorAll('.theme-select').forEach(select => { select.value = preference; });
  }
  apply();
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.querySelectorAll('.theme-select').forEach(select => select.addEventListener('change', () => {
      if (!['system', 'light', 'dark'].includes(select.value)) return;
      preference = select.value;
      try { localStorage.setItem(key, preference); } catch (_) {}
      apply();
    }));
  });
  media.addEventListener('change', () => { if (preference === 'system') apply(); });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      preference = ['light', 'dark', 'system'].includes(event.newValue) ? event.newValue : 'system';
      apply();
    }
  });
})();
