(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const MAG = document.body.dataset.magazineUrl || '/magazine';

  /* ---------- theme ---------- */
  $('#theme-toggle').addEventListener('click', () => {
    const r = document.documentElement;
    r.dataset.theme = r.dataset.theme === 'light' ? 'dark' : 'light';
  });

  /* ---------- 3D book: mouse tilt, drag to rotate, open on click ---------- */
  const scene = $('#scene'), stage = $('#stage'), book = $('#book'), fade = $('#fade');
  let baseY = -26, baseX = 8;          // resting angle
  let tx = 0, ty = 0;                  // target tilt from mouse
  let cx = 0, cy = 0;                  // eased tilt
  let dragX = 0, dragY = 0;            // drag offset
  let dragging = false, sx = 0, sy = 0, moved = 0, opening = false;

  scene.addEventListener('pointermove', e => {
    const r = scene.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - .5) * 30;
    ty = -((e.clientY - r.top) / r.height - .5) * 18;
    if (dragging) {
      dragX += (e.clientX - sx) * .5;
      dragY -= (e.clientY - sy) * .3;
      moved += Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy);
      sx = e.clientX; sy = e.clientY;
    }
  });
  scene.addEventListener('pointerleave', () => { tx = 0; ty = 0; });
  scene.addEventListener('pointerdown', e => {
    dragging = true; moved = 0; sx = e.clientX; sy = e.clientY;
    scene.classList.add('dragging');
  });
  addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false; scene.classList.remove('dragging');
    if (moved < 8) openMagazine();     // a click, not a drag
    else { dragX *= .35; dragY *= .35; }
  });
  scene.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openMagazine(); }
  });
  scene.addEventListener('click', e => e.preventDefault(), true);

  function openMagazine() {
    if (opening) return;
    opening = true;
    book.classList.add('open');
    dragX = 0; dragY = 0; baseY = -8; baseX = 4;
    setTimeout(() => fade.classList.add('on'), 650);
    setTimeout(() => { location.href = MAG; }, 1100);
  }
  $('#enter').addEventListener('click', e => { e.preventDefault(); openMagazine(); });

  (function loop() {
    cx += (tx + dragX - cx) * .08;
    cy += (ty + dragY - cy) * .08;
    stage.style.transform = `rotateX(${baseX + cy}deg) rotateY(${baseY + cx}deg)`;
    requestAnimationFrame(loop);
  })();

  /* ---------- 3D tilt on the value cards ---------- */
  document.querySelectorAll('.tilt').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `rotateX(${-y * 22}deg) rotateY(${x * 26}deg) translateZ(14px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  /* ---------- cursor glow ---------- */
  const glow = $('#glow');
  addEventListener('pointermove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });

  /* ---------- golden dust particles with depth parallax ---------- */
  const cv = $('#dust'), ctx = cv.getContext('2d');
  let W, H, pts = [], mx = 0, my = 0;
  function size() {
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    pts = Array.from({ length: Math.min(90, Math.floor(W / 16)) }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      z: Math.random() * .9 + .1, v: Math.random() * .3 + .1
    }));
  }
  size();
  addEventListener('resize', size);
  addEventListener('pointermove', e => { mx = e.clientX / W - .5; my = e.clientY / H - .5; });
  (function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      p.y -= p.v * p.z;
      if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
      const x = p.x + mx * 60 * p.z, y = p.y + my * 40 * p.z;
      ctx.beginPath(); ctx.arc(x, y, p.z * 2.2, 0, 6.283);
      ctx.fillStyle = `rgba(214,174,105,${.15 + p.z * .5})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  })();
})();