/* ============================================================
   script.js: renders everything from data.js + powers motion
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

  /* ---------------- toast helper ---------------- */
  let toastTimer = null;
  const showToast = html => {
    const el = $('#toast');
    if (!el) return;
    el.innerHTML = html;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  };

  /* ---------------- render identity & hero ---------------- */
  if (P.initials) $('#logo-init').textContent = P.initials;
  if (P.yearTag) $('#logo-yr').textContent = P.yearTag;

  const renderChars = (sel, word) => {
    const el = $(sel);
    if (!el) return;
    el.innerHTML = [...word].map(ch => `<span class="ch">${esc(ch)}</span>`).join('');
  };
  renderChars('[data-name="first"]', P.first);
  renderChars('[data-name="last"]', P.last);

  $$('.name .ch').forEach(ch => {
    ch.addEventListener('click', () => {
      ch.classList.toggle('poked');
      if ($$('.name .ch.poked').length === (P.first.length + P.last.length)) {
        showToast('All letters activated · try <b>↑ ↑ ↓ ↓</b> next');
      }
    });
  });

  $$('[data-bind]').forEach(el => {
    const k = el.dataset.bind;
    if (k === 'bio') el.innerHTML = P.bio.map(p => `<p>${p}</p>`).join('');
    else if (P[k] != null) el.textContent = P[k];
  });
  $$('[data-link]').forEach(a => { if (P.links[a.dataset.link]) a.href = P.links[a.dataset.link]; });
  $('#highlights').innerHTML = S.highlights.map(h => `<li>${h}</li>`).join('');
  $('#year').textContent = new Date().getFullYear();

  /* cycling "I build ___" line */
  const cycleEl = $('#build-cycle');
  if (cycleEl && Array.isArray(P.builds) && P.builds.length > 1 && !reduced) {
    let bi = 0;
    setInterval(() => {
      cycleEl.classList.add('swap');
      setTimeout(() => {
        bi = (bi + 1) % P.builds.length;
        cycleEl.textContent = P.builds[bi];
        cycleEl.classList.remove('swap');
      }, 300);
    }, 2900);
  }

  const linkSet = [
    ['Resume ↗', P.links.resume, 'primary'],
    ['GitHub', P.links.github],
    ['LinkedIn', P.links.linkedin],
    ['Codeforces', P.links.codeforces],
    ['Email', `mailto:${P.email}`]
  ];
  $('#hero-links').innerHTML = linkSet.map(([t, h, c]) =>
    `<a class="btn ${c || ''}" href="${h}" target="_blank" rel="noopener">${t}</a>`).join('');
  $('#contact-links').innerHTML = linkSet.map(([t, h]) =>
    `<a href="${h}" target="_blank" rel="noopener">${t.replace(' ↗', '')} ↗</a>`).join('');

  const copyEmail = (prevent = false, ev = null) => {
    if (prevent && ev) ev.preventDefault();
    navigator.clipboard?.writeText(P.email);
    showToast(`Copied <b>${esc(P.email)}</b> to clipboard`);
  };
  const em = $('#email-link');
  em.textContent = P.email;
  em.href = `mailto:${P.email}`;
  em.addEventListener('click', () => copyEmail(false));
  $('#copy-orb')?.addEventListener('click', ev => copyEmail(true, ev));

  /* ---------------- bold alternating marquee ---------------- */
  const mWords = S.marquee || ['DEEP LEARNING', 'COMPUTER VISION', 'SYSTEMS'];
  const mSeq = [...mWords, ...mWords];
  $('#marquee').innerHTML = mSeq.map((w, i) =>
    `<span class="${i % 2 ? 'm-out' : 'm-fill'}">${esc(w)}</span><i class="m-dot"></i>`
  ).join('');

  /* ---------------- about + metrics ---------------- */
  if (P.aboutStatement) $('#about-statement').innerHTML = P.aboutStatement;
  if (Array.isArray(S.metrics)) {
    $('#metrics-grid').innerHTML = S.metrics.map(m => `
      <div class="metric">
        <div class="metric-num"><span>${esc(m.num)}</span><sup>${esc(m.sup || '')}</sup></div>
        <p>${esc(m.desc)}</p>
      </div>`).join('');
  }

  /* ---------------- selected work showcases ---------------- */
  $('#work-list').innerHTML = S.featured.map((p, i) => `
    <li class="work-item ${p.media ? 'has-media' : ''} reveal" data-repo="${p.repo}" data-cursor="OPEN ↗">
      <a class="work-link" href="${gh(p.repo)}" target="_blank" rel="noopener">
        <div class="work-body">
          <div class="work-top">
            <span class="work-num">${String(i + 1).padStart(2, '0')}</span>
            <span class="work-eyebrow">${esc(p.eyebrow || p.cat)} · ${esc(p.year)}</span>
            <span class="badge ${p.status === 'active' ? 'active' : ''}">${esc(p.status)}</span>
            <span class="badge stars" hidden></span>
          </div>
          <h3>${esc(p.title)} <span class="go">↗</span></h3>
          ${p.subtitle ? `<p class="work-sub">${esc(p.subtitle)}</p>` : ''}
          <p class="work-blurb">${esc(p.blurb)}</p>
          ${p.code ? `<pre class="work-code">${esc(p.code)}</pre>` : ''}
          <div class="tags">${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        </div>
        ${p.media ? `
          <figure class="work-media">
            <img src="${esc(p.media)}" alt="${esc(p.title)} preview" loading="lazy" />
            ${p.mediaCaption ? `<figcaption>${esc(p.mediaCaption)}</figcaption>` : ''}
          </figure>` : ''}
      </a>
    </li>`).join('');

  /* ---------------- lab grid & filters ---------------- */
  $('#lab-grid').innerHTML = S.lab.map(p => `
    <a class="card reveal" data-cat="${p.cat}" data-repo="${p.repo}" data-cursor="CODE ↗" href="${gh(p.repo)}" target="_blank" rel="noopener">
      <div class="top"><span>${esc(p.cat)}</span><span class="st"></span><span>↗</span></div>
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

  /* ---------------- interactive stack ---------------- */
  const defaultHint = "Hover or tap any tool below to see where I've used it in production or research.";
  const hintEl = $('#stack-hint');
  let pinnedTool = null;

  $('#stack-list').innerHTML = Object.entries(S.stack).map(([group, list]) => `
    <div class="stack-row reveal">
      <span class="label">${esc(group)}</span>
      <div class="items">
        ${list.map(item => {
          const obj = typeof item === 'string' ? { name: item, used: `<b>${esc(item)}</b> — core part of my daily toolkit.` } : item;
          return `<button type="button" class="tool-item" data-used="${esc(obj.used)}">${esc(obj.name)}</button>`;
        }).join('')}
      </div>
    </div>`).join('');

  const showToolHint = btn => {
    if (!btn || !hintEl) return;
    hintEl.innerHTML = btn.dataset.used;
    hintEl.classList.add('on');
  };
  const clearToolHint = () => {
    if (pinnedTool) return showToolHint(pinnedTool);
    if (!hintEl) return;
    hintEl.textContent = defaultHint;
    hintEl.classList.remove('on');
  };

  $$('.tool-item').forEach(btn => {
    btn.addEventListener('mouseenter', () => showToolHint(btn));
    btn.addEventListener('focus', () => showToolHint(btn));
    btn.addEventListener('mouseleave', clearToolHint);
    btn.addEventListener('blur', clearToolHint);
    btn.addEventListener('click', () => {
      const same = pinnedTool === btn;
      $$('.tool-item').forEach(b => b.classList.remove('active'));
      pinnedTool = same ? null : btn;
      if (pinnedTool) { pinnedTool.classList.add('active'); showToolHint(pinnedTool); }
      else clearToolHint();
    });
  });

  /* ---------------- typed prompt ---------------- */
  const cmds = [
    'whoami',
    'clang++ -std=c++17 -O2 cortexcpp',
    'python train.py --from-scratch',
    './emu -trace -dump prog.o',
    'bash scripts/demo.sh --truthvis'
  ];
  (function type(ci = 0, i = 0, del = false) {
    const el = $('#typed'), c = cmds[ci];
    if (!el) return;
    el.textContent = c.slice(0, i);
    if (!del && i < c.length) return setTimeout(() => type(ci, i + 1), 50 + Math.random() * 55);
    if (!del) return setTimeout(() => type(ci, i, true), 1800);
    if (i > 0) return setTimeout(() => type(ci, i - 1, true), 24);
    setTimeout(() => type((ci + 1) % cmds.length, 0), 280);
  })();

  /* ---------------- LIVE MLP TRAINING VISUALIZER ---------------- */
  (() => {
    const canvas = $('#net-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const ARCH = [2, 6, 6, 1];
    const DATASETS = ['circles', 'moons', 'xor'];
    const phaseEl = $('#net-phase'), dsBtn = $('#net-ds');
    let dsIdx = 0, data = [], W = [], B = [], mW = [], vW = [], mB = [], vB = [];
    let acts = ARCH.map(n => Array(n).fill(0));
    let grads = ARCH.map(n => Array(n).fill(0));
    let epoch = 0, adamT = 0, lastLoss = 0.6931, lastAcc = 0.5, lastGrad = 0, hold = 0;
    const losses = [];
    let animT = 0;

    const randn = () => {
      let u = 0, v = 0;
      while (!u) u = Math.random();
      while (!v) v = Math.random();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    };

    const makeData = name => {
      const pts = [], N = 56;
      for (let i = 0; i < N; i++) {
        const y = i < N / 2 ? 0 : 1;
        let x1 = 0, x2 = 0;
        if (name === 'circles') {
          const a = (i / (N / 2)) * Math.PI * 2 + randn() * 0.12;
          const r = (y ? 0.34 : 0.78) + randn() * 0.06;
          x1 = Math.cos(a) * r; x2 = Math.sin(a) * r;
        } else if (name === 'moons') {
          const a = ((i % (N / 2)) / (N / 2)) * Math.PI;
          if (y === 0) { x1 = Math.cos(a) * 0.56 - 0.22; x2 = Math.sin(a) * 0.56 - 0.08; }
          else { x1 = 0.22 - Math.cos(a) * 0.56; x2 = 0.08 - Math.sin(a) * 0.56 + 0.14; }
          x1 += randn() * 0.065; x2 += randn() * 0.065;
        } else {
          const q = i % 4;
          const sx = q === 0 || q === 3 ? 1 : -1;
          const sy = q === 0 || q === 1 ? 1 : -1;
          x1 = sx * (0.48 + Math.abs(randn()) * 0.16);
          x2 = sy * (0.48 + Math.abs(randn()) * 0.16);
          pts.push([x1, x2, sx * sy > 0 ? 1 : 0]);
          continue;
        }
        pts.push([x1, x2, y]);
      }
      return pts;
    };

    const initNet = () => {
      data = makeData(DATASETS[dsIdx]);
      W = []; B = []; mW = []; vW = []; mB = []; vB = [];
      for (let l = 0; l < ARCH.length - 1; l++) {
        const fanIn = ARCH[l], fanOut = ARCH[l + 1];
        const sc = Math.sqrt(2 / (fanIn + fanOut));
        W.push(Array.from({ length: fanOut }, () => Array.from({ length: fanIn }, () => randn() * sc)));
        B.push(Array(fanOut).fill(0));
        mW.push(Array.from({ length: fanOut }, () => Array(fanIn).fill(0)));
        vW.push(Array.from({ length: fanOut }, () => Array(fanIn).fill(0)));
        mB.push(Array(fanOut).fill(0));
        vB.push(Array(fanOut).fill(0));
      }
      epoch = 0; adamT = 0; hold = 0; losses.length = 0;
      dsBtn.textContent = `${DATASETS[dsIdx]} ↻`;
      evalMetrics();
    };

    const forward = (x1, x2) => {
      const a = [[x1, x2]];
      for (let l = 0; l < W.length; l++) {
        const prev = a[l], cur = [], wl = W[l], bl = B[l], isOut = l === W.length - 1;
        for (let j = 0; j < wl.length; j++) {
          let z = bl[j];
          for (let i = 0; i < prev.length; i++) z += wl[j][i] * prev[i];
          cur.push(isOut ? 1 / (1 + Math.exp(-Math.max(-18, Math.min(18, z)))) : Math.tanh(z));
        }
        a.push(cur);
      }
      return a;
    };

    const evalMetrics = () => {
      let loss = 0, ok = 0;
      for (const [x1, x2, y] of data) {
        const p = Math.min(1 - 1e-6, Math.max(1e-6, forward(x1, x2)[W.length][0]));
        loss += -(y * Math.log(p) + (1 - y) * Math.log(1 - p));
        if ((p >= 0.5 ? 1 : 0) === y) ok++;
      }
      lastLoss = loss / data.length;
      lastAcc = ok / data.length;
      losses.push(lastLoss); if (losses.length > 18) losses.shift();
      $('#epoch').textContent = String(epoch).padStart(3, '0');
      $('#loss').textContent = lastLoss.toFixed(4);
      $('#acc').textContent = (lastAcc * 100).toFixed(1) + '%';
      $('#grad').textContent = lastGrad.toFixed(2);
      const bars = '▁▂▃▄▅▆▇█', mx = Math.max(...losses), mn = Math.min(...losses);
      $('#spark').textContent = losses.map(v => bars[Math.round(((v - mn) / (mx - mn || 1)) * 7)]).join('');
    };

    const trainStep = () => {
      const dW = W.map(m => m.map(r => r.map(() => 0)));
      const dB = B.map(r => r.map(() => 0));
      const meanA = ARCH.map(n => Array(n).fill(0));
      const meanG = ARCH.map(n => Array(n).fill(0));
      const N = data.length;
      for (const [x1, x2, y] of data) {
        const a = forward(x1, x2);
        for (let l = 0; l < a.length; l++) for (let j = 0; j < a[l].length; j++) meanA[l][j] += Math.abs(a[l][j]) / N;
        let delta = [a[W.length][0] - y];
        for (let l = W.length - 1; l >= 0; l--) {
          for (let j = 0; j < delta.length; j++) meanG[l + 1][j] += Math.abs(delta[j]) / N;
          const prev = a[l], nextDelta = Array(prev.length).fill(0);
          for (let j = 0; j < W[l].length; j++) {
            dB[l][j] += delta[j] / N;
            for (let i = 0; i < prev.length; i++) {
              dW[l][j][i] += (delta[j] * prev[i]) / N;
              nextDelta[i] += W[l][j][i] * delta[j];
            }
          }
          if (l > 0) for (let i = 0; i < prev.length; i++) nextDelta[i] *= (1 - prev[i] * prev[i]);
          delta = nextDelta;
        }
      }
      acts = meanA; grads = meanG;
      adamT++;
      const lr = 0.045, b1 = 0.9, b2 = 0.999, eps = 1e-8;
      const c1 = 1 - Math.pow(b1, adamT), c2 = 1 - Math.pow(b2, adamT);
      let g2 = 0;
      for (let l = 0; l < W.length; l++) {
        for (let j = 0; j < W[l].length; j++) {
          const gb = dB[l][j]; g2 += gb * gb;
          mB[l][j] = b1 * mB[l][j] + (1 - b1) * gb;
          vB[l][j] = b2 * vB[l][j] + (1 - b2) * gb * gb;
          B[l][j] -= lr * (mB[l][j] / c1) / (Math.sqrt(vB[l][j] / c2) + eps);
          for (let i = 0; i < W[l][j].length; i++) {
            const g = dW[l][j][i]; g2 += g * g;
            mW[l][j][i] = b1 * mW[l][j][i] + (1 - b1) * g;
            vW[l][j][i] = b2 * vW[l][j][i] + (1 - b2) * g * g;
            W[l][j][i] -= lr * (mW[l][j][i] / c1) / (Math.sqrt(vW[l][j][i] / c2) + eps);
          }
        }
      }
      lastGrad = Math.sqrt(g2);
      epoch++;
      evalMetrics();
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(rect.width * dpr), ch = Math.round(rect.height * dpr);
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width, h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const cs = getComputedStyle(document.documentElement);
      const isLight = document.documentElement.dataset.theme === 'light';
      const acc = cs.getPropertyValue('--accent').trim() || '#34d399';
      const accRgb = cs.getPropertyValue('--accent-rgb').trim() || '52, 211, 153';
      const acc2 = cs.getPropertyValue('--accent2').trim() || '#60a5fa';
      const acc2Rgb = cs.getPropertyValue('--accent2-rgb').trim() || '96, 165, 250';
      const txt3 = cs.getPropertyValue('--text3').trim() || '#8394ab';
      const brd = cs.getPropertyValue('--border').trim() || 'rgba(148,163,184,0.16)';
      const bg2 = cs.getPropertyValue('--bg2').trim() || '#1b2232';

      const pad = 20, splitX = Math.round(w * 0.62);
      const netW = splitX - pad * 1.5, netH = h - pad * 2 - 14;
      const layerX = ARCH.map((_, l) => pad + 18 + (l / (ARCH.length - 1)) * (netW - 36));
      const pos = ARCH.map((n, l) => Array.from({ length: n }, (_, j) => ({
        x: layerX[l],
        y: pad + 12 + ((j + 0.5) / n) * (netH - 12)
      })));

      const isBwd = animT >= 1;
      const pGlobal = isBwd ? animT - 1 : animT;
      const gapCount = ARCH.length - 1;
      const activeGap = Math.min(gapCount - 1, Math.floor(pGlobal * gapCount));
      const gapT = (pGlobal * gapCount) - activeGap;
      const curL = isBwd ? (gapCount - 1 - activeGap) : activeGap;

      ctx.strokeStyle = brd; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(splitX, 14); ctx.lineTo(splitX, h - 14); ctx.stroke();

      for (let l = 0; l < W.length; l++) {
        for (let j = 0; j < W[l].length; j++) {
          for (let i = 0; i < W[l][j].length; i++) {
            const wt = W[l][j][i], mag = Math.min(1, Math.abs(wt) / 2.2);
            const a = pos[l][i], b = pos[l + 1][j];
            const rgb = wt >= 0 ? accRgb : acc2Rgb;
            ctx.strokeStyle = `rgba(${rgb}, ${0.11 + mag * 0.52})`;
            ctx.lineWidth = 0.75 + mag * 1.9;
            ctx.beginPath();
            const mx = (a.x + b.x) * 0.5;
            ctx.moveTo(a.x, a.y);
            ctx.bezierCurveTo(mx, a.y, mx, b.y, b.x, b.y);
            ctx.stroke();

            if (!reduced && hold === 0 && l === curL && mag > 0.16) {
              const t = isBwd ? 1 - gapT : gapT;
              const inv = 1 - t;
              const px = inv * inv * inv * a.x + 3 * inv * inv * t * mx + 3 * inv * t * t * mx + t * t * t * b.x;
              const py = inv * inv * inv * a.y + 3 * inv * inv * t * a.y + 3 * inv * t * t * b.y + t * t * t * b.y;
              const prgb = isBwd ? acc2Rgb : accRgb;
              ctx.fillStyle = `rgba(${prgb}, ${0.6 + mag * 0.4})`;
              ctx.beginPath(); ctx.arc(px, py, 1.6 + mag * 1.4, 0, Math.PI * 2); ctx.fill();
            }
          }
        }
      }

      const labels = ['x₁,x₂', 'h₁ (6)', 'h₂ (6)', 'ŷ'];
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      pos.forEach((ln, l) => {
        ctx.fillStyle = txt3;
        ctx.fillText(labels[l], layerX[l], h - 10);
        ln.forEach((n, j) => {
          const val = isBwd ? Math.min(1, (grads[l]?.[j] || 0) * 3.5) : Math.min(1, acts[l]?.[j] || 0.2);
          const r = l === 0 || l === ARCH.length - 1 ? 8 : 6.5;
          const rgb = isBwd ? acc2Rgb : accRgb;
          if (val > 0.25) {
            ctx.fillStyle = `rgba(${rgb}, ${val * 0.24})`;
            ctx.beginPath(); ctx.arc(n.x, n.y, r + 4.5, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = bg2;
          ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = `rgba(${rgb}, ${0.18 + val * 0.76})`;
          ctx.beginPath(); ctx.arc(n.x, n.y, r - 1.5, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = `rgba(${rgb}, ${0.5 + val * 0.5})`;
          ctx.lineWidth = 1.25;
          ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2); ctx.stroke();
        });
      });

      const boxPad = 16;
      const availW = w - splitX - boxPad * 2, availH = h - boxPad * 2 - 26;
      const side = Math.max(80, Math.min(availW, availH));
      const bx = splitX + (w - splitX - side) / 2, by = (h - 14 - side) / 2;
      const G = 26, cell = side / G;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(bx, by, side, side, 8);
      ctx.clip();

      for (let gy = 0; gy < G; gy++) {
        const x2 = 1.15 - ((gy + 0.5) / G) * 2.3;
        for (let gx = 0; gx < G; gx++) {
          const x1 = -1.15 + ((gx + 0.5) / G) * 2.3;
          const p = forward(x1, x2)[W.length][0];
          const conf = Math.abs(p - 0.5) * 2;
          const rgb = p >= 0.5 ? accRgb : acc2Rgb;
          ctx.fillStyle = `rgba(${rgb}, ${(isLight ? 0.08 : 0.08) + conf * (isLight ? 0.30 : 0.36)})`;
          ctx.fillRect(bx + gx * cell, by + gy * cell, cell + 0.6, cell + 0.6);
        }
      }

      ctx.strokeStyle = brd; ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(bx + side / 2, by); ctx.lineTo(bx + side / 2, by + side);
      ctx.moveTo(bx, by + side / 2); ctx.lineTo(bx + side, by + side / 2);
      ctx.stroke();

      for (const [x1, x2, y] of data) {
        const px = bx + ((x1 + 1.15) / 2.3) * side;
        const py = by + ((1.15 - x2) / 2.3) * side;
        ctx.fillStyle = y ? acc : acc2;
        ctx.beginPath(); ctx.arc(px, py, 3.1, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = bg2; ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();

      ctx.strokeStyle = brd; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(bx, by, side, side, 8); ctx.stroke();
      ctx.fillStyle = txt3; ctx.textAlign = 'center';
      ctx.fillText(hold > 0 ? 'decision boundary · converged ✓' : 'decision boundary (live)', bx + side / 2, h - 10);
      ctx.restore();
    };

    dsBtn.addEventListener('click', () => { dsIdx = (dsIdx + 1) % DATASETS.length; initNet(); draw(); });

    initNet();
    if (reduced) {
      for (let i = 0; i < 90; i++) trainStep();
      hold = 1; draw();
      return;
    }

    let lastTs = performance.now();
    const frame = ts => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      if (hold > 0) {
        hold -= dt;
        if (hold <= 0) { dsIdx = (dsIdx + 1) % DATASETS.length; initNet(); }
      } else {
        const prevBwd = animT >= 1;
        animT += dt * 2.1;
        if (!prevBwd && animT >= 1) {
          phaseEl.textContent = 'BWD'; phaseEl.classList.add('bwd');
        }
        if (animT >= 2) {
          animT -= 2;
          phaseEl.textContent = 'FWD'; phaseEl.classList.remove('bwd');
          for (let k = 0; k < 4; k++) trainStep();
          if ((lastLoss < 0.045 && lastAcc >= 0.96) || epoch >= 180) {
            hold = 3.2;
            phaseEl.textContent = 'CONV ✓'; phaseEl.classList.remove('bwd');
          }
        }
      }
      draw();
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  })();

  /* ---------------- GitHub live data + IST clocks ---------------- */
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
    .catch(() => showStats(36, 25, 7));
  fetch(`https://api.github.com/users/${P.handle}/events/public?per_page=30`)
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(ev => {
      const p = ev.find(e => e.type === 'PushEvent') || ev[0];
      $('#lastpush').innerHTML = p ? `<a href="${gh(p.repo.name)}" target="_blank" rel="noopener">${p.repo.name.split('/')[1]}</a> · ${ago(p.created_at)}` : 'recently';
    })
    .catch(() => $('#lastpush').textContent = 'recently');

  const clock = () => {
    const t = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false });
    if ($('#clock')) $('#clock').textContent = t + ' IST';
    if ($('#hero-clock')) $('#hero-clock').textContent = t + ' IST';
    if ($('#foot-clock')) $('#foot-clock').textContent = t;
  };
  clock(); setInterval(clock, 15000);

  /* ---------------- scroll reveals + smart nav ---------------- */
  const io = new IntersectionObserver(es => es.forEach((e, i) => {
    if (e.isIntersecting) { setTimeout(() => e.target.classList.add('in'), (i % 6) * 65); io.unobserve(e.target); }
  }), { threshold: 0.06, rootMargin: '0px 0px -36px 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  const nav = $('#nav');
  const navLinks = $$('.links a[href^="#"]');
  const secs = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
  const orb = $('.orb'), bar = $('.progress');
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY, h = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    bar.style.width = `${(y / h) * 100}%`;
    if (y > 260 && y > lastY + 8) nav?.classList.add('hidden');
    else if (y < lastY - 6 || y <= 140) nav?.classList.remove('hidden');
    lastY = y;

    let cur = null; secs.forEach(s => { if (s.offsetTop - 180 <= y) cur = s.id; });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${cur}`));
    const p = y / h;
    orb.style.left = `${70 - 45 * Math.sin(p * Math.PI)}%`;
    orb.style.top = `${30 + 40 * p}%`;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------------- contextual cursor + spotlight + magnetic orb ---------------- */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced) {
    document.body.classList.add('has-cursor');
    const dot = $('.cursor'), ring = $('.cursor-ring'), lbl = $('#cursor-label');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.left = mx + 'px'; dot.style.top = my + 'px'; });
    (function loop() { rx += (mx - rx) * .16; ry += (my - ry) * .16; ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', e => {
      const ctxTarget = e.target.closest('[data-cursor]');
      if (ctxTarget) {
        lbl.textContent = ctxTarget.dataset.cursor;
        dot.classList.add('big');
        ring.classList.add('hide');
      } else {
        dot.classList.remove('big');
        ring.classList.remove('hide');
        ring.classList.toggle('hover', !!e.target.closest('a,button'));
      }
    });
  } else { $('.cursor')?.remove(); $('.cursor-ring')?.remove(); }

  document.addEventListener('pointermove', e => {
    const spot = e.target.closest('.card, .work-item');
    if (spot) {
      const r = spot.getBoundingClientRect();
      spot.style.setProperty('--mx', `${e.clientX - r.left}px`);
      spot.style.setProperty('--my', `${e.clientY - r.top}px`);
    }
  });

  const ctaOrb = $('#copy-orb');
  if (ctaOrb && !reduced) {
    ctaOrb.addEventListener('pointermove', e => {
      const r = ctaOrb.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      ctaOrb.style.transform = `translate(${dx * 0.22}px, ${dy * 0.22}px)`;
    });
    ctaOrb.addEventListener('pointerleave', () => { ctaOrb.style.transform = ''; });
  }

  /* ---------------- theme + agent mode ---------------- */
  const root = document.documentElement;
  const toggleTheme = () => {
    const t = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = t;
    localStorage.setItem('theme', t);
    showToast(`Theme · <b>${t}</b>`);
  };
  $('#theme').addEventListener('click', toggleTheme);

  const toMarkdown = () => [
    `# ${P.name} (@${P.handle})`, '', `> ${P.role}`, '',
    `${P.schoolFull} (${P.degree}) · ${P.location}`, '',
    strip(P.aboutStatement || ''), '',
    ...P.bio.map(strip), '',
    '## Impact & Highlights',
    ...(S.metrics || []).map(m => `- ${m.num}${m.sup}: ${m.desc}`),
    ...S.highlights.map(h => `- ${strip(h)}`), '',
    '## Links',
    ...Object.entries(P.links).map(([k, v]) => `- ${k}: ${v}`),
    `- email: ${P.email}`, '',
    '## Selected Work',
    ...S.featured.flatMap((p, i) => [
      `### ${String(i + 1).padStart(2, '0')}. ${p.title} [${p.status}, ${p.year}]`,
      p.subtitle ? `*${p.subtitle}*` : '',
      p.blurb,
      `stack: ${p.tags.join(', ')}`,
      `repo: ${gh(p.repo)}${p.extra ? ' , ' + gh(p.extra) : ''}`, ''
    ].filter(Boolean)),
    '## Lab & Benchmarks',
    ...S.lab.map(p => `- ${p.title} (${p.cat}): ${p.blurb} — ${gh(p.repo)}`), '',
    '## Stack & Where Used',
    ...Object.entries(S.stack).flatMap(([k, v]) => [
      `### ${k}`,
      ...v.map(it => typeof it === 'string' ? `- ${it}` : `- ${it.name}: ${strip(it.used)}`), ''
    ])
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
  $('#copy-md').addEventListener('click', e => {
    navigator.clipboard?.writeText(toMarkdown());
    e.target.textContent = 'copied ✓';
    showToast('Copied agent Markdown to clipboard');
    setTimeout(() => e.target.textContent = 'copy markdown', 1500);
  });
  if (location.hash === '#agent') setMode('agent');

  /* ---------------- command palette, ? shortcuts & ↑↑↓↓ dev inspector ---------------- */
  const open = u => window.open(u, '_blank', 'noopener');
  const go = id => { setMode('human'); nav?.classList.remove('hidden'); setTimeout(() => $(id)?.scrollIntoView({ behavior: 'smooth' }), 30); };
  const keysModal = $('#keys-modal');
  const openKeys = () => { pal.hidden = true; keysModal.hidden = false; };
  const closeKeys = () => { keysModal.hidden = true; };
  $('#keys-btn')?.addEventListener('click', openKeys);
  $('#keys-close')?.addEventListener('click', closeKeys);
  keysModal?.addEventListener('click', e => { if (e.target === keysModal) closeKeys(); });

  const toggleDev = force => {
    const on = typeof force === 'boolean' ? force : !root.classList.contains('dev-mode');
    root.classList.toggle('dev-mode', on);
    $('#dev-badge').hidden = !on;
    showToast(on ? 'Blueprint inspector · <b>ON</b>' : 'Blueprint inspector · <b>OFF</b>');
  };
  $('#dev-badge')?.addEventListener('click', () => toggleDev(false));

  const items = [
    ...[['about', 'About & Metrics'], ['work', 'Selected Work'], ['lab', 'The Lab'], ['stack', 'Interactive Stack'], ['contact', 'Contact']].map(([id, label]) => ({
      t: `go to ${label}`, k: 'section', run: () => go('#' + id)
    })),
    { t: 'open resume', k: 'link', run: () => open(P.links.resume) },
    { t: 'open github', k: 'link', run: () => open(P.links.github) },
    { t: 'open linkedin', k: 'link', run: () => open(P.links.linkedin) },
    { t: 'open codeforces', k: 'link', run: () => open(P.links.codeforces) },
    { t: 'copy email to clipboard', k: 'action', run: () => copyEmail(false) },
    { t: 'toggle dark / light theme (T)', k: 'action', run: toggleTheme },
    { t: 'toggle agent markdown mode (A)', k: 'action', run: () => $('#agent').click() },
    { t: 'keyboard shortcuts (?)', k: 'action', run: openKeys },
    { t: 'toggle blueprint inspector (↑↑↓↓)', k: 'secret', run: () => toggleDev() },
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
  const openPal = () => { closeKeys(); pal.hidden = false; inp.value = ''; sel = 0; draw(); inp.focus(); };
  const closePal = () => pal.hidden = true;
  $('#kbtn').addEventListener('click', openPal);
  pal.addEventListener('click', e => { if (e.target === pal) closePal(); const li = e.target.closest('li[data-n]'); if (li) { closePal(); shown[+li.dataset.n].run(); } });
  inp.addEventListener('input', () => { sel = 0; draw(); });

  const jumpMap = { '0': '#top', '1': '#about', '2': '#work', '3': '#lab', '4': '#stack', '5': '#contact' };
  const seq = [];
  addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? openPal() : closePal(); return; }
    if (!pal.hidden) {
      if (e.key === 'Escape') closePal();
      else if (e.key === 'ArrowDown') { sel = (sel + 1) % Math.max(1, shown.length); draw(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { sel = (sel - 1 + shown.length) % Math.max(1, shown.length); draw(); e.preventDefault(); }
      else if (e.key === 'Enter' && shown[sel]) { closePal(); shown[sel].run(); }
      return;
    }
    if (!keysModal.hidden) {
      if (e.key === 'Escape' || e.key === '?') closeKeys();
      return;
    }
    if (e.key === 'Escape' && root.classList.contains('dev-mode')) { toggleDev(false); return; }
    if (/input|textarea/i.test(document.activeElement?.tagName || '') || e.metaKey || e.ctrlKey || e.altKey) return;

    seq.push(e.key); if (seq.length > 4) seq.shift();
    if (seq.join(',') === 'ArrowUp,ArrowUp,ArrowDown,ArrowDown') { toggleDev(); seq.length = 0; return; }

    if (e.key === '/') { e.preventDefault(); openPal(); }
    else if (e.key === '?') { e.preventDefault(); openKeys(); }
    else if (jumpMap[e.key]) { e.preventDefault(); go(jumpMap[e.key]); }
    else if (e.key.toLowerCase() === 't') { e.preventDefault(); toggleTheme(); }
    else if (e.key.toLowerCase() === 'a') { e.preventDefault(); $('#agent').click(); }
  });

  console.log('%c PT ©26 · press ? for shortcuts, ⌘K to search, or ↑↑↓↓ for blueprint mode ', 'background:#34d399;color:#081217;padding:4px 8px;border-radius:4px;font-family:monospace;font-weight:bold');
})();
