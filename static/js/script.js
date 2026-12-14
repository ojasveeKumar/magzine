(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById('theme-toggle');

  // Keep the selected appearance consistent between the landing page and reader.
  let savedTheme = 'light';
  try { savedTheme = localStorage.getItem('ssm-theme') || 'light'; } catch (_) {}
  root.dataset.theme = savedTheme === 'dark' ? 'dark' : 'light';

  function updateThemeButton() {
    if (!themeButton) return;
    const dark = root.dataset.theme === 'dark';
    themeButton.textContent = dark ? '☀' : '◐';
    themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
  }

  if (themeButton) {
    themeButton.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('ssm-theme', root.dataset.theme); } catch (_) {}
      updateThemeButton();
    });
  }
  updateThemeButton();

  const pages = [...document.querySelectorAll('.page')];
  const index = document.getElementById('page-index');
  const count = document.getElementById('page-count');
  const bar = document.getElementById('progress-bar');
  const prev = document.getElementById('prevPage');
  const next = document.getElementById('nextPage');
  const fullscreen = document.getElementById('fullscreen');

  if (fullscreen) fullscreen.addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  });

  if (!pages.length || !index || !prev || !next) return;

  let current = 0;
  pages.forEach((page, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'index-link';
    button.textContent = String(i + 1).padStart(2, '0') + '  ' + (page.dataset.title || 'Page');
    button.addEventListener('click', () => goTo(i));
    index.appendChild(button);
  });
  const links = [...index.querySelectorAll('.index-link')];

  function update() {
    count.textContent = String(current + 1).padStart(2, '0') + ' / ' + String(pages.length).padStart(2, '0');
    bar.style.width = ((current + 1) / pages.length * 100) + '%';
    prev.disabled = current === 0;
    next.disabled = current === pages.length - 1;
    links.forEach((button, i) => button.classList.toggle('active', i === current));
  }
  function goTo(i) {
    current = Math.max(0, Math.min(pages.length - 1, i));
    pages[current].scrollIntoView({ behavior: 'smooth', block: 'start' });
    update();
  }

  prev.addEventListener('click', () => goTo(current - 1));
  next.addEventListener('click', () => goTo(current + 1));
  document.addEventListener('keydown', event => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (event.key === 'ArrowRight' || event.key.toLowerCase() === 's') goTo(current + 1);
    if (event.key === 'ArrowLeft' || event.key.toLowerCase() === 'w') goTo(current - 1);
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) {
        const found = pages.indexOf(visible.target);
        if (found >= 0 && found !== current) { current = found; update(); }
      }
    }, { threshold: [0.35, 0.55, 0.75] });
    pages.forEach(page => observer.observe(page));
  }
  update();
})();
