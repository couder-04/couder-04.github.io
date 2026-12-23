/* ============================================================
   script.js: renders everything from data.js + powers simulations & UI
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
  const root = document.documentElement;

  /* ---------------- toast helper ---------------- */
  let toastTimer = null;
  const showToast = html => {
    const el = $('#toast');
    if (!el) return;
    el.innerHTML = html;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  };

  /* ---------------- 4-theme studio ---------------- */
  const THEMES = [
    { id: 'obsidian', name: 'Obsidian Emerald', meta: '#070a0f' },
    { id: 'cobalt', name: 'Midnight Cobalt', meta: '#060814' },
    { id: 'ember', name: 'Carbon Ember', meta: '#09090c' },
    { id: 'light', name: 'Editorial Daylight', meta: '#f6f8fa' }
  ];
  let themeCache = null;
  const readThemeTokens = () => {
    const cs = getComputedStyle(root);
    const get = k => cs.getPropertyValue(k).trim();
    themeCache = {
      acc: get('--accent') || '#2dd4bf',
      accRgb: get('--accent-rgb') || '45, 212, 191',
      acc2: get('--accent2') || '#38bdf8',
      acc2Rgb: get('--accent2-rgb') || '56, 189, 248',
      gold: get('--gold') || '#f59e0b',
      goldRgb: get('--gold-rgb') || '245, 158, 11',
      txt: get('--text') || '#f1f5f9',
      txt2: get('--text2') || '#9fb0c7',
      txt3: get('--text3') || '#64748b',
      brd: get('--border') || 'rgba(148,163,184,0.16)',
      bg2: get('--bg2') || '#0d121b',
      isLight: root.dataset.theme === 'light'
    };
    return themeCache;
  };

  const syncThemeUI = id => {
    $$('[data-set-theme]').forEach(b => b.classList.toggle('on', b.dataset.setTheme === id));
    const meta = $('#meta-theme-color');
    const info = THEMES.find(t => t.id === id) || THEMES[0];
    if (meta) meta.setAttribute('content', info.meta);
    readThemeTokens();
  };

  const applyTheme = (id, announce = true) => {
    const info = THEMES.find(t => t.id === id) || THEMES[0];
    root.dataset.theme = info.id;
    localStorage.setItem('pt_theme_v6', info.id);
    syncThemeUI(info.id);
    if (announce) showToast(`Palette · <b>${esc(info.name)}</b>`);
  };

  const cycleTheme = () => {
    const idx = THEMES.findIndex(t => t.id === root.dataset.theme);
    const next = THEMES[(idx + 1) % THEMES.length];
    applyTheme(next.id, true);
  };

  syncThemeUI(root.dataset.theme || 'obsidian');
  $('#theme')?.addEventListener('click', cycleTheme);
  $$('[data-set-theme]').forEach(btn => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.setTheme, true));
  });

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
  const mWords = S.marquee || ['SIM-TO-REAL RL', 'DEEP LEARNING', 'SYSTEMS'];
  const mSeq = [...mWords, ...mWords];
  $('#marquee').innerHTML = mSeq.map((w, i) =>
    `<span class="${i % 2 ? 'm-out' : 'm-fill'}">${esc(w)}</span><i class="m-dot"></i>`
  ).join('');

  /* ---------------- about + metrics + honors ---------------- */
  if (P.aboutStatement) $('#about-statement').innerHTML = P.aboutStatement;
  if (Array.isArray(S.metrics)) {
    $('#metrics-grid').innerHTML = S.metrics.map(m => `
      <div class="metric">
        <div class="metric-num"><span>${esc(m.num)}</span><sup>${esc(m.sup || '')}</sup></div>
        <p>${esc(m.desc)}</p>
      </div>`).join('');
  }
  if (Array.isArray(S.honors) && $('#honors-grid')) {
    $('#honors-grid').innerHTML = S.honors.map(h => `
      <a class="honor-card" href="${esc(h.target || '#work')}">
        <span class="honor-tag">${esc(h.tag)}</span>
        <h3>${esc(h.title)}</h3>
        <p>${esc(h.detail)}</p>
      </a>`).join('');
  }

  /* ---------------- selected work: filters, rail, showcases & specs modal ---------------- */
  const railEl = $('#work-rail');
  if (railEl) {
    railEl.innerHTML = S.featured.map((p, i) => {
      const id = `work-${String(i + 1).padStart(2, '0')}`;
      return `<a href="#${id}"><b>${String(i + 1).padStart(2, '0')}</b>${esc(p.title)}</a>`;
    }).join('');
  }

  const workCats = ['all', ...new Set(S.featured.map(p => p.cat))];
  const wfEl = $('#work-filters');
  if (wfEl) {
    wfEl.innerHTML = workCats.map((c, i) => {
      const n = c === 'all' ? S.featured.length : S.featured.filter(p => p.cat === c).length;
      return `<button class="${i ? '' : 'on'}" data-wf="${esc(c)}" type="button">${esc(c)}<span class="count">${n}</span></button>`;
    }).join('');
    wfEl.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('#work-filters button').forEach(x => x.classList.toggle('on', x === b));
      $$('.work-item').forEach(item => {
        item.classList.toggle('hide', b.dataset.wf !== 'all' && item.dataset.cat !== b.dataset.wf);
      });
    });
  }

  $('#work-list').innerHTML = S.featured.map((p, i) => {
    const idxStr = String(i + 1).padStart(2, '0');
    const links = Array.isArray(p.links) && p.links.length
      ? p.links
      : [{ label: 'GitHub ↗', url: gh(p.repo) }];
    return `
    <li id="work-${idxStr}" class="work-item ${p.media ? 'has-media' : ''} reveal" data-cat="${esc(p.cat)}" data-repo="${esc(p.repo)}" data-idx="${i}">
      <div class="work-grid">
        <div class="work-body">
          <div class="work-top">
            <span class="work-num">${idxStr}</span>
            <span class="work-eyebrow">${esc(p.eyebrow || p.cat)} · ${esc(p.year)}</span>
            ${p.award ? `<span class="badge award">★ ${esc(p.award)}</span>` : ''}
            <span class="badge ${p.status === 'active' ? 'active' : ''}">${esc(p.status)}</span>
            <span class="badge stars" hidden></span>
          </div>
          <a class="work-title-link" href="${gh(p.repo)}" target="_blank" rel="noopener" data-cursor="REPO ↗">
            <h3>${esc(p.title)} <span class="go">↗</span></h3>
          </a>
          ${p.subtitle ? `<p class="work-sub">${esc(p.subtitle)}</p>` : ''}
          <p class="work-blurb">${esc(p.blurb)}</p>
          ${p.code ? `
            <div class="code-wrap">
              <pre class="work-code">${esc(p.code)}</pre>
              <button class="code-copy" type="button" data-copy="${esc(p.code)}">Copy</button>
            </div>` : ''}
          <div class="work-foot">
            <div class="tags">${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
            <div class="work-actions">
              ${p.specs ? `<button class="act-btn spec-trigger" type="button" data-spec="${i}">Specs &amp; Arch</button>` : ''}
              ${links.map(l => `<a class="act-btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}
            </div>
          </div>
        </div>
        ${p.media ? `
          <figure class="work-media" data-spec="${i}" data-cursor="SPECS">
            <img src="${esc(p.media)}" alt="${esc(p.title)} preview" loading="lazy" />
            ${p.mediaCaption ? `<figcaption>${esc(p.mediaCaption)}</figcaption>` : ''}
          </figure>` : ''}
      </div>
    </li>`;
  }).join('');

  /* copy code buttons */
  $('#work-list').addEventListener('click', e => {
    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      navigator.clipboard?.writeText(copyBtn.dataset.copy);
      const prev = copyBtn.textContent;
      copyBtn.textContent = 'Copied ✓';
      showToast('Copied snippet to clipboard');
      setTimeout(() => { copyBtn.textContent = prev; }, 1400);
      return;
    }
    const specBtn = e.target.closest('[data-spec]');
    if (specBtn) {
      openSpec(+specBtn.dataset.spec);
    }
  });

  /* ---------------- Project Architecture & Specs Modal ---------------- */
  const specModal = $('#spec-modal');
  let curSpecIdx = 0;

  const renderSpec = idx => {
    curSpecIdx = (idx + S.featured.length) % S.featured.length;
    const p = S.featured[curSpecIdx];
    const sp = p.specs || {};
    const num = String(curSpecIdx + 1).padStart(2, '0');
    $('#spec-eyebrow').textContent = `${num} // ${p.eyebrow || p.cat} · ${p.year}${p.award ? ' · ★ ' + p.award : ''}`;
    $('#spec-title').textContent = p.title;
    $('#spec-sub').textContent = p.subtitle || '';
    $('#spec-summary').textContent = sp.summary || p.blurb;
    $('#spec-bench').innerHTML = (sp.benchmarks || []).map(b =>
      `<div class="bench-cell"><span>${esc(b.k)}</span><b>${esc(b.v)}</b></div>`
    ).join('');
    const diagWrap = $('.spec-diag-wrap', specModal);
    if (sp.diagram) {
      diagWrap.hidden = false;
      $('#spec-diag').textContent = sp.diagram;
    } else {
      diagWrap.hidden = true;
    }
    $('#spec-bullets').innerHTML = (sp.bullets || []).map(b => `<li>${esc(b)}</li>`).join('');
    const links = Array.isArray(p.links) && p.links.length ? p.links : [{ label: 'GitHub ↗', url: gh(p.repo) }];
    $('#spec-links').innerHTML = links.map(l =>
      `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`
    ).join('');
  };

  const openSpec = idx => {
    if (!specModal) return;
    pal.hidden = true;
    keysModal.hidden = true;
    renderSpec(idx);
    specModal.hidden = false;
  };
  const closeSpec = () => { if (specModal) specModal.hidden = true; };

  $('#spec-close')?.addEventListener('click', closeSpec);
  $('#spec-prev')?.addEventListener('click', () => renderSpec(curSpecIdx - 1));
  $('#spec-next')?.addEventListener('click', () => renderSpec(curSpecIdx + 1));
  specModal?.addEventListener('click', e => { if (e.target === specModal) closeSpec(); });

  /* ---------------- lab grid: filters, instant search & sort ---------------- */
  let labCat = 'all';
  let labQuery = '';
  let labSortStars = false;
  const starMap = {};

  const renderLab = () => {
    const q = labQuery.trim().toLowerCase();
    const indexed = S.lab.map((p, idx) => ({ ...p, _idx: idx, _stars: starMap[p.repo.toLowerCase()] || 0 }));
    if (labSortStars) indexed.sort((a, b) => (b._stars - a._stars) || (a._idx - b._idx));

    const visible = indexed.filter(p => {
      if (labCat !== 'all' && p.cat !== labCat) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.cat} ${p.blurb} ${p.tags.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });

    $('#lab-grid').innerHTML = visible.map(p => `
      <a class="card reveal in" data-cat="${esc(p.cat)}" data-repo="${esc(p.repo)}" data-cursor="CODE ↗" href="${gh(p.repo)}" target="_blank" rel="noopener">
        <div class="top"><span>${esc(p.cat)}</span><span class="st">${p._stars ? `★ ${p._stars}` : ''}</span><span>↗</span></div>
        <h4>${esc(p.title)}</h4>
        <p>${esc(p.blurb)}</p>
        <div class="tags">${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      </a>`).join('');

    const emptyEl = $('#lab-empty');
    if (emptyEl) emptyEl.hidden = visible.length > 0;
  };

  const cats = ['all', ...new Set(S.lab.map(p => p.cat))];
  $('#filters').innerHTML = cats.map((c, i) => {
    const n = c === 'all' ? S.lab.length : S.lab.filter(p => p.cat === c).length;
    return `<button class="${i ? '' : 'on'}" data-f="${esc(c)}" type="button">${esc(c)}<span class="count">${n}</span></button>`;
  }).join('');
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    labCat = b.dataset.f;
    $$('#filters button').forEach(x => x.classList.toggle('on', x === b));
    renderLab();
  });

  $('#lab-search')?.addEventListener('input', e => {
    labQuery = e.target.value;
    renderLab();
  });
  $('#lab-sort')?.addEventListener('click', e => {
    labSortStars = !labSortStars;
    e.currentTarget.classList.toggle('on', labSortStars);
    e.currentTarget.textContent = labSortStars ? 'Sort: Stars ★' : 'Sort: Featured';
    renderLab();
  });
  $('#lab-reset')?.addEventListener('click', () => {
    labCat = 'all';
    labQuery = '';
    if ($('#lab-search')) $('#lab-search').value = '';
    $$('#filters button').forEach((x, i) => x.classList.toggle('on', i === 0));
    renderLab();
  });
  renderLab();

  /* ---------------- connected interactive stack ---------------- */
  const defaultHint = "Hover or tap any tool below to see where I've used it — and jump straight to the build.";
  const inspectorEl = $('#stack-inspector');
  const hintEl = $('#stack-hint');
  const projChipsEl = $('#stack-projects');
  let pinnedTool = null;

  const findProjectAction = name => {
    const featIdx = S.featured.findIndex(p => p.title.toLowerCase() === name.toLowerCase());
    if (featIdx >= 0) {
      return {
        label: `${S.featured[featIdx].title} ↑`,
        run: () => {
          // Ensure work filter doesn't hide it
          $$('#work-filters button').forEach((b, i) => b.classList.toggle('on', i === 0));
          $$('.work-item').forEach(it => it.classList.remove('hide'));
          const target = $(`#work-${String(featIdx + 1).padStart(2, '0')}`);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            target.classList.add('flash');
            setTimeout(() => target.classList.remove('flash'), 1800);
          }
        }
      };
    }
    const labProj = S.lab.find(p => p.title.toLowerCase() === name.toLowerCase());
    if (labProj) {
      return {
        label: `${labProj.title} ↗`,
        run: () => window.open(gh(labProj.repo), '_blank', 'noopener')
      };
    }
    return null;
  };

  $('#stack-list').innerHTML = Object.entries(S.stack).map(([group, list]) => `
    <div class="stack-row reveal">
      <span class="label">${esc(group)}</span>
      <div class="items">
        ${list.map(item => {
          const obj = typeof item === 'string'
            ? { name: item, used: `<b>${esc(item)}</b> — core part of my daily toolkit.`, projects: [] }
            : item;
          const projs = (obj.projects || []).join('|');
          return `<button type="button" class="tool-item" data-used="${esc(obj.used)}" data-projs="${esc(projs)}">${esc(obj.name)}</button>`;
        }).join('')}
      </div>
    </div>`).join('');

  const showToolHint = btn => {
    if (!btn || !hintEl) return;
    hintEl.innerHTML = btn.dataset.used;
    inspectorEl?.classList.add('on');
    const names = (btn.dataset.projs || '').split('|').filter(Boolean);
    if (projChipsEl) {
      if (names.length) {
        projChipsEl.hidden = false;
        projChipsEl.innerHTML = `<span>Jump to:</span>` + names.map(n =>
          `<button type="button" class="stack-proj-chip" data-jump-proj="${esc(n)}">${esc(n)}</button>`
        ).join('');
      } else {
        projChipsEl.hidden = true;
        projChipsEl.innerHTML = '';
      }
    }
  };

  const clearToolHint = () => {
    if (pinnedTool) return showToolHint(pinnedTool);
    if (!hintEl) return;
    hintEl.textContent = defaultHint;
    inspectorEl?.classList.remove('on');
    if (projChipsEl) { projChipsEl.hidden = true; projChipsEl.innerHTML = ''; }
  };

  projChipsEl?.addEventListener('click', e => {
    const chip = e.target.closest('[data-jump-proj]');
    if (!chip) return;
    const act = findProjectAction(chip.dataset.jumpProj);
    if (act) act.run();
  });

  $$('.tool-item').forEach(btn => {
    btn.addEventListener('mouseenter', () => { if (!pinnedTool) showToolHint(btn); });
    btn.addEventListener('focus', () => { if (!pinnedTool) showToolHint(btn); });
    btn.addEventListener('mouseleave', clearToolHint);
    btn.addEventListener('blur', clearToolHint);
    btn.addEventListener('click', () => {
      const same = pinnedTool === btn;
      $$('.tool-item').forEach(b => b.classList.remove('active'));
      pinnedTool = same ? null : btn;
      if (pinnedTool) {
        pinnedTool.classList.add('active');
        showToolHint(pinnedTool);
      } else {
        clearToolHint();
      }
    });
  });

  /* ---------------- typed prompt ---------------- */
  const cmds = [
    'python run_policy.py --policy final.pt --cmd_vx 8.0',
    'clang++ -std=c++17 -O3 cortexcpp',
    'bash scripts/demo.sh --truthvis',
    './emu -trace -dump bub.o',
    'python suite.py --cases all --actuator p50'
  ];
  (function type(ci = 0, i = 0, del = false) {
    const el = $('#typed'), c = cmds[ci];
    if (!el) return;
    el.textContent = c.slice(0, i);
    if (!del && i < c.length) return setTimeout(() => type(ci, i + 1), 44 + Math.random() * 48);
    if (!del) return setTimeout(() => type(ci, i, true), 1850);
    if (i > 0) return setTimeout(() => type(ci, i - 1, true), 20);
    setTimeout(() => type((ci + 1) % cmds.length, 0), 260);
  })();

  /* ============================================================
     DUAL-ENGINE HERO HUD CONTROLLER (`quad` ⇄ `mlp`)
     ============================================================ */
  let activeHud = 'quad';
  const phaseEl = $('#net-phase');
  const dsBtn = $('#net-ds');
  const quadCanvas = $('#quad-canvas');
  const mlpCanvas = $('#net-canvas');
  let onHudDatasetClick = () => {};
  let syncHudHeader = () => {};

  const setHudMode = (mode, announce = false) => {
    activeHud = mode === 'mlp' ? 'mlp' : 'quad';
    $$('.hud-tab').forEach(b => {
      const on = b.dataset.hud === activeHud;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', String(on));
    });
    if (quadCanvas) quadCanvas.hidden = activeHud !== 'quad';
    if (mlpCanvas) mlpCanvas.hidden = activeHud !== 'mlp';
    if ($('#hud-foot-quad')) $('#hud-foot-quad').hidden = activeHud !== 'quad';
    if ($('#hud-foot-mlp')) $('#hud-foot-mlp').hidden = activeHud !== 'mlp';
    syncHudHeader();
    if (announce) {
      showToast(activeHud === 'quad'
        ? 'HUD · <b>DHAV-Hy 50 Hz Locomotion Sim</b>'
        : 'HUD · <b>Live MLP Backprop Trainer</b>');
    }
  };

  $$('.hud-tab').forEach(btn => {
    btn.addEventListener('click', () => setHudMode(btn.dataset.hud, false));
  });
  dsBtn?.addEventListener('click', () => onHudDatasetClick());

  /* ---------------- ENGINE 1: DHAV-Hy 50 Hz WHEELED QUADRUPED SIM ---------------- */
  const quadApi = (() => {
    if (!quadCanvas) return { sync: () => {}, nextScenario: () => {} };
    const ctx = quadCanvas.getContext('2d');
    const SCENARIOS = [
      { id: 'sprint', label: 'sprint ↻', title: '100M FLAT DASH', defaultVx: 7.6 },
      { id: 'stairs', label: 'stairs ↻', title: 'STAIR CLIMB (BLIND)', defaultVx: 2.8 },
      { id: 'rough', label: 'rough ↻', title: 'ROUGH TERRAIN', defaultVx: 4.8 },
      { id: 'payload', label: 'payload ↻', title: '+10 KG CoM PAYLOAD', defaultVx: 5.1 }
    ];
    let scIdx = 0;
    let cmdVx = 7.6;
    let actualVx = 7.2;
    let worldX = 0;
    let phase = 0;
    let wheelAngle = 0;
    let pushImpulse = 0;
    let pitch = 0, pitchVel = 0;
    let weights = { ROLL: 0, CLIMB: 0, MID: 0.08, HIGH: 0.92 };
    const pitchHist = Array(44).fill(0);
    let histTick = 0;

    const speedInput = $('#q-speed');
    const cmdOut = $('#q-cmd');
    const expOut = $('#q-exp');
    const msOut = $('#q-ms');
    const cbfOut = $('#q-cbf');

    const terrainH = x => {
      const sc = SCENARIOS[scIdx].id;
      if (sc === 'stairs') {
        // Repeating stair pyramid: 5 steps up, flat landing, 5 steps down, flat runway
        const period = 16.0;
        const u = ((x % period) + period) % period;
        const stepH = 0.11, stepW = 0.72;
        if (u < 3.6) return Math.floor(u / stepW) * stepH;
        if (u < 6.4) return 5 * stepH;
        if (u < 10.0) return Math.max(0, (5 - Math.floor((u - 6.4) / stepW)) * stepH);
        return 0;
      }
      if (sc === 'rough') {
        return 0.075 * Math.sin(x * 1.45) + 0.045 * Math.cos(x * 3.1) + 0.025 * Math.sin(x * 6.4);
      }
      if (sc === 'payload') {
        return 0.03 * Math.sin(x * 0.9);
      }
      return 0;
    };

    const solveIK2Link = (hx, hy, fx, fy, l1, l2) => {
      const dx = fx - hx, dy = fy - hy;
      const d = Math.min(l1 + l2 - 0.5, Math.max(Math.abs(l1 - l2) + 0.5, Math.hypot(dx, dy)));
      const a = Math.atan2(dy, dx);
      const cosKnee = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d);
      const bend = Math.acos(Math.max(-1, Math.min(1, cosKnee)));
      // Knee bends backward/upward realistically for quadruped stance
      const th = a - bend * 0.85;
      return { kx: hx + Math.cos(th) * l1, ky: hy + Math.sin(th) * l1 };
    };

    const updateTargets = dt => {
      const sc = SCENARIOS[scIdx].id;
      actualVx += (cmdVx - actualVx) * Math.min(1, dt * 3.4);
      worldX += actualVx * dt;
      wheelAngle += (actualVx / 0.18) * dt;

      // Determine supervisor expert target weights
      let tR = 0, tC = 0, tM = 0, tH = 0;
      if (sc === 'stairs') {
        const slope = Math.abs(terrainH(worldX + 0.45) - terrainH(worldX - 0.45));
        tC = slope > 0.04 ? 0.86 : 0.42;
        tM = 1 - tC;
      } else if (sc === 'payload') {
        // Supervisor locks onto payload-trained MID expert under heavy load
        tM = actualVx > 2.1 ? 0.88 : 0.35;
        tR = 1 - tM;
      } else if (actualVx < 2.45) {
        tR = 1;
      } else if (actualVx < 5.4) {
        const alpha = (actualVx - 2.45) / 2.95;
        tR = Math.max(0, 0.35 * (1 - alpha * 2));
        tM = 1 - tR - Math.max(0, (alpha - 0.65) * 1.4);
        tH = Math.max(0, 1 - tR - tM);
      } else {
        const alpha = Math.min(1, (actualVx - 5.4) / 1.4);
        tH = 0.72 + 0.28 * alpha;
        tM = 1 - tH;
      }

      const blend = Math.min(1, dt * 6.5);
      weights.ROLL += (tR - weights.ROLL) * blend;
      weights.CLIMB += (tC - weights.CLIMB) * blend;
      weights.MID += (tM - weights.MID) * blend;
      weights.HIGH += (tH - weights.HIGH) * blend;

      const strideFreq = 1.6 + actualVx * 0.52;
      phase += dt * strideFreq * Math.PI * 2;

      // Spring-damper body pitch + terrain slope + gallop pitch + push disturbance
      const groundSlope = Math.atan2(terrainH(worldX + 0.42) - terrainH(worldX - 0.42), 0.84);
      const gallopAmp = (weights.MID * 0.055 + weights.HIGH * 0.115);
      const targetPitch = -groundSlope * 0.75 + Math.sin(phase) * gallopAmp;
      pitchVel += ((targetPitch - pitch) * 46 - pitchVel * 9.5 + pushImpulse) * dt;
      pitch += pitchVel * dt;
      pushImpulse *= Math.pow(0.04, dt);

      histTick += dt;
      if (histTick > 0.045) {
        histTick = 0;
        pitchHist.push(pitch);
        if (pitchHist.length > 44) pitchHist.shift();
      }

      // Dominant expert label
      const dom = Object.entries(weights).sort((a, b) => b[1] - a[1])[0][0];
      if (cmdOut) cmdOut.textContent = `${cmdVx.toFixed(1)} m/s`;
      if (expOut) expOut.textContent = dom;
      if (msOut) msOut.textContent = `${(6.9 + 0.35 * Math.sin(worldX * 1.7)).toFixed(1)} ms`;
      const cbfActive = (weights.HIGH > 0.45 || Math.abs(pitch) > 0.16);
      if (cbfOut) cbfOut.textContent = Math.abs(pushImpulse) > 1.5 ? 'PUSH!' : (cbfActive ? 'GUARD' : 'SAFE');
      if (activeHud === 'quad' && phaseEl) {
        phaseEl.textContent = `${dom} · ${actualVx.toFixed(1)}m/s`;
        phaseEl.classList.toggle('bwd', Math.abs(pushImpulse) > 1.5);
      }
    };

    const drawQuad = () => {
      if (activeHud !== 'quad') return;
      const rect = quadCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(rect.width * dpr), ch = Math.round(rect.height * dpr);
      if (quadCanvas.width !== cw || quadCanvas.height !== ch) {
        quadCanvas.width = cw; quadCanvas.height = ch;
      }

      const T = themeCache || readThemeTokens();
      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width, h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const scale = Math.min(w / 6.2, h / 3.4); // pixels per meter
      const baseGroundY = h * 0.77;
      const robotScreenX = w * 0.44;
      const screenToWorldX = sx => worldX + (sx - robotScreenX) / scale;
      const worldToScreenY = wy => baseGroundY - wy * scale;

      // Subtle speed lines in sprint/high mode
      if (actualVx > 4.2 && !reduced) {
        ctx.strokeStyle = `rgba(${T.accRgb}, ${Math.min(0.22, (actualVx - 4.0) * 0.04)})`;
        ctx.lineWidth = 1;
        for (let i = 0; i < 6; i++) {
          const ly = 56 + i * ((baseGroundY - 82) / 5);
          const lx = ((w - ((worldX * 95 + i * 137) % (w + 90))) - 45);
          ctx.beginPath();
          ctx.moveTo(lx, ly);
          ctx.lineTo(lx + 24 + actualVx * 4, ly);
          ctx.stroke();
        }
      }

      // Draw scrolling terrain profile + grid fill
      ctx.beginPath();
      for (let sx = 0; sx <= w; sx += 4) {
        const wx = screenToWorldX(sx);
        const sy = worldToScreenY(terrainH(wx));
        if (sx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = `rgba(${T.accRgb}, 0.65)`;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, baseGroundY - 30, 0, h);
      grad.addColorStop(0, `rgba(${T.accRgb}, 0.14)`);
      grad.addColorStop(1, `rgba(${T.accRgb}, 0.01)`);
      ctx.fillStyle = grad;
      ctx.fill();

      // Distance tick markers on ground every 2 meters
      ctx.font = '9.5px "JetBrains Mono", monospace';
      ctx.fillStyle = T.txt3;
      ctx.textAlign = 'center';
      const firstTick = Math.floor(screenToWorldX(0) / 2) * 2;
      const lastTick = Math.ceil(screenToWorldX(w) / 2) * 2;
      for (let m = firstTick; m <= lastTick; m += 2) {
        const sx = robotScreenX + (m - worldX) * scale;
        const sy = worldToScreenY(terrainH(m));
        ctx.strokeStyle = T.brd;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx, sy + 7);
        ctx.stroke();
        if (m % 10 === 0) {
          ctx.fillText(`${((m % 100) + 100) % 100}m`, sx, sy + 18);
        }
      }

      // Compute quadruped body pose
      const groundUnder = 0.5 * (terrainH(worldX - 0.28) + terrainH(worldX + 0.28));
      const gaitLift = (weights.MID * 0.035 + weights.HIGH * 0.068) * Math.abs(Math.sin(phase));
      const crouch = SCENARIOS[scIdx].id === 'payload' ? -0.025 : 0;
      const bodyWorldY = groundUnder + 0.43 + gaitLift + crouch;
      const bx = robotScreenX;
      const by = worldToScreenY(bodyWorldY);

      const bodyHalfL = 0.31 * scale;
      const bodyH = 0.13 * scale;
      const l1 = 0.23 * scale, l2 = 0.23 * scale, wheelR = 0.086 * scale;

      const cosP = Math.cos(pitch), sinP = Math.sin(pitch);
      const hipPos = sign => ({
        x: bx + sign * bodyHalfL * 0.78 * cosP,
        y: by + sign * bodyHalfL * 0.78 * sinP
      });

      // 4 legs: [sideSign (-1 rear, +1 front), phaseOffset, depthLayer (0 far, 1 near)]
      // Gallop uses rotary phase offsets; Roll keeps legs steady
      const legAmpX = (weights.CLIMB * 0.13 + weights.MID * 0.16 + weights.HIGH * 0.25) * scale;
      const legAmpY = (weights.CLIMB * 0.14 + weights.MID * 0.09 + weights.HIGH * 0.14) * scale;
      const legs = [
        { s: -1, ph: 0.55, near: false },
        { s: +1, ph: 3.35, near: false },
        { s: -1, ph: 0.0,  near: true },
        { s: +1, ph: 2.75, near: true }
      ];

      const drawLeg = leg => {
        const hip = hipPos(leg.s);
        const cyc = phase + leg.ph;
        const swingX = Math.cos(cyc) * legAmpX;
        const liftY = Math.max(0, Math.sin(cyc)) * legAmpY;
        const footWorldX = worldX + (hip.x + swingX - robotScreenX) / scale;
        const groundY = worldToScreenY(terrainH(footWorldX)) - wheelR;
        const fx = hip.x + swingX;
        const fy = Math.min(groundY, groundY - liftY);
        const knee = solveIK2Link(hip.x, hip.y, fx, fy, l1, l2);

        const alpha = leg.near ? 0.96 : 0.36;
        // Thigh & Calf links
        ctx.strokeStyle = leg.near ? T.txt : T.txt2;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = leg.near ? 3.4 : 2.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(hip.x, hip.y);
        ctx.lineTo(knee.x, knee.y);
        ctx.lineTo(fx, fy);
        ctx.stroke();

        // Wheel
        ctx.fillStyle = T.bg2;
        ctx.strokeStyle = leg.near ? T.acc : T.txt3;
        ctx.lineWidth = leg.near ? 2.2 : 1.5;
        ctx.beginPath();
        ctx.arc(fx, fy, wheelR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Rotating wheel spokes
        for (let k = 0; k < 3; k++) {
          const ang = wheelAngle + (k * Math.PI * 2) / 3;
          ctx.beginPath();
          ctx.moveTo(fx, fy);
          ctx.lineTo(fx + Math.cos(ang) * (wheelR - 1.5), fy + Math.sin(ang) * (wheelR - 1.5));
          ctx.stroke();
        }

        // Hip & knee joints
        ctx.fillStyle = leg.near ? T.acc2 : T.txt3;
        ctx.beginPath(); ctx.arc(knee.x, knee.y, 2.6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(hip.x, hip.y, 3.0, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      };

      // Far legs -> Chassis -> Near legs
      legs.filter(l => !l.near).forEach(drawLeg);

      // Chassis torso
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(pitch);

      // Payload block if in payload scenario
      if (SCENARIOS[scIdx].id === 'payload') {
        ctx.fillStyle = `rgba(${T.goldRgb}, 0.22)`;
        ctx.strokeStyle = T.gold;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(-bodyHalfL * 0.42, -bodyH * 1.42, bodyHalfL * 0.96, bodyH * 0.86, 4);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = T.gold;
        ctx.font = 'bold 8.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('10 KG', bodyHalfL * 0.06, -bodyH * 0.86);
      }

      ctx.fillStyle = T.bg2;
      ctx.strokeStyle = T.acc;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-bodyHalfL, -bodyH / 2, bodyHalfL * 2, bodyH, 6);
      ctx.fill();
      ctx.stroke();

      // Inner accent stripe + blind IMU core (no camera cone!)
      ctx.fillStyle = `rgba(${T.accRgb}, 0.25)`;
      ctx.fillRect(-bodyHalfL + 5, -2.5, bodyHalfL * 2 - 10, 5);
      ctx.fillStyle = T.acc2;
      ctx.beginPath();
      ctx.arc(bodyHalfL - 8, 0, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      legs.filter(l => l.near).forEach(drawLeg);

      // Top-Left HUD: Scenario & 4-Expert Supervisor Cross-Fade Bars
      const pad = 13;
      ctx.textAlign = 'left';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.fillStyle = T.acc;
      ctx.fillText(`${SCENARIOS[scIdx].title} · BLIND 360-DIM`, pad, 19);
      ctx.font = '9.5px "JetBrains Mono", monospace';
      ctx.fillStyle = T.txt3;
      ctx.fillText('click robot for 250N push test', pad, 32);

      const expList = [['ROLL', weights.ROLL], ['CLIMB', weights.CLIMB], ['MID', weights.MID], ['HIGH', weights.HIGH]];
      expList.forEach(([name, val], idx) => {
        const y = 44 + idx * 13;
        ctx.fillStyle = val > 0.45 ? T.txt : T.txt3;
        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.fillText(name, pad, y + 7);
        const barX = pad + 36, barW = 56;
        ctx.fillStyle = `rgba(${T.accRgb}, 0.12)`;
        ctx.fillRect(barX, y, barW, 6.5);
        ctx.fillStyle = val > 0.45 ? T.acc : T.acc2;
        ctx.fillRect(barX, y, Math.max(1.5, barW * Math.min(1, val)), 6.5);
      });

      // Top-Right HUD: IMU Pitch Trace & Live Speedometer
      const rx = w - pad;
      ctx.textAlign = 'right';
      ctx.font = 'bold 18px "Anybody", sans-serif';
      ctx.fillStyle = T.txt;
      ctx.fillText(`${actualVx.toFixed(1)} m/s`, rx, 25);
      ctx.font = '9.5px "JetBrains Mono", monospace';
      ctx.fillStyle = T.txt3;
      ctx.fillText(`pitch ${(pitch * 57.3).toFixed(1)}° · 50 Hz`, rx, 38);

      // Mini IMU pitch oscilloscope
      const sw = 86, sh = 24, sx0 = rx - sw, sy0 = 46;
      ctx.strokeStyle = T.brd;
      ctx.lineWidth = 1;
      ctx.strokeRect(sx0, sy0, sw, sh);
      ctx.beginPath();
      pitchHist.forEach((pVal, i) => {
        const px = sx0 + (i / (pitchHist.length - 1)) * sw;
        const py = sy0 + sh / 2 - Math.max(-1, Math.min(1, pVal * 3.2)) * (sh * 0.42);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = T.acc2;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.restore();
    };

    const setScenario = idx => {
      scIdx = (idx + SCENARIOS.length) % SCENARIOS.length;
      cmdVx = SCENARIOS[scIdx].defaultVx;
      if (speedInput) speedInput.value = String(cmdVx);
      if (activeHud === 'quad' && dsBtn) dsBtn.textContent = SCENARIOS[scIdx].label;
    };

    speedInput?.addEventListener('input', e => {
      cmdVx = parseFloat(e.target.value) || 4.0;
    });

    quadCanvas.addEventListener('click', () => {
      pushImpulse = (Math.random() > 0.5 ? 1 : -1) * 7.5;
      showToast('Applied <b>250 N disturbance impulse</b> · watch blind IMU recovery');
    });

    let lastTs = performance.now();
    const loop = ts => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      if (activeHud === 'quad') {
        updateTargets(reduced ? 0 : dt);
        drawQuad();
      }
      requestAnimationFrame(loop);
    };
    if (reduced) { updateTargets(0.02); drawQuad(); }
    else requestAnimationFrame(loop);

    return {
      sync: () => {
        if (dsBtn) dsBtn.textContent = SCENARIOS[scIdx].label;
        const dom = Object.entries(weights).sort((a, b) => b[1] - a[1])[0][0];
        if (phaseEl) {
          phaseEl.textContent = `${dom} · ${actualVx.toFixed(1)}m/s`;
          phaseEl.classList.remove('bwd');
        }
        drawQuad();
      },
      nextScenario: () => setScenario(scIdx + 1)
    };
  })();

  /* ---------------- ENGINE 2: THEME-AWARE INTERACTIVE MLP TRAINER ---------------- */
  const mlpApi = (() => {
    if (!mlpCanvas) return { sync: () => {}, nextDataset: () => {} };
    const ctx = mlpCanvas.getContext('2d');
    const ARCH = [2, 6, 6, 1];
    const DATASETS = ['circles', 'moons', 'xor'];
    let dsIdx = 0, data = [], W = [], B = [], mW = [], vW = [], mB = [], vB = [];
    let acts = ARCH.map(n => Array(n).fill(0));
    let grads = ARCH.map(n => Array(n).fill(0));
    let epoch = 0, adamT = 0, lastLoss = 0.6931, lastAcc = 0.5, lastGrad = 0, hold = 0;
    const losses = [];
    let animT = 0;
    let plotBox = { bx: 0, by: 0, side: 100 };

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
      if (activeHud === 'mlp' && dsBtn) dsBtn.textContent = `${DATASETS[dsIdx]} ↻`;
      evalMetrics();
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

    const drawMlp = () => {
      if (activeHud !== 'mlp') return;
      const rect = mlpCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(rect.width * dpr), ch = Math.round(rect.height * dpr);
      if (mlpCanvas.width !== cw || mlpCanvas.height !== ch) { mlpCanvas.width = cw; mlpCanvas.height = ch; }

      const T = themeCache || readThemeTokens();
      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width, h = rect.height;
      ctx.clearRect(0, 0, w, h);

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

      ctx.strokeStyle = T.brd; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(splitX, 14); ctx.lineTo(splitX, h - 14); ctx.stroke();

      for (let l = 0; l < W.length; l++) {
        for (let j = 0; j < W[l].length; j++) {
          for (let i = 0; i < W[l][j].length; i++) {
            const wt = W[l][j][i], mag = Math.min(1, Math.abs(wt) / 2.2);
            const a = pos[l][i], b = pos[l + 1][j];
            const rgb = wt >= 0 ? T.accRgb : T.acc2Rgb;
            ctx.strokeStyle = `rgba(${rgb}, ${0.12 + mag * 0.52})`;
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
              const prgb = isBwd ? T.acc2Rgb : T.accRgb;
              ctx.fillStyle = `rgba(${prgb}, ${0.65 + mag * 0.35})`;
              ctx.beginPath(); ctx.arc(px, py, 1.6 + mag * 1.4, 0, Math.PI * 2); ctx.fill();
            }
          }
        }
      }

      const labels = ['x₁,x₂', 'h₁ (6)', 'h₂ (6)', 'ŷ'];
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      pos.forEach((ln, l) => {
        ctx.fillStyle = T.txt3;
        ctx.fillText(labels[l], layerX[l], h - 10);
        ln.forEach((n, j) => {
          const val = isBwd ? Math.min(1, (grads[l]?.[j] || 0) * 3.5) : Math.min(1, acts[l]?.[j] || 0.2);
          const r = l === 0 || l === ARCH.length - 1 ? 8 : 6.5;
          const rgb = isBwd ? T.acc2Rgb : T.accRgb;
          if (val > 0.25) {
            ctx.fillStyle = `rgba(${rgb}, ${val * 0.24})`;
            ctx.beginPath(); ctx.arc(n.x, n.y, r + 4.5, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = T.bg2;
          ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = `rgba(${rgb}, ${0.20 + val * 0.75})`;
          ctx.beginPath(); ctx.arc(n.x, n.y, r - 1.5, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = `rgba(${rgb}, ${0.55 + val * 0.45})`;
          ctx.lineWidth = 1.25;
          ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2); ctx.stroke();
        });
      });

      const boxPad = 16;
      const availW = w - splitX - boxPad * 2, availH = h - boxPad * 2 - 26;
      const side = Math.max(80, Math.min(availW, availH));
      const bx = splitX + (w - splitX - side) / 2, by = (h - 14 - side) / 2;
      plotBox = { bx, by, side };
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
          const rgb = p >= 0.5 ? T.accRgb : T.acc2Rgb;
          ctx.fillStyle = `rgba(${rgb}, ${0.07 + conf * (T.isLight ? 0.28 : 0.34)})`;
          ctx.fillRect(bx + gx * cell, by + gy * cell, cell + 0.6, cell + 0.6);
        }
      }

      ctx.strokeStyle = T.brd; ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(bx + side / 2, by); ctx.lineTo(bx + side / 2, by + side);
      ctx.moveTo(bx, by + side / 2); ctx.lineTo(bx + side, by + side / 2);
      ctx.stroke();

      for (const [x1, x2, y] of data) {
        const px = bx + ((x1 + 1.15) / 2.3) * side;
        const py = by + ((1.15 - x2) / 2.3) * side;
        ctx.fillStyle = y ? T.acc : T.acc2;
        ctx.beginPath(); ctx.arc(px, py, 3.1, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = T.bg2; ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();

      ctx.strokeStyle = T.brd; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(bx, by, side, side, 8); ctx.stroke();
      ctx.fillStyle = T.txt3; ctx.textAlign = 'center';
      ctx.fillText(hold > 0 ? 'converged ✓ (click to add pt)' : 'decision boundary (click +pt)', bx + side / 2, h - 10);
      ctx.restore();
    };

    // Interactive click-to-add-point in the 2D decision boundary box
    const addPointFromEvent = (e, cls) => {
      const r = mlpCanvas.getBoundingClientRect();
      const cx = e.clientX - r.left, cy = e.clientY - r.top;
      const { bx, by, side } = plotBox;
      if (cx < bx || cx > bx + side || cy < by || cy > by + side) return false;
      const x1 = ((cx - bx) / side) * 2.3 - 1.15;
      const x2 = 1.15 - ((cy - by) / side) * 2.3;
      data.push([x1, x2, cls]);
      hold = 0;
      if (epoch > 140) epoch = 60; // keep training smoothly around new point
      evalMetrics();
      drawMlp();
      showToast(`Added class <b>${cls}</b> sample at (${x1.toFixed(2)}, ${x2.toFixed(2)})`);
      return true;
    };

    mlpCanvas.addEventListener('click', e => {
      addPointFromEvent(e, e.shiftKey ? 0 : 1);
    });
    mlpCanvas.addEventListener('contextmenu', e => {
      if (addPointFromEvent(e, 0)) e.preventDefault();
    });

    initNet();
    let lastTs = performance.now();
    const frame = ts => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      if (activeHud === 'mlp') {
        if (hold > 0) {
          hold -= dt;
          if (hold <= 0) { dsIdx = (dsIdx + 1) % DATASETS.length; initNet(); }
        } else if (!reduced) {
          const prevBwd = animT >= 1;
          animT += dt * 2.1;
          if (!prevBwd && animT >= 1 && phaseEl) {
            phaseEl.textContent = 'BWD'; phaseEl.classList.add('bwd');
          }
          if (animT >= 2) {
            animT -= 2;
            if (phaseEl) { phaseEl.textContent = 'FWD'; phaseEl.classList.remove('bwd'); }
            for (let k = 0; k < 4; k++) trainStep();
            if ((lastLoss < 0.045 && lastAcc >= 0.96) || epoch >= 180) {
              hold = 3.4;
              if (phaseEl) { phaseEl.textContent = 'CONV ✓'; phaseEl.classList.remove('bwd'); }
            }
          }
        }
        drawMlp();
      }
      requestAnimationFrame(frame);
    };
    if (reduced) {
      for (let i = 0; i < 90; i++) trainStep();
      hold = 1;
    } else {
      requestAnimationFrame(frame);
    }

    return {
      sync: () => {
        if (dsBtn) dsBtn.textContent = `${DATASETS[dsIdx]} ↻`;
        if (phaseEl) {
          phaseEl.textContent = hold > 0 ? 'CONV ✓' : (animT >= 1 ? 'BWD' : 'FWD');
          phaseEl.classList.toggle('bwd', hold <= 0 && animT >= 1);
        }
        requestAnimationFrame(drawMlp);
      },
      nextDataset: () => {
        dsIdx = (dsIdx + 1) % DATASETS.length;
        initNet();
        drawMlp();
      }
    };
  })();

  syncHudHeader = () => {
    if (activeHud === 'quad') quadApi.sync();
    else mlpApi.sync();
  };
  onHudDatasetClick = () => {
    if (activeHud === 'quad') quadApi.nextScenario();
    else mlpApi.nextDataset();
  };
  syncHudHeader();

  /* ---------------- GitHub live data + IST clocks ---------------- */
  const setCount = (k, v) => {
    const el = $(`[data-count="${k}"]`); if (!el) return;
    if (reduced) return el.textContent = v;
    const t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / 1350);
      el.textContent = Math.round(v * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const ago = d => {
    const s = (Date.now() - new Date(d)) / 1000;
    for (const [u, n] of [['y', 31536000], ['mo', 2592000], ['d', 86400], ['h', 3600], ['m', 60]]) {
      if (s >= n) return `${Math.floor(s / n)}${u} ago`;
    }
    return 'just now';
  };
  let statsShown = false;
  const showStats = (repos, stars, langs) => {
    if (statsShown) return;
    statsShown = true;
    setCount('repos', repos); setCount('stars', stars); setCount('langs', langs);
  };

  fetch(`https://api.github.com/users/${P.handle}/repos?sort=pushed&per_page=100`)
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(list => {
      const own = list.filter(r => !r.fork);
      const stars = list.reduce((a, r) => a + r.stargazers_count, 0);
      const langs = new Set(own.map(r => r.language).filter(Boolean)).size;
      showStats(list.length, stars, langs);

      list.forEach(r => { starMap[r.full_name.toLowerCase()] = r.stargazers_count || 0; });
      const byName = Object.fromEntries(list.map(r => [r.full_name.toLowerCase(), r]));
      $$('#work-list [data-repo]').forEach(el => {
        const r = byName[el.dataset.repo.toLowerCase()];
        if (!r || !r.stargazers_count) return;
        const b = $('.badge.stars', el);
        if (b) { b.hidden = false; b.textContent = `★ ${r.stargazers_count}`; }
      });
      renderLab();

      const recentOwn = own.filter(r => !r.private && r.name !== P.handle && r.name !== `${P.handle}.github.io`).slice(0, 3);
      if (recentOwn.length && $('#recent-repos')) {
        $('#recent-repos').innerHTML = recentOwn.map(r =>
          `<a href="${r.html_url}" target="_blank" rel="noopener">${esc(r.name)}</a>`
        ).join(' · ');
      }
      if (recentOwn[0] && $('#lastpush')) {
        $('#lastpush').innerHTML = `<a href="${recentOwn[0].html_url}" target="_blank" rel="noopener">${esc(recentOwn[0].name)}</a> · ${ago(recentOwn[0].pushed_at)}`;
      }
    })
    .catch(() => showStats(37, 26, 7));

  const clock = () => {
    const t = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false });
    if ($('#clock')) $('#clock').textContent = t + ' IST';
    if ($('#hero-clock')) $('#hero-clock').textContent = t + ' IST';
    if ($('#foot-clock')) $('#foot-clock').textContent = t;
  };
  clock(); setInterval(clock, 15000);

  /* ---------------- scroll reveals + smart nav ---------------- */
  const io = new IntersectionObserver(es => es.forEach((e, i) => {
    if (e.isIntersecting) { setTimeout(() => e.target.classList.add('in'), (i % 6) * 60); io.unobserve(e.target); }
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
        ring.classList.toggle('hover', !!e.target.closest('a,button,input'));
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

  /* ---------------- agent markdown mode ---------------- */
  const toMarkdown = () => [
    `# ${P.name} (@${P.handle})`, '', `> ${P.role}`, '',
    `${P.schoolFull} (${P.degree}) · ${P.location}`, '',
    strip(P.aboutStatement || ''), '',
    ...P.bio.map(strip), '',
    '## Recognition & Impact',
    ...(S.honors || []).map(h => `- [${h.tag}] ${h.title}: ${h.detail}`),
    ...(S.metrics || []).map(m => `- ${m.num} ${m.sup}: ${m.desc}`),
    ...S.highlights.map(h => `- ${strip(h)}`), '',
    '## Links',
    ...Object.entries(P.links).map(([k, v]) => `- ${k}: ${v}`),
    `- email: ${P.email}`, '',
    '## Selected Work',
    ...S.featured.flatMap((p, i) => [
      `### ${String(i + 1).padStart(2, '0')}. ${p.title} [${p.status}, ${p.year}]${p.award ? ' — ' + p.award : ''}`,
      p.subtitle ? `*${p.subtitle}*` : '',
      p.blurb,
      p.specs?.benchmarks ? `benchmarks: ${p.specs.benchmarks.map(b => `${b.k}: ${b.v}`).join(' | ')}` : '',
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

  /* ---------------- command palette, ? shortcuts & ↑↑↓↓ wireframe ---------------- */
  const open = u => window.open(u, '_blank', 'noopener');
  const go = id => { setMode('human'); nav?.classList.remove('hidden'); setTimeout(() => $(id)?.scrollIntoView({ behavior: 'smooth' }), 30); };
  const keysModal = $('#keys-modal');
  const openKeys = () => { pal.hidden = true; closeSpec(); keysModal.hidden = false; };
  const closeKeys = () => { keysModal.hidden = true; };
  $('#keys-btn')?.addEventListener('click', openKeys);
  $('#keys-close')?.addEventListener('click', closeKeys);
  keysModal?.addEventListener('click', e => { if (e.target === keysModal) closeKeys(); });

  const toggleDev = force => {
    const on = typeof force === 'boolean' ? force : !root.classList.contains('dev-mode');
    root.classList.toggle('dev-mode', on);
    $('#dev-badge').hidden = !on;
    showToast(on ? 'Wireframe inspector · <b>ON</b>' : 'Wireframe inspector · <b>OFF</b>');
  };
  $('#dev-badge')?.addEventListener('click', () => toggleDev(false));

  const items = [
    ...[['about', 'About & Recognition'], ['work', 'Selected Work'], ['lab', 'The Lab'], ['stack', 'Interactive Stack'], ['contact', 'Contact']].map(([id, label]) => ({
      t: `go to ${label}`, k: 'section', run: () => go('#' + id)
    })),
    { t: 'sim: DHAV-Hy 50 Hz Quadruped Locomotion', k: 'hud', run: () => { go('#top'); setHudMode('quad', true); } },
    { t: 'sim: Live MLP Backprop Neural Net', k: 'hud', run: () => { go('#top'); setHudMode('mlp', true); } },
    ...THEMES.map(th => ({
      t: `theme: ${th.name}`, k: 'palette', run: () => applyTheme(th.id, true)
    })),
    ...S.featured.map((p, i) => ({
      t: `specs: ${p.title} — architecture & benchmarks`, k: 'specs', run: () => openSpec(i)
    })),
    { t: 'open resume', k: 'link', run: () => open(P.links.resume) },
    { t: 'open github', k: 'link', run: () => open(P.links.github) },
    { t: 'open linkedin', k: 'link', run: () => open(P.links.linkedin) },
    { t: 'open codeforces', k: 'link', run: () => open(P.links.codeforces) },
    { t: 'copy email to clipboard', k: 'action', run: () => copyEmail(false) },
    { t: 'toggle agent markdown mode (A)', k: 'action', run: () => $('#agent').click() },
    { t: 'keyboard shortcuts (?)', k: 'action', run: openKeys },
    { t: 'toggle wireframe inspector (↑↑↓↓)', k: 'secret', run: () => toggleDev() },
    ...[...S.featured, ...S.lab].map(p => ({ t: `repo: ${p.title}`, k: 'github', run: () => open(gh(p.repo)) }))
  ];

  const pal = $('#palette'), inp = $('#pal-input'), ul = $('#pal-list');
  let shown = [], sel = 0;
  const drawPal = () => {
    const q = inp.value.toLowerCase().trim();
    shown = items.filter(i => !q || (i.t + ' ' + i.k).toLowerCase().includes(q)).slice(0, 45);
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    ul.innerHTML = shown.map((i, n) => `<li class="${n === sel ? 'sel' : ''}" data-n="${n}"><span>${esc(i.t)}</span><small>${esc(i.k)}</small></li>`).join('') || '<li>no matches</li>';
    $('li.sel', ul)?.scrollIntoView({ block: 'nearest' });
  };
  const openPal = () => { closeKeys(); closeSpec(); pal.hidden = false; inp.value = ''; sel = 0; drawPal(); inp.focus(); };
  const closePal = () => pal.hidden = true;
  $('#kbtn')?.addEventListener('click', openPal);
  pal?.addEventListener('click', e => {
    if (e.target === pal) closePal();
    const li = e.target.closest('li[data-n]');
    if (li) { closePal(); shown[+li.dataset.n].run(); }
  });
  inp?.addEventListener('input', () => { sel = 0; drawPal(); });

  const jumpMap = { '0': '#top', '1': '#about', '2': '#work', '3': '#lab', '4': '#stack', '5': '#contact' };
  const seq = [];
  addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? openPal() : closePal(); return; }
    if (!pal.hidden) {
      if (e.key === 'Escape') closePal();
      else if (e.key === 'ArrowDown') { sel = (sel + 1) % Math.max(1, shown.length); drawPal(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { sel = (sel - 1 + shown.length) % Math.max(1, shown.length); drawPal(); e.preventDefault(); }
      else if (e.key === 'Enter' && shown[sel]) { closePal(); shown[sel].run(); }
      return;
    }
    if (specModal && !specModal.hidden) {
      if (e.key === 'Escape') closeSpec();
      else if (e.key === 'ArrowLeft') renderSpec(curSpecIdx - 1);
      else if (e.key === 'ArrowRight') renderSpec(curSpecIdx + 1);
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
    else if (e.key.toLowerCase() === 't') { e.preventDefault(); cycleTheme(); }
    else if (e.key.toLowerCase() === 'h') { e.preventDefault(); setHudMode(activeHud === 'quad' ? 'mlp' : 'quad', true); }
    else if (e.key.toLowerCase() === 'a') { e.preventDefault(); $('#agent').click(); }
  });

  console.log('%c PT // couder-04 · press ? for shortcuts, ⌘K to search, T for palettes, H to switch sims ', 'background:#2dd4bf;color:#041311;padding:4px 10px;border-radius:4px;font-family:monospace;font-weight:bold');
})();
