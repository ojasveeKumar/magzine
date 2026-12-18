/* Sainik School Mandsaur e-magazine
   Original: page index, progress, keyboard, theme, fullscreen.
   Added: 3D page-flip reader, scroll/flip view switch, zoom, auto page turning,
          bookmarks, share, contents + text search, deep links, print,
          */
(() => {
 'use strict';
 const $ = id => document.getElementById(id);
 const magazine = $('magazine'), indexNav = $('page-index');
 if (!magazine || !indexNav) { initThemeOnly(); return; }

 const allPages = [...magazine.querySelectorAll(':scope > .page')];
 allPages.forEach((p, i) => p.dataset.pid = i);
 const count = $('page-count'), bar = $('progress-bar'), prevBtn = $('prevPage'), nextBtn = $('nextPage');
 const pad = n => String(n).padStart(2, '0');

 /* ---------- storage ---------- */
 const K_BM = 'ssm-bookmarks', K_MODE = 'ssm-view-mode';
 const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
 };
 /* ---------- toast ---------- */
 let toastTimer;
 function toast(msg) {
  const t = $('toast'); if (!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2300);
 }

 const pages = () => allPages;

 /* ---------- state ---------- */
 let mode = store.get(K_MODE, 'flip');
 if (!(window.St && window.St.PageFlip)) mode = 'scroll';
 let current = 0, flip = null, zoom = 1, autoTimer = null;

 /* ---------- side index ---------- */
 function buildIndex() {
  indexNav.innerHTML = '';
  pages().forEach((page, i) => {
   const b = document.createElement('button'); b.type = 'button'; b.className = 'index-link';
   b.textContent = pad(i + 1) + '  ' + (page.dataset.title || 'Page');
   b.addEventListener('click', () => goTo(i));
   indexNav.appendChild(b);
  });
 }

 /* ---------- bookmarks ---------- */
 const bookmarks = () => store.get(K_BM, []);
 const pidAt = i => (pages()[i] || {dataset: {}}).dataset.pid;
 function toggleBookmark() {
  const pid = +pidAt(current); let b = bookmarks();
  b = b.includes(pid) ? b.filter(x => x !== pid) : [...b, pid];
  store.set(K_BM, b); update();
  toast(b.includes(pid) ? 'Page bookmarked' : 'Bookmark removed');
 }

 /* ---------- UI refresh ---------- */
 const isSpread = () => { try { return mode === 'flip' && flip && flip.getOrientation() === 'landscape'; } catch (e) { return false; } };
 function update() {
  const n = pages().length;
  current = Math.max(0, Math.min(n - 1, current));
  let label = pad(current + 1);
  if (isSpread() && current > 0 && current < n - 1) label += '–' + pad(current + 2);
  count.textContent = label + ' / ' + pad(n);
  bar.style.width = ((Math.min(current + (isSpread() && current > 0 && current < n - 1 ? 2 : 1), n)) / n * 100) + '%';
  prevBtn.disabled = current === 0;
  nextBtn.disabled = isSpread() ? current >= n - 2 : current >= n - 1;
  [...indexNav.querySelectorAll('.index-link')].forEach((b, i) => b.classList.toggle('active', i === current || (isSpread() && current > 0 && i === current + 1)));
  const bm = $('bookmarkBtn'); if (bm) { const on = bookmarks().includes(+pidAt(current)); bm.textContent = on ? '★' : '☆'; bm.classList.toggle('on', on); }
  try { history.replaceState(null, '', '#page=' + (current + 1)); } catch (e) {}
 }

 /* ---------- navigation ---------- */
 function goTo(i, instant) {
  const n = pages().length; i = Math.max(0, Math.min(n - 1, i));
  if (mode === 'flip' && flip) {
   try { instant ? flip.turnToPage(i) : flip.flip(i); } catch (e) {}
   current = i;
  } else {
   current = i;
   pages()[i].scrollIntoView({ behavior: instant ? 'auto' : 'smooth', block: 'start' });
  }
  update();
 }
 function next() { if (mode === 'flip' && flip) { try { flip.flipNext(); } catch (e) {} } else goTo(current + 1); }
 function prev() { if (mode === 'flip' && flip) { try { flip.flipPrev(); } catch (e) {} } else goTo(current - 1); }

 /* ---------- flip reader ---------- */
 function flipSize() {
  const stage = $('flipStage');
  const aw = Math.max(260, stage.clientWidth - 20), ah = Math.max(320, stage.clientHeight - 20);
  const portrait = window.innerWidth < 900;
  let pw = portrait ? aw : aw / 2, ph = pw * 297 / 210;
  if (ph > ah) { ph = ah; pw = ph * 210 / 297; }
  return { w: Math.floor(pw), h: Math.floor(ph) };
 }
 function destroyFlip() {
  if (flip) { try { flip.destroy(); } catch (e) {} flip = null; }
  const host = $('flipbook'); if (host) host.innerHTML = '';
 }
 function buildFlip(start) {
  destroyFlip();
  let host = $('flipbook');
  if (!host) { host = document.createElement('div'); host.id = 'flipbook'; $('flipWrap').appendChild(host); }
  pages().forEach(p => {
   const sheet = document.createElement('div'); sheet.className = 'flip-sheet';
   const c = p.cloneNode(true);
   c.removeAttribute('id'); c.classList.add('in-flip');
   c.querySelectorAll('img').forEach(im => im.loading = 'eager');
   sheet.appendChild(c); host.appendChild(sheet);
  });
  const s = flipSize();
  try {
   flip = new window.St.PageFlip(host, {
    width: s.w, height: s.h, size: 'fixed', drawShadow: true, flippingTime: 800,
    usePortrait: true, startZIndex: 0, maxShadowOpacity: .5, showCover: true,
    mobileScrollSupport: false, swipeDistance: 30, showPageCorners: true, useMouseEvents: true
   });
   flip.loadFromHTML(host.querySelectorAll('.flip-sheet'));
   flip.on('flip', e => { current = e.data; update(); });
   flip.on('changeOrientation', () => update());
   if (start > 0) setTimeout(() => { try { flip.turnToPage(start); } catch (e) {} update(); }, 120);
  } catch (err) { flip = null; setMode('scroll', true); toast('Page-flip view unavailable — using scroll view'); }
  applyZoom();
 }
 function applyZoom() {
  if (mode === 'flip') { $('flipWrap').style.transform = 'scale(' + zoom + ')'; magazine.style.zoom = ''; }
  else { magazine.style.zoom = zoom; $('flipWrap').style.transform = ''; }
 }
 function changeZoom(d) {
  zoom = Math.max(.8, Math.min(1.8, Math.round((zoom + d) * 10) / 10));
  applyZoom(); toast('Zoom ' + Math.round(zoom * 100) + '%');
 }

 function setMode(m, silent) {
  stopAuto();
  mode = m; store.set(K_MODE, m);
  document.body.classList.toggle('mode-flip', m === 'flip');
  document.body.classList.toggle('mode-scroll', m === 'scroll');
  const stage = $('flipStage');
  if (m === 'flip') {
   stage.hidden = false; magazine.hidden = true;
   buildFlip(current);
  } else {
   destroyFlip(); stage.hidden = true; magazine.hidden = false;
   applyZoom();
   requestAnimationFrame(() => { if (pages()[current]) pages()[current].scrollIntoView({ block: 'start' }); });
  }
  const vb = $('viewBtn'); if (vb) { vb.textContent = m === 'flip' ? '▤' : '📖'; vb.title = m === 'flip' ? 'Switch to scroll view' : 'Switch to page-flip view'; }
  update();
  if (!silent) toast(m === 'flip' ? 'Page-flip view' : 'Scroll view');
 }

 /* ---------- auto page turning ---------- */
 function stopAuto() { clearInterval(autoTimer); autoTimer = null; const b = $('autoBtn'); if (b) b.textContent = '▶ AUTO'; }
 function toggleAuto() {
  if (autoTimer) { stopAuto(); toast('Auto page turning stopped'); return; }
  $('autoBtn').textContent = '❚❚ AUTO';
  autoTimer = setInterval(() => {
   const n = pages().length, end = isSpread() ? current >= n - 2 : current >= n - 1;
   if (end) { stopAuto(); return; }
   next();
  }, 4500);
  toast('Auto page turning started');
 }

 /* ---------- share ---------- */
 async function share() {
  const url = location.origin + location.pathname + '#page=' + (current + 1);
  try {
   if (navigator.share) await navigator.share({ title: document.title, text: 'Read the Sainik School Mandsaur e-magazine', url });
   else { await navigator.clipboard.writeText(url); toast('Link to this page copied'); }
  } catch (e) { if (e && e.name !== 'AbortError') toast('Could not share this link'); }
 }

 /* ---------- modals ---------- */
 const openModal = id => { $(id).hidden = false; document.body.classList.add('modal-open'); };
 const closeModal = id => { $(id).hidden = true; if (document.querySelectorAll('.modal:not([hidden])').length === 0) document.body.classList.remove('modal-open'); };

 /* contents + search */
 function renderToc(q) {
  const s = (q || '').toLowerCase().trim(), bm = bookmarks(), list = $('tocList');
  const rows = pages().map((p, i) => ({ p, i })).filter(({ p }) => !s || (p.dataset.title + ' ' + p.textContent).toLowerCase().includes(s));
  list.innerHTML = '';
  if (!rows.length) { list.innerHTML = '<p class="toc-empty">No pages match your search.</p>'; return; }
  rows.forEach(({ p, i }) => {
   const b = document.createElement('button'); b.type = 'button'; b.className = 'toc-item';
   const star = bm.includes(+p.dataset.pid) ? '★' : '';
   b.innerHTML = '<span class="toc-num">' + pad(i + 1) + '</span><span class="toc-label"></span><span class="toc-star">' + star + '</span>';
   b.querySelector('.toc-label').textContent = p.dataset.title || 'Page';
   b.addEventListener('click', () => { closeModal('tocModal'); goTo(i); });
   list.appendChild(b);
  });
 }

 /* ---------- wiring ---------- */
 const on = (id, fn) => { const el = $(id); if (el) el.addEventListener('click', fn); };
 on('prevPage', prev); on('nextPage', next); on('autoBtn', toggleAuto);
 on('bookmarkBtn', toggleBookmark); on('shareBtn', share);
 on('zoomInBtn', () => changeZoom(.1)); on('zoomOutBtn', () => changeZoom(-.1));
 on('viewBtn', () => setMode(mode === 'flip' ? 'scroll' : 'flip'));
 on('printBtn', () => window.print());
 on('tocBtn', () => { $('tocSearch').value = ''; renderToc(''); openModal('tocModal'); setTimeout(() => $('tocSearch').focus(), 50); });
 on('closeTocBtn', () => closeModal('tocModal'));
 $('tocSearch').addEventListener('input', e => renderToc(e.target.value));
 document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) closeModal(m.id); }));

 document.addEventListener('keydown', e => {
  const t = document.activeElement;
  if ((t && (['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName) || t.isContentEditable))) return;
  if (e.key === 'Escape') { document.querySelectorAll('.modal:not([hidden])').forEach(m => closeModal(m.id)); return; }
  if (document.body.classList.contains('modal-open')) return;
  const k = e.key.toLowerCase();
  if (e.key === 'ArrowRight' || k === 's') { e.preventDefault(); next(); }
  else if (e.key === 'ArrowLeft' || k === 'w') { e.preventDefault(); prev(); }
  else if (k === 'f') toggleFs();
  else if (k === 'b') toggleBookmark();
  else if (k === '+' || k === '=') changeZoom(.1);
  else if (k === '-') changeZoom(-.1);
 });

 /* scroll view: track visible page */
 const observer = new IntersectionObserver(entries => {
  if (mode !== 'scroll') return;
  const v = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (v) { const f = pages().indexOf(v.target); if (f >= 0 && f !== current) { current = f; update(); } }
 }, { threshold: [.35, .55, .75] });
 allPages.forEach(p => observer.observe(p));

 /* theme + fullscreen (original) */
 const theme = $('theme-toggle');
 if (theme) theme.addEventListener('click', () => { document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; });
 function toggleFs() { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.(); }
 on('fullscreen', toggleFs);
 document.addEventListener('fullscreenchange', () => { if (mode === 'flip') setTimeout(() => buildFlip(current), 150); });

 let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (mode === 'flip') buildFlip(current); }, 280); });

 /* ---------- start ---------- */
 buildIndex();
 const m = /page=(\d+)/.exec(location.hash); if (m) current = Math.max(0, Math.min(pages().length - 1, +m[1] - 1));
 setMode(mode, true);
 if (mode === 'scroll' && current > 0) goTo(current, true);

 function initThemeOnly() {
  const t = document.getElementById('theme-toggle');
  if (t) t.addEventListener('click', () => { document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; });
 }
})();
