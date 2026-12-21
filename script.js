/* ============================================================
   script.js: renders everything from data.js + makes it move
   ============================================================ */
(() => {
  const S = window.SITE;
  const P = S.profile;
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const gh = r => `https://github.com/${r}`;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- render ---------------- */
  $('[data-name="first"]').textContent = P.first;
  const last = $('[data-name="last"]');
  last.textContent = P.last; last.dataset.text = P.last;
  $$('[data-bind]').forEach(el => {
    const k = el.dataset.bind;
    if (k === 'bio') el.innerHTML = P.bio.map(p => `<p>${p}</p>`).join('');
    else el.textContent = P[k];
  });
  $$('[data-link]').forEach(a => a.href = P.links[a.dataset.link]);
  $('#highlights').innerHTML = S.highlights.map(h => `<li>${h}</li>`).join('');
  $('#year').textContent = new Date().getFullYear();

  const linkSet = [
    ['resume ↗', P.links.resume, 'primary'],
    ['github', P.links.github], ['linkedin', P.links.linkedin], ['codeforces', P.links.codeforces],
    ['email', `mailto:${P.email}`]
  ];
  $('#hero-links').innerHTML = linkSet.map(([t, h, c]) =>
    `<a class="btn ${c || ''}" href="${h}" target="_blank" rel="noopener">${t}</a>`).join('');
  $('#contact-links').innerHTML = linkSet.map(([t, h]) =>
    `<a href="${h}" target="_blank" rel="noopener">${t.replace(' ↗', '')} ↗</a>`).join('');
  const em = $('#email-link');
  em.textContent = P.email; em.href = `mailto:${P.email}`;
  em.addEventListener('click', () => {
    navigator.clipboard?.writeText(P.email);
    em.classList.add('copied'); setTimeout(() => em.classList.remove('copied'), 1600);
  });

  const marq = ['deep learning', 'computer vision', 'c++ from scratch', 'tensor runtimes', 'ANPR on indian roads',
    'traffic simulation', 'VLM evaluation', 'neuroevolution', 'emulators & ISAs', 'pruning + quantization', 'iit patna'];
  $('#marquee').innerHTML = [...marq, ...marq].map(m => `<span>${m}</span>`).join('');

  $('#work-list').innerHTML = S.featured.map((p, i) => `
    <li class="work-item reveal" data-repo="${p.repo}">
      <a class="row" href="${gh(p.repo)}" target="_blank" rel="noopener">
        <span class="num">${String(i + 1).padStart(2, '0')}</span>
        <div>
          <h3>${esc(p.title)} <span class="badge ${p.status === 'active' ? 'active' : ''}">${p.status}</span><span class="badge stars" hidden></span></h3>
          <p>${esc(p.blurb)}</p>
          <div class="tags">${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
          <div class="meta">${p.repo}${p.extra ? ' · ' + p.extra : ''} · ${p.year}</div>
        </div>
        <span class="go">↗</span>
      </a>
    </li>`).join('');

  $('#lab-grid').innerHTML = S.lab.map(p => `
    <a class="card reveal" data-cat="${p.cat}" data-repo="${p.repo}" href="${gh(p.repo)}" target="_blank" rel="noopener">
      <div class="top"><span>${p.cat}</span><span class="st"></span><span>↗</span></div>
      <h4>${esc(p.title)}</h4>
      <p>${esc(p.blurb)}</p>
      <div class="tags">${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
    </a>`).join('');

  const cats = ['all', ...new Set(S.lab.map(p => p.cat))];
  $('#filters').innerHTML = cats.map((c, i) => {
    const n = c === 'all' ? S.lab.length : S.lab.filter(p => p.cat === c).length;
    return `<button class="${i ? '' : 'on'}" data-f="${c}">${c}<span class="count">${n}</span></button>`;
  }).join('');
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#filters button').forEach(x => x.classList.toggle('on', x === b));
    $$('.card').forEach(c => c.classList.toggle('hide', b.dataset.f !== 'all' && c.dataset.cat !== b.dataset.f));
  });

  $('#stack-list').innerHTML = Object.entries(S.stack).map(([k, v]) => `
    <div class="stack-row reveal"><span class="label">${k}</span><div class="items">${v.map(x => `<span>${x}</span>`).join('')}</div></div>`).join('');

  /* ---------------- typed prompt ---------------- */
  const cmds = ['whoami', 'python train.py --from-scratch', 'make -j8 cortexcpp', 'cat interests.txt', './emulate prog.asm', 'git push origin main'];
  (function type(ci = 0, i = 0, del = false) {
    const el = $('#typed'), c = cmds[ci];
    el.textContent = c.slice(0, i);
    if (!del && i < c.length) return setTimeout(() => type(ci, i + 1), 55 + Math.random() * 60);
    if (!del) return setTimeout(() => type(ci, i, true), 1800);
    if (i > 0) return setTimeout(() => type(ci, i - 1, true), 25);
    setTimeout(() => type((ci + 1) % cmds.length, 0), 300);
  })();

  /* ---------------- ASCII neural net ---------------- */
  const W = 54, H = 19, layers = [3, 5, 5, 2], xs = [3, 19, 35, 51];
  const nodes = layers.map((n, l) => Array.from({ length: n }, (_, j) => ({
    x: xs[l], y: Math.round(1 + (j + 0.5) * (H - 3) / n)
  })));
  const line = (a, b) => { // bresenham
    const pts = []; let x0 = a.x, y0 = a.y; const dx = Math.abs(b.x - x0), dy = -Math.abs(b.y - y0);
    const sx = x0 < b.x ? 1 : -1, sy = y0 < b.y ? 1 : -1; let err = dx + dy;
    for (;;) { pts.push([x0, y0]); if (x0 === b.x && y0 === b.y) break; const e2 = 2 * err; if (e2 >= dy) { err += dy; x0 += sx; } if (e2 <= dx) { err += dx; y0 += sy; } }
    return pts.slice(1, -1);
  };
  const edges = []; // edges[l] = [{from,to,path}]
  for (let l = 0; l < layers.length - 1; l++) {
    edges[l] = [];
    nodes[l].forEach((a, i) => nodes[l + 1].forEach((b, j) => edges[l].push({ i, j, path: line(a, b) })));
  }
  const base = Array.from({ length: H }, () => Array(W).fill(' '));
  edges.flat().forEach(e => e.path.forEach(([x, y]) => base[y][x] = '·'));
  ['input', 'hidden₁', 'hidden₂', 'out'].forEach((t, l) => {
    const s = Math.max(0, Math.min(W - t.length, xs[l] - Math.floor(t.length / 2)));
    [...t].forEach((ch, k) => base[H - 1][s + k] = ch);
  });

  const act = layers.map(n => Array(n).fill(0));
  let phase = { dir: 1, l: 0, f: 0, live: [] }, epoch = 0;
  const STEPS = 16, losses = [];
  const startLayer = () => {
    const l = phase.l, list = phase.dir === 1 ? edges[l] : edges[l - 1];
    phase.live = list.filter(() => Math.random() < .55); phase.f = 0;
  };
  startLayer();
  act[0] = act[0].map(() => 1);

  const tick = () => {
    const g = base.map(r => r.slice()), cls = Array.from({ length: H }, (_, y) => Array(W).fill(y === H - 1 ? 'lbl' : ''));
    const t = phase.f / STEPS, pc = phase.dir === 1 ? 'p' : 'bp';
    phase.live.forEach(e => {
      const pts = phase.dir === 1 ? e.path : [...e.path].reverse(); if (!pts.length) return;
      const k = Math.min(pts.length - 1, Math.floor(t * pts.length));
      const [x, y] = pts[k]; g[y][x] = '•'; cls[y][x] = pc;
      if (k > 0) { const [px, py] = pts[k - 1]; cls[py][px] = pc; }
    });
    nodes.forEach((ln, l) => ln.forEach((n, j) => {
      const a = Math.abs(act[l][j]) > 0.05;
      g[n.y][n.x] = a ? '●' : '○'; cls[n.y][n.x] = a ? (act[l][j] < 0 ? 'bp' : 'a') : 'n';
      act[l][j] *= 0.93;
    }));
    let html = '';
    for (let y = 0; y < H; y++) {
      let cur = null, buf = '';
      for (let x = 0; x < W; x++) {
        if (cls[y][x] !== cur) { if (buf) html += cur ? `<span class="${cur}">${esc(buf)}</span>` : esc(buf); cur = cls[y][x]; buf = ''; }
        buf += g[y][x];
      }
      html += cur ? `<span class="${cur}">${esc(buf)}</span>` : esc(buf); html += '\n';
    }
    $('#net').innerHTML = html;

    if (++phase.f > STEPS) {
      const tgt = phase.dir === 1 ? phase.l + 1 : phase.l - 1;
      phase.live.forEach(e => act[tgt][phase.dir === 1 ? e.j : e.i] = phase.dir === 1 ? 1 : -1);
      phase.l = tgt;
      if (phase.dir === 1 && phase.l === layers.length - 1) phase.dir = -1;
      else if (phase.dir === -1 && phase.l === 0) { phase.dir = 1; nextEpoch(); act[0] = act[0].map(() => 1); }
      startLayer();
    }
  };
  const nextEpoch = () => {
    epoch = (epoch + 1) % 300;
    const loss = 2.3026 * Math.exp(-epoch / 14) + 0.018 + Math.random() * 0.012 * Math.exp(-epoch / 60);
    losses.push(loss); if (losses.length > 18) losses.shift();
    $('#epoch').textContent = String(epoch).padStart(3, '0');
    $('#loss').textContent = loss.toFixed(4);
    $('#acc').textContent = Math.min(0.993, 1 - loss / 2.5 + 0.08 * (1 - Math.exp(-epoch / 20))).toFixed(3);
    const bars = '▁▂▃▄▅▆▇█', mx = Math.max(...losses), mn = Math.min(...losses);
    $('#spark').textContent = losses.map(v => bars[Math.round(((v - mn) / (mx - mn || 1)) * 7)]).join('');
  };
  if (reduced) tick(); else setInterval(tick, 45);

  /* ---------------- GitHub live data ---------------- */
  const setCount = (k, v) => {
    const el = $(`[data-count="${k}"]`); if (!el) return;
    if (reduced) return el.textContent = v;
    const t0 = performance.now();
    const step = now => { const p = Math.min(1, (now - t0) / 1400); el.textContent = Math.round(v * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const ago = d => {
    const s = (Date.now() - new Date(d)) / 1000;
    for (const [u, n] of [['y', 31536000], ['mo', 2592000], ['d', 86400], ['h', 3600], ['m', 60]]) if (s >= n) return `${Math.floor(s / n)}${u} ago`;
    return 'just now';
  };
  let statsShown = false;
  const showStats = (repos, stars, langs) => { if (statsShown) return; statsShown = true; setCount('repos', repos); setCount('stars', stars); setCount('langs', langs); };
  fetch(`https://api.github.com/users/${P.handle}/repos?per_page=100`)
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(list => {
      const own = list.filter(r => !r.fork);
      const stars = list.reduce((a, r) => a + r.stargazers_count, 0);
      const langs = new Set(own.map(r => r.language).filter(Boolean)).size;
      showStats(list.length, stars, langs);
      const byName = Object.fromEntries(list.map(r => [r.full_name.toLowerCase(), r]));
      $$('[data-repo]').forEach(el => {
        const r = byName[el.dataset.repo.toLowerCase()]; if (!r || !r.stargazers_count) return;
        const b = $('.badge.stars', el); if (b) { b.hidden = false; b.textContent = `★ ${r.stargazers_count}`; }
        const st = $('.st', el); if (st) st.textContent = `★ ${r.stargazers_count}`;
      });
    })
    .catch(() => showStats(35, 25, 7));
  fetch(`https://api.github.com/users/${P.handle}/events/public?per_page=30`)
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(ev => {
      const p = ev.find(e => e.type === 'PushEvent') || ev[0];
      $('#lastpush').innerHTML = p ? `<a href="${gh(p.repo.name)}" target="_blank" rel="noopener">${p.repo.name.split('/')[1]}</a> · ${ago(p.created_at)}` : 'a while ago';
    })
    .catch(() => $('#lastpush').textContent = 'recently');

  const clock = () => $('#clock').textContent = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }) + ' IST';
  clock(); setInterval(clock, 15000);

  /* ---------------- scroll fx ---------------- */
  const io = new IntersectionObserver(es => es.forEach((e, i) => {
    if (e.isIntersecting) { setTimeout(() => e.target.classList.add('in'), (i % 6) * 70); io.unobserve(e.target); }
  }), { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  const navLinks = $$('.links a[href^="#"]');
  const secs = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
  const orb = $('.orb'), bar = $('.progress');
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = `${(y / h) * 100}%`;
    let cur = null; secs.forEach(s => { if (s.offsetTop - 160 <= y) cur = s.id; });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${cur}`));
    const p = y / (h || 1);
    orb.style.left = `${70 - 45 * Math.sin(p * Math.PI)}%`;
    orb.style.top = `${30 + 40 * p}%`;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------------- cursor + card glow ---------------- */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced) {
    document.body.classList.add('has-cursor');
    const dot = $('.cursor'), ring = $('.cursor-ring');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.left = mx + 'px'; dot.style.top = my + 'px'; });
    (function loop() { rx += (mx - rx) * .16; ry += (my - ry) * .16; ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', e => ring.classList.toggle('hover', !!e.target.closest('a,button,.card')));
  } else { $('.cursor').remove(); $('.cursor-ring').remove(); }
  document.addEventListener('pointermove', e => {
    const c = e.target.closest('.card'); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`);
  });

  /* ---------------- theme + agent mode ---------------- */
  const root = document.documentElement;
  $('#theme').addEventListener('click', () => {
    const t = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = t; localStorage.setItem('theme', t);
  });

  const toMarkdown = () => [
    `# ${P.name} (@${P.handle})`, '', `> ${P.role}`, '',
    `${P.school} · ${P.location}`, '',
    ...P.bio.map(strip), '',
    '## Links', ...Object.entries(P.links).map(([k, v]) => `- ${k}: ${v}`), `- email: ${P.email}`, '',
    '## Now', ...S.highlights.map(h => `- ${strip(h)}`), '',
    '## Featured work', ...S.featured.flatMap((p, i) => [
      `### ${String(i + 1).padStart(2, '0')}. ${p.title} [${p.status}, ${p.year}]`, p.blurb, `stack: ${p.tags.join(', ')}`, `repo: ${gh(p.repo)}${p.extra ? ' , ' + gh(p.extra) : ''}`, '']),
    '## Lab', ...S.lab.map(p => `- ${p.title} (${p.cat}): ${p.blurb} ${gh(p.repo)}`), '',
    '## Stack', ...Object.entries(S.stack).map(([k, v]) => `- ${k}: ${v.join(', ')}`), ''
  ].join('\n');
  const setMode = m => {
    root.dataset.mode = m;
    $('#agent-view').hidden = m !== 'agent';
    $('#agent').classList.toggle('on', m === 'agent');
    $('#agent').textContent = m === 'agent' ? '[human]' : '[agent]';
    if (m === 'agent') $('#agent-md').textContent = toMarkdown();
    scrollTo({ top: 0 });
  };
  $('#agent').addEventListener('click', () => setMode(root.dataset.mode === 'agent' ? 'human' : 'agent'));
  $('#copy-md').addEventListener('click', e => { navigator.clipboard?.writeText(toMarkdown()); e.target.textContent = 'copied ✓'; setTimeout(() => e.target.textContent = 'copy', 1500); });
  if (location.hash === '#agent') setMode('agent');

  /* ---------------- command palette ---------------- */
  const open = u => window.open(u, '_blank', 'noopener');
  const go = id => { setMode('human'); setTimeout(() => $(id)?.scrollIntoView({ behavior: 'smooth' }), 30); };
  const items = [
    ...['work', 'lab', 'about', 'stack', 'contact'].map(s => ({ t: `go to ${s}`, k: 'section', run: () => go('#' + s) })),
    { t: 'open resume', k: 'link', run: () => open(P.links.resume) },
    { t: 'open github', k: 'link', run: () => open(P.links.github) },
    { t: 'open linkedin', k: 'link', run: () => open(P.links.linkedin) },
    { t: 'open codeforces', k: 'link', run: () => open(P.links.codeforces) },
    { t: 'copy email', k: 'action', run: () => navigator.clipboard?.writeText(P.email) },
    { t: 'toggle theme', k: 'action', run: () => $('#theme').click() },
    { t: 'toggle agent mode', k: 'action', run: () => $('#agent').click() },
    ...[...S.featured, ...S.lab].map(p => ({ t: p.title, k: 'project', run: () => open(gh(p.repo)) }))
  ];
  const pal = $('#palette'), inp = $('#pal-input'), ul = $('#pal-list');
  let shown = [], sel = 0;
  const draw = () => {
    const q = inp.value.toLowerCase().trim();
    shown = items.filter(i => !q || (i.t + ' ' + i.k).toLowerCase().includes(q)).slice(0, 40);
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    ul.innerHTML = shown.map((i, n) => `<li class="${n === sel ? 'sel' : ''}" data-n="${n}"><span>${esc(i.t)}</span><small>${i.k}</small></li>`).join('') || '<li>no matches</li>';
    $('li.sel', ul)?.scrollIntoView({ block: 'nearest' });
  };
  const openPal = () => { pal.hidden = false; inp.value = ''; sel = 0; draw(); inp.focus(); };
  const closePal = () => pal.hidden = true;
  $('#kbtn').addEventListener('click', openPal);
  pal.addEventListener('click', e => { if (e.target === pal) closePal(); const li = e.target.closest('li[data-n]'); if (li) { closePal(); shown[+li.dataset.n].run(); } });
  inp.addEventListener('input', () => { sel = 0; draw(); });
  addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? openPal() : closePal(); return; }
    if (pal.hidden) { if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openPal(); } return; }
    if (e.key === 'Escape') closePal();
    else if (e.key === 'ArrowDown') { sel = (sel + 1) % shown.length; draw(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { sel = (sel - 1 + shown.length) % shown.length; draw(); e.preventDefault(); }
    else if (e.key === 'Enter' && shown[sel]) { closePal(); shown[sel].run(); }
  });

  console.log('%c hey, you opened devtools. press ⌘K, or check out github.com/couder-04 ', 'background:#34d399;color:#07090d;padding:4px 8px;border-radius:4px;font-family:monospace');
})();
