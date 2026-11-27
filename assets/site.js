// dellarocca.mx — theme toggle + experience filter. The page works without this file.
(() => {
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: dark)');

  // ——— Theme ———
  const btn = document.querySelector('[data-theme-toggle]');
  const stored = () => {
    try { return localStorage.getItem('theme'); } catch { return null; }
  };
  const isDark = () => {
    const t = root.getAttribute('data-theme');
    return t ? t === 'dark' : media.matches;
  };
  const syncButton = () => {
    if (!btn) return;
    btn.setAttribute('aria-label', isDark() ? btn.dataset.toLight : btn.dataset.toDark);
  };
  if (btn) {
    btn.hidden = false;
    btn.addEventListener('click', () => {
      const next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch {}
      syncButton();
    });
  }
  media.addEventListener?.('change', () => {
    if (!stored()) syncButton();
  });
  syncButton();

  // ——— Experience filter ———
  const group = document.querySelector('[data-filters]');
  const roles = [...document.querySelectorAll('[data-tags]')];
  const status = document.querySelector('[data-filter-status]');
  if (group && roles.length) {
    group.hidden = false;
    const buttons = [...group.querySelectorAll('button[data-filter]')];
    group.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-filter]');
      if (!b) return;
      const f = b.dataset.filter;
      buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      let shown = 0;
      roles.forEach((r) => {
        const match = f === 'all' || r.dataset.tags.split(' ').includes(f);
        r.classList.toggle('is-dim', !match);
        if (match) shown++;
      });
      if (status) {
        status.textContent = f === 'all' ? '' : `${status.dataset.prefix} ${b.textContent.trim()}: ${shown}`;
      }
    });
  }
})();
