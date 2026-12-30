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

  /* ---------- robot dog game: drawing and controls (the rules are in game.js) ---------- */
  const canvas = $('#run'), ctx = canvas.getContext('2d'), gameEl = $('.game');
  const say = $('#run-status'), hud = $('#run-hud'), btn = id => $(`#run-${id}`);
  const { createRun, DOG, FULL, BOOST_TIME } = window.DogRun;
  const H = 82, GROUND = 60;
  let W = 300, U = 4, mode = 'idle', run = createRun(W), idle = 0, shown = false, last = 0, frame = 0;
  let bits = [], toast = null, endedAt = 0, sound = false, audio = null, best = 0, beat = false;
  try { best = Number(localStorage.getItem('pt_dog_best')) || 0; sound = localStorage.getItem('pt_dog_sound') === 'on'; } catch (e) { /* private mode */ }

  const rect = (c, x, y, w, h) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
  const beep = (from, to, time, type = 'square') => {
    if (!sound) return;
    audio = audio || new AudioContext();
    if (audio.state === 'suspended') audio.resume();
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.type = type; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + time);
    g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.001, t + time);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + time);
  };
  const burst = (x, y, colours, n, force) => {
    if (calm.matches) return;
    for (let i = 0; i < n; i++) bits.push({ x, y, vx: (Math.random() - .7) * force, vy: -Math.random() * force, life: .3 + Math.random() * .4, c: colours[i % colours.length] });
  };

  const wheel = (x, y, tyre, hub, turn) => {
    rect(tyre, x + 1, y, 5, 7); rect(tyre, x, y + 1, 7, 5); rect(hub, x + 2, y + 2, 3, 3);
    if (turn) rect(tyre, x + 3, y + 2, 1, 3); else rect(tyre, x + 2, y + 3, 3, 1);
  };
  const dog = () => {
    const travel = mode === 'idle' ? idle : run.px, still = mode === 'over' || (mode === 'idle' && calm.matches);
    const step = still || run.y ? 0 : Math.floor(travel / 8) % 2, turn = Math.floor(travel / 4) % 2;
    const low = run.ducking && !run.y && mode !== 'idle', x = DOG.x, y = Math.round(run.y);
    const top = GROUND - (low ? 14 : 24) - y - (low ? 0 : step), ink = '#1b2a41', leg = '#8a95a3', boosting = run.boost > 0;
    if (boosting) for (let i = 0; i < 4; i++) rect(['#f2bf3a', '#e8502b'][(i + turn) % 2], x - 7 - i * 4 - turn, top + 3 + i * 2 % 7, 5, 1);
    [[x + 7, leg, 1 - step], [x + 24, leg, step], [x + 3, ink, step], [x + 20, ink, 1 - step]].forEach(([lx, c, lift]) => {
      const foot = GROUND - 7 - y - (low ? 0 : lift) + (y ? 2 : 0);
      if (!low) { rect(c, lx + 2, top + 9, 2, 4); rect(c, lx, top + 12, 2, 4); rect(c, lx + 1, foot - 3, 3, 4); }
      wheel(lx, foot, c, c === ink ? '#e8502b' : '#c9d0d8', turn);
    });
    if (run.safe > 0 && turn) return;
    rect(ink, x + 2, top + 2, 25, 9); rect('#f6f4ee', x + 3, top + 3, 23, 7); rect(boosting ? '#f2bf3a' : '#e8502b', x + 5, top + 5, 12, 2);
    rect(ink, x + 23, top - 1, 9, 9); rect('#2c3d59', x + 24, top, 7, 7);
    const eye = mode === 'over' ? '#ff8a65' : boosting ? '#ffdc80' : '#7fe3f5', eh = mode === 'over' ? 1 : 2;
    rect(eye, x + 25, top + 2, 2, eh); rect(eye, x + 28, top + 2, 2, eh);
  };
  const FLAGS = ['#2f6fc4', '#f7f5ee', '#e8502b', '#3c9a5f', '#f2bf3a'];
  const thing = t => {
    const x = Math.round(t.at - run.px), y = GROUND - t.y - t.h, flap = Math.floor(run.px / 5) % 2;
    if (t.kind === 'crate' || t.kind === 'stack') {
      const n = t.kind === 'stack' ? 2 : 1, h = t.h / n;
      for (let i = 0; i < n; i++) { rect('#5a3b22', x, y + i * h, t.w, h); rect('#c98f5a', x + 1, y + i * h + 1, t.w - 2, h - 2); rect('#8f5f3b', x + 1, y + i * h + Math.floor(h / 2), t.w - 2, 1); }
    } else if (t.kind === 'rock') {
      rect('#3b4a5e', x + 2, y, 5, 1); rect('#3b4a5e', x + 1, y + 1, 8, 2); rect('#3b4a5e', x, y + 3, 10, 3);
      rect('#93a3b5', x + 2, y + 1, 4, 1); rect('#7688a0', x + 1, y + 3, 6, 2);
    } else if (t.kind === 'drone') {
      rect('#1b2a41', x + 3, y + 2, 7, 4); rect('#e8502b', x + 5, y + 3, 3, 2); rect('#1b2a41', x + 2, y + 1, 1, 2); rect('#1b2a41', x + 10, y + 1, 1, 2);
      rect('#f7f5ee', x + (flap ? 0 : 1), y, flap ? 5 : 3, 1); rect('#f7f5ee', x + (flap ? 8 : 9), y, flap ? 5 : 3, 1);
      rect('#1b2a41', x + 3, y + 6, 1, 1); rect('#1b2a41', x + 9, y + 6, 1, 1);
    } else if (t.kind === 'battery') {
      const b = y - (calm.matches ? 0 : flap);
      rect('#1b2a41', x + 1, b - 1, 3, 1); rect('#1b2a41', x, b, 5, 7); rect('#6fe0a0', x + 1, b + 1, 3, 5); rect('#f7f5ee', x + 2, b + 2, 1, 3);
    } else {
      rect('#6b4a32', x, GROUND - 34, 2, 34);
      rect(FLAGS[(t.label / 100 - 1) % 5], x + 2, GROUND - 34, 13, 9); rect('#1b2a41', x + 5, GROUND - 31, 6, 1); rect('#1b2a41', x + 5, GROUND - 29, 6, 1);
    }
  };
  const draw = () => {
    const night = root.dataset.theme === 'night', off = mode === 'idle' ? idle : run.px;
    ctx.clearRect(0, 0, W, H);
    rect(night ? '#1d3a46' : '#5e9288', 0, GROUND, W, 3);
    rect(night ? '#15222e' : '#6b4a32', 0, GROUND + 3, W, H);
    for (let i = -1; i < W / 12 + 1; i++) {
      const x = i * 12 - off % 12, seed = (i + Math.floor(off / 12)) * 7919 % 13;
      rect(night ? '#2a4f58' : '#4e8a80', x, GROUND - (seed % 3 ? 1 : 2), 2, 2);
      rect(night ? '#1d2e3d' : '#7d5a40', x + seed % 7, GROUND + 6 + seed, 4, 1);
    }
    if (mode !== 'idle') run.things.forEach(thing);
    dog();
    bits.forEach(b => rect(b.c, b.x, b.y, 2, 2));
  };

  const showHud = () => {
    const boosting = run.boost > 0, cells = boosting ? Math.ceil(run.boost / BOOST_TIME * FULL) : run.charge;
    $('#hud-dist').textContent = toast && toast.until > performance.now() ? toast.text : `${Math.floor(run.metres)} m`;
    $('#hud-speed').textContent = `${(run.speed * (boosting ? 1.6 : 1)).toFixed(1)} m/s`;
    [...$('#hud-charge').children].forEach((c, i) => c.classList.toggle('on', i < cells));
    btn('boost').disabled = !run.canBoost();
  };
  const setMode = m => {
    mode = m;
    gameEl.dataset.mode = m;
    hud.hidden = m === 'idle';
    btn('btn').hidden = m === 'run';
    btn('btn').textContent = { idle: 'Run the robot dog', paused: 'Resume', over: 'Run again' }[m] || '';
    btn('pads').hidden = m !== 'run';
    btn('pause').hidden = m !== 'run';
    say.hidden = m === 'run';
  };
  const start = () => {
    run = createRun(W); bits = []; toast = null; beat = false;
    setMode('run');
    canvas.focus({ preventScroll: true });
    showHud(); kick();
  };
  const pause = () => {
    if (mode !== 'run') return;
    run.duck(false);
    setMode('paused');
    say.textContent = 'Paused';
  };
  const resume = () => { setMode('run'); canvas.focus({ preventScroll: true }); kick(); };
  const main = () => {
    if (mode === 'paused') resume();
    else if (mode === 'idle' || (mode === 'over' && performance.now() - endedAt > 450)) start();
  };
  const jump = () => { if (mode === 'run') run.jump(); else main(); };
  const boost = () => { if (mode === 'run') run.startBoost(); };
  const finish = () => {
    const m = Math.floor(run.metres), record = m > best, n = run.batteries;
    endedAt = performance.now();
    if (record) { best = m; try { localStorage.setItem('pt_dog_best', m); } catch (e) { /* private mode */ } }
    setMode('over');
    say.textContent = `${m} m, ${n} ${n === 1 ? 'battery' : 'batteries'}. ${record ? 'New best!' : `Best: ${best} m`}`;
  };
  const react = e => {
    const floor = GROUND - run.y;
    if (e.smash) { burst(e.smash, GROUND - e.y, ['#c98f5a', '#5a3b22', '#f2bf3a'], 14, 90); beep(180, 60, .15); }
    else if (e === 'jump') { burst(DOG.x + 12, floor, ['#d9cbb0', '#a98b6b'], 5, 30); beep(260, 520, .12); }
    else if (e === 'land') burst(DOG.x + 14, GROUND, ['#d9cbb0', '#a98b6b'], 6, 34);
    else if (e === 'battery') { burst(DOG.x + 24, floor - 14, ['#6fe0a0', '#f7f5ee'], 7, 50); beep(660, 990, .1); }
    else if (e === 'boost') { toast = { text: 'Boost!', until: performance.now() + 900 }; beep(200, 900, .35, 'sawtooth'); }
    else if (e === 'flag') { toast = { text: `${run.flagAt} m!`, until: performance.now() + 1100 }; beep(520, 780, .2); }
    else if (e === 'crash') { burst(DOG.x + 28, floor - 10, ['#e8502b', '#1b2a41', '#f7f5ee'], 18, 80); beep(220, 50, .4, 'sawtooth'); finish(); }
  };
  const tick = now => {
    frame = 0;
    const dt = Math.min(.04, Math.max(0, now - last) / 1000);
    last = now;
    if (mode === 'run') {
      run.step(dt / 2); run.step(dt / 2);
      run.events.splice(0).forEach(react);
      if (best && !beat && run.metres > best && mode === 'run') { beat = true; toast = { text: 'New best!', until: now + 1200 }; }
      showHud();
    } else if (mode === 'idle') idle += dt * 20;
    bits = bits.filter(b => { b.life -= dt; b.vy += 220 * dt; b.x += b.vx * dt; b.y += b.vy * dt; return b.life > 0 && b.y < H; });
    draw();
    if (shown && (mode === 'run' || bits.length || (mode === 'idle' && !calm.matches))) kick();
  };
  function kick() { if (!frame) frame = requestAnimationFrame(tick); }

  const size = () => {
    U = innerWidth <= 720 ? 3 : 4;
    W = Math.ceil(canvas.clientWidth / U);
    canvas.width = W; canvas.height = H;
    run.width = W;
    draw();
  };
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([e]) => { shown = e.isIntersecting; if (shown) kick(); else pause(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

  // Pointers act on press so the game feels instant; click covers keyboards and screen readers
  const press = (el, down, up) => {
    el.addEventListener('pointerdown', e => { e.preventDefault(); if (up) el.setPointerCapture(e.pointerId); down(); });
    if (up) ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => el.addEventListener(n, up));
    el.addEventListener('click', e => { if (e.detail === 0) { down(); if (up) setTimeout(up, 500); } });
  };
  press(canvas, jump);
  press(btn('jump'), jump);
  press(btn('boost'), boost);
  press(btn('duck'), () => run.duck(true), () => run.duck(false));
  btn('btn').addEventListener('click', main);
  btn('pause').addEventListener('click', pause);
  const showSound = () => { btn('sound').textContent = sound ? 'Sound on' : 'Sound off'; btn('sound').setAttribute('aria-pressed', String(sound)); };
  const toggleSound = () => {
    sound = !sound;
    try { localStorage.setItem('pt_dog_sound', sound ? 'on' : 'off'); } catch (e) { /* private mode */ }
    showSound(); beep(520, 780, .12);
  };
  btn('sound').addEventListener('click', toggleSound);
  showSound();
  const KEYS = { Space: jump, ArrowUp: jump, KeyW: jump, ArrowDown: () => run.duck(true), KeyS: () => run.duck(true), KeyB: boost, KeyP: () => (mode === 'paused' ? resume() : pause()), KeyM: toggleSound };
  addEventListener('keydown', e => {
    const on = document.activeElement, playing = mode === 'run' || mode === 'paused';
    if (!KEYS[e.code] || e.metaKey || e.ctrlKey || e.altKey || !(on === canvas || (on === document.body && playing && shown))) return;
    if (mode !== 'run' && ['ArrowDown', 'KeyS'].includes(e.code)) return;
    e.preventDefault();
    if (!e.repeat) KEYS[e.code]();
  });
  addEventListener('keyup', e => { if (e.code === 'ArrowDown' || e.code === 'KeyS') run.duck(false); });
  addEventListener('blur', () => run.duck(false));
  setMode('idle');

  /* ---------- agent.md panel ---------- */
  const panel = $('#agent'), agentText = $('#agent-text'), files = {};
  let shownFile = ''; // not kept on the panel as data-file: every click inside would then match [data-file]
  const showFile = async name => {
    document.querySelectorAll('[data-file]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.file === name)));
    $('#agent-raw').href = name;
    shownFile = name;
    agentText.textContent = files[name] || 'Loading';
    try { files[name] = files[name] || await fetch(name).then(r => (r.ok ? r.text() : Promise.reject(new Error(r.status)))); }
    catch (e) { if (shownFile === name) agentText.textContent = `Couldn't load ${name}. Use "Open file" instead.`; return; }
    if (shownFile === name) { agentText.textContent = files[name]; agentText.scrollTop = 0; }
  };
  $('#agent-open').addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || !panel.showModal) return; // let the link open the file
    e.preventDefault();
    setMenu(false); pause();
    panel.showModal();
    showFile('agent.md');
  });
  panel.addEventListener('click', e => {
    const tab = e.target.closest('[data-file]');
    if (tab) showFile(tab.dataset.file);
    else if (e.target === panel || e.target.closest('#agent-close')) panel.close();
  });
  $('#agent-copy').addEventListener('click', async e => {
    const b = e.currentTarget, text = files[shownFile];
    try { if (!text) throw new Error('not loaded'); await navigator.clipboard.writeText(text); b.textContent = 'Copied'; }
    catch (err) { b.textContent = 'Copy failed'; }
    setTimeout(() => { b.textContent = 'Copy'; }, 1800);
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
