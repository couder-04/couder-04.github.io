(() => {
  const $ = q => document.querySelector(q);
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- theme ---------- */
  const themeBtn = $('#theme');
  const showTheme = () => {
    const night = root.dataset.theme === 'night';
    themeBtn.textContent = night ? 'Morning' : 'Night';
    themeBtn.setAttribute('aria-label', night ? 'Switch to morning' : 'Switch to night');
    themeBtn.removeAttribute('aria-pressed');
    $('#meta-theme').content = night ? '#0c1526' : '#79b8e0';
  };
  themeBtn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night';
    try { localStorage.setItem('pt_theme', root.dataset.theme); } catch (e) { /* private mode */ }
    showTheme();
  });
  showTheme();

  /* ---------- navigation ---------- */
  const nav = $('#nav'), menuBtn = $('#menu-btn');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Close' : 'Menu';
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $('#menu').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });
  const links = [...document.querySelectorAll('#menu a')];
  const spy = new IntersectionObserver(entries => entries.forEach(en => {
    const a = links.find(l => l.hash === `#${en.target.id}`);
    if (en.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  }), { rootMargin: '-45% 0px -54%' });
  links.forEach(a => spy.observe($(a.hash)));

  /* ---------- hero parallax ---------- */
  const layers = [...document.querySelectorAll('[data-depth]')];
  let queued = false;
  const parallax = () => {
    queued = false;
    if (scrollY < innerHeight * 1.2) layers.forEach(l => { l.style.transform = `translateY(${Math.round(scrollY * l.dataset.depth / 4) * 4}px)`; });
  };
  addEventListener('scroll', () => {
    if (!queued && !calm.matches) { queued = true; requestAnimationFrame(parallax); }
  }, { passive: true });

  /* ---------- robot dog run ---------- */
  const canvas = $('#run'), ctx = canvas.getContext('2d');
  const runBtn = $('#run-btn'), scoreEl = $('#run-score');
  const U = 4, H = 70, GROUND = 48, DOG_X = 14, DOG_W = 30;
  let W = 300, mode = 'idle', dist = 0, speed = 3, y = 0, vy = 0, crates = [], nextCrate = 0, shown = false, last = 0, frame = 0, best = 0;
  try { best = Number(localStorage.getItem('pt_best')) || 0; } catch (e) { /* private mode */ }

  const rect = (c, x, yy, w, h) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(yy), w, h); };
  const wheel = (x, yy, tyre, hub) => {
    rect(tyre, x + 1, yy, 5, 7); rect(tyre, x, yy + 1, 7, 5); rect(hub, x + 2, yy + 2, 3, 3);
    if (Math.floor(dist * 3) % 2) rect(tyre, x + 3, yy + 2, 1, 3); else rect(tyre, x + 2, yy + 3, 3, 1);
  };
  const dog = () => {
    const step = mode === 'over' || calm.matches && mode === 'idle' ? 0 : Math.floor(dist * 1.6) % 2;
    const top = GROUND - 24 - y - step, x = DOG_X, air = y > 0 ? 2 : 0;
    const ink = '#1b2a41', leg = '#8a95a3';
    [[x + 7, leg, 1 - step], [x + 24, leg, step], [x + 3, ink, step], [x + 20, ink, 1 - step]].forEach(([lx, c, lift]) => {
      const foot = GROUND - 7 - y - lift + air;
      rect(c, lx + 2, top + 9, 2, 4); rect(c, lx, top + 12, 2, 4); rect(c, lx + 1, foot - 3, 3, 4);
      wheel(lx, foot, c, c === ink ? '#e8502b' : '#c9d0d8');
    });
    rect(ink, x + 2, top + 2, 25, 9); rect('#f6f4ee', x + 3, top + 3, 23, 7); rect('#e8502b', x + 5, top + 5, 12, 2);
    rect(ink, x + 23, top - 1, 9, 9); rect('#2c3d59', x + 24, top, 7, 7);
    if (mode === 'over') { rect('#ff8a65', x + 25, top + 3, 2, 1); rect('#ff8a65', x + 28, top + 3, 2, 1); }
    else { rect('#7fe3f5', x + 25, top + 2, 2, 2); rect('#7fe3f5', x + 28, top + 2, 2, 2); }
  };
  const draw = () => {
    const night = root.dataset.theme === 'night';
    ctx.clearRect(0, 0, W, H);
    rect(night ? '#1d3a46' : '#5e9288', 0, GROUND, W, 3);
    rect(night ? '#15222e' : '#6b4a32', 0, GROUND + 3, W, H);
    const off = dist * 12;
    for (let i = -1; i < W / 12 + 1; i++) {
      const gx = i * 12 - off % 12, seed = (i + Math.floor(off / 12)) * 7919 % 13;
      rect(night ? '#2a4f58' : '#4e8a80', gx, GROUND - (seed % 3 ? 1 : 2), 2, 2);
      rect(night ? '#1d2e3d' : '#7d5a40', gx + seed % 7, GROUND + 6 + seed, 4, 1);
    }
    crates.forEach(c => {
      const cx = c.at - off;
      rect('#5a3b22', cx, GROUND - c.h, c.w, c.h); rect('#c98f5a', cx + 1, GROUND - c.h + 1, c.w - 2, c.h - 2);
      rect('#8f5f3b', cx + 1, GROUND - Math.ceil(c.h / 2), c.w - 2, 1);
    });
    dog();
  };
  const start = () => {
    mode = 'run'; dist = 0; speed = 3; y = 0; vy = 0; crates = []; nextCrate = W + 40;
    runBtn.textContent = 'Jump';
    kick();
  };
  const jump = () => { if (mode !== 'run') start(); else if (y === 0) vy = 92; };
  const crash = () => {
    mode = 'over';
    best = Math.max(best, Math.floor(dist));
    try { localStorage.setItem('pt_best', best); } catch (e) { /* private mode */ }
    runBtn.textContent = 'Run again';
    scoreEl.textContent = `${Math.floor(dist)} m. Best: ${best} m`;
  };
  const tick = now => {
    frame = 0;
    const dt = Math.min(.04, (now - last) / 1000 || 0);
    last = now;
    if (mode === 'run') {
      speed = Math.min(7.5, speed + dt * .09); // the real robot tops out at 7.5 m/s in simulation
      dist += speed * dt * 1.7;
      if (vy || y > 0) { y += vy * dt; vy -= 270 * dt; if (y <= 0) { y = 0; vy = 0; } }
      const off = dist * 12;
      if (off + W > nextCrate) {
        crates.push({ at: nextCrate + 10, w: 7 + Math.floor(Math.random() * 5), h: 7 + Math.floor(Math.random() * 5) });
        nextCrate += 75 + speed * 9 + Math.random() * 90;
      }
      crates = crates.filter(c => c.at + c.w > off - 10);
      if (crates.some(c => c.at - off < DOG_X + DOG_W - 4 && c.at + c.w - off > DOG_X + 4 && y < c.h - 2)) crash();
      else if (mode === 'run') scoreEl.textContent = `${Math.floor(dist)} m at ${speed.toFixed(1)} m/s`;
    } else if (mode === 'idle') dist += dt * 1.6;
    draw();
    if (shown && mode !== 'over' && !(mode === 'idle' && calm.matches)) kick();
  };
  function kick() { if (!frame) frame = requestAnimationFrame(tick); }
  const size = () => {
    W = Math.ceil(canvas.clientWidth / U);
    canvas.width = W; canvas.height = H;
    draw();
  };
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([e]) => { shown = e.isIntersecting; if (shown) kick(); }).observe(canvas);
  canvas.addEventListener('pointerdown', jump);
  runBtn.addEventListener('pointerdown', e => { e.preventDefault(); jump(); });
  runBtn.addEventListener('click', e => { if (e.detail === 0) jump(); }); // keyboard and assistive tech
  addEventListener('keydown', e => {
    if (e.code !== 'Space' && e.code !== 'ArrowUp') return;
    const onGame = document.activeElement === canvas;
    const free = document.activeElement === document.body && mode === 'run' && shown;
    if (onGame || free) { e.preventDefault(); if (!e.repeat) jump(); }
  });

  /* ---------- open source: bundled copy first, then the daily data in the profile repo ---------- */
  const RAW = 'https://raw.githubusercontent.com/couder-04/couder-04/main/';
  let oss = null, view = 'merged';
  const safe = u => (/^https:\/\//.test(u) ? esc(u) : '#');
  const count = n => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n);
  const render = () => {
    $('#oss-tabs').innerHTML = [['merged', 'Merged', oss.merged_count], ['open', 'In review', oss.open_count]]
      .map(([id, label, n]) => `<button class="btn small" type="button" data-view="${id}" aria-pressed="${id === view}">${label} ${Number(n)}</button>`).join('');
    $('#oss-list').innerHTML = oss[view].map(g => `
      <article class="pr">
        <img src="${safe(g.avatar)}" alt="" width="48" height="48" loading="lazy" />
        <div><h3><a href="https://github.com/${esc(g.repo)}" target="_blank" rel="noopener">${esc(g.name)}</a></h3><span>${esc(g.org)}, ${count(Number(g.stars))} stars</span></div>
        <ul class="prs">${g.prs.map(p => `<li><a href="${safe(p.url)}" target="_blank" rel="noopener"><b>#${Number(p.number)}</b> ${esc(p.title)}</a></li>`).join('')}</ul>
      </article>`).join('');
  };
  $('#oss-tabs').addEventListener('click', e => {
    const b = e.target.closest('[data-view]');
    if (!b) return;
    view = b.dataset.view;
    render();
    $(`[data-view="${view}"]`).focus();
  });
  const get = (url, kind) => fetch(url).then(r => (r.ok ? r[kind]() : Promise.reject(new Error(r.status))));
  const refresh = async () => {
    try { oss = await get('oss.json', 'json'); render(); } catch (e) { /* keep the GitHub link */ }
    const live = await get(`${RAW}data/oss.json`, 'json');
    if (oss && live.updated <= oss.updated) return;
    oss = live;
    render();
    for (const [id, file] of [['#desk', 'desk'], ['#ridge', 'ridgeline']]) {
      const svg = await get(`${RAW}assets/${file}.svg`, 'text');
      $(id).src = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    }
  };
  refresh().catch(() => {});

  /* ---------- copy email ---------- */
  $('#copy').addEventListener('click', async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText('parth04pt@gmail.com'); b.textContent = 'Copied'; }
    catch (err) { b.textContent = 'Copy failed'; }
    setTimeout(() => { b.textContent = 'Copy email'; }, 1800);
  });
})();
