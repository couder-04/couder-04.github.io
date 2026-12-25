/* ============================================================
   script.js: renders concise UI from data.js + powers 3 cel-shaded
   technical simulations, specs modal, VisionBench & 5 cel palettes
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

  /* ---------------- toast ---------------- */
  let toastTimer = null;
  const showToast = html => {
    const el = $('#toast');
    if (!el) return;
    el.innerHTML = html;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  };

  /* ---------------- 5-palette cel-ink studio ---------------- */
  const THEMES = [
    { id: 'paper', name: 'Editorial Studio Paper', meta: '#f4f1ea' },
    { id: 'noir', name: 'Cel Noir', meta: '#0f1117' },
    { id: 'cobalt', name: 'Drafting Cobalt', meta: '#0b1320' },
    { id: 'forest', name: 'Sage Ink', meta: '#edf1ee' },
    { id: 'crimson', name: 'Graphic Crimson', meta: '#110b0e' }
  ];
  let themeCache = null;
  const readThemeTokens = () => {
    const cs = getComputedStyle(root);
    const get = k => cs.getPropertyValue(k).trim();
    const id = root.dataset.theme || 'paper';
    const isLight = ['paper', 'forest'].includes(id);
    themeCache = {
      acc: get('--accent') || '#e04826',
      accRgb: get('--accent-rgb') || '224, 72, 38',
      acc2: get('--accent2') || '#1d4ed8',
      acc2Rgb: get('--accent2-rgb') || '29, 78, 216',
      ok: get('--ok') || '#0f766e',
      ink: isLight ? (get('--ink') || '#12141a') : '#090b10',
      rim: get('--ink') || '#12141a',
      txt: get('--text') || '#12141a',
      txt2: get('--text2') || '#3f4654',
      txt3: get('--text3') || '#6b7280',
      bg2: get('--bg2') || '#ffffff',
      tint: get('--surface-tint') || '#ece7dc',
      isLight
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
    localStorage.setItem('pt_cel_theme_v1', info.id);
    syncThemeUI(info.id);
    if (announce) showToast(`Theme · <b>${esc(info.name)}</b>`);
  };

  const cycleTheme = () => {
    const idx = THEMES.findIndex(t => t.id === root.dataset.theme);
    const next = THEMES[(idx + 1) % THEMES.length];
    applyTheme(next.id, true);
  };

  syncThemeUI(root.dataset.theme || 'paper');
  $('#theme')?.addEventListener('click', cycleTheme);
  $$('[data-set-theme]').forEach(btn => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.setTheme, true));
  });

  /* ---------------- render hero & identity ---------------- */
  if (P.initials) $('#logo-init').textContent = P.initials;
  if (P.yearTag) $('#logo-yr').textContent = P.yearTag;
  if ($('[data-name="first"]')) $('[data-name="first"]').textContent = P.first;
  if ($('[data-name="last"]')) $('[data-name="last"]').textContent = P.last;

  $$('[data-bind]').forEach(el => {
    const k = el.dataset.bind;
    if (P[k] != null) el.textContent = P[k];
  });
  $$('[data-link]').forEach(a => { if (P.links[a.dataset.link]) a.href = P.links[a.dataset.link]; });
  $('#year').textContent = new Date().getFullYear();

  if ($('#hero-honors') && Array.isArray(P.heroHonors)) {
    $('#hero-honors').innerHTML = P.heroHonors.map(h =>
      `<a class="honor-pill" href="${esc(h.href)}"><b>${esc(h.tag)}</b><span>${esc(h.label)}</span></a>`
    ).join('');
  }

  const cycleEl = $('#build-cycle');
  if (cycleEl && Array.isArray(P.builds) && P.builds.length > 1 && !reduced) {
    let bi = 0;
    setInterval(() => {
      cycleEl.classList.add('swap');
      setTimeout(() => {
        bi = (bi + 1) % P.builds.length;
        cycleEl.textContent = P.builds[bi];
        cycleEl.classList.remove('swap');
      }, 220);
    }, 2800);
  }

  const heroLinks = [
    ['Resume ↗', P.links.resume, 'primary'],
    ['GitHub', P.links.github],
    ['LinkedIn', P.links.linkedin],
    ['Codeforces', P.links.codeforces]
  ].filter(([, url]) => Boolean(url));

  $('#hero-links').innerHTML = heroLinks.map(([t, h, c]) =>
    `<a class="btn ${c || ''}" href="${h}" target="_blank" rel="noopener">${t}</a>`).join('');

  const allLinks = [
    ['GitHub', P.links.github],
    ['LinkedIn', P.links.linkedin],
    ['Resume', P.links.resume],
    ['Open VSX (RepoRelic)', P.links.openvsx],
    ['Codeforces', P.links.codeforces]
  ].filter(([, url]) => Boolean(url));

  $('#contact-links').innerHTML = allLinks.map(([t, h]) =>
    `<a href="${h}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join('');

  const copyEmail = (prevent = false, ev = null) => {
    if (prevent && ev) ev.preventDefault();
    navigator.clipboard?.writeText(P.email);
    showToast(`Copied <b>${esc(P.email)}</b>`);
  };
  const em = $('#email-link');
  if (em) {
    em.textContent = P.email;
    em.href = `mailto:${P.email}`;
    em.addEventListener('click', () => copyEmail(false));
  }
  $('#copy-orb')?.addEventListener('click', ev => copyEmail(true, ev));

  /* ---------------- marquee ---------------- */
  const mWords = S.marquee || ['SIM-TO-REAL RL', 'C++17 ML RUNTIMES'];
  const marqueeEl = $('#marquee');
  if (marqueeEl) {
    const unitHtml = mWords.map((w, i) =>
      `<span class="${i % 2 ? 'm-out' : 'm-fill'}">${esc(w)}</span><i class="m-dot"></i>`
    ).join('');
    let currentRepeats = 0;
    const buildMarquee = () => {
      const needed = Math.max(3, Math.ceil(((window.innerWidth || 1920) * 1.6) / 1400));
      if (needed === currentRepeats) return;
      currentRepeats = needed;
      const groupInner = unitHtml.repeat(needed);
      marqueeEl.style.setProperty('--marquee-dur', `${needed * 32}s`);
      marqueeEl.innerHTML =
        `<div class="marquee-group">${groupInner}</div>` +
        `<div class="marquee-group" aria-hidden="true">${groupInner}</div>`;
    };
    buildMarquee();
    addEventListener('resize', buildMarquee, { passive: true });
  }

  /* ---------------- 01 / Selected Work (clean 2-column grid) ---------------- */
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
      $$('.work-card').forEach(item => {
        item.classList.toggle('hide', b.dataset.wf !== 'all' && item.dataset.cat !== b.dataset.wf);
      });
    });
  }

  $('#work-list').innerHTML = S.featured.map((p, i) => {
    const idxStr = String(i + 1).padStart(2, '0');
    const primaryLinks = (p.links || [{ label: 'GitHub ↗', url: gh(p.repo) }]).slice(0, 2);
    return `
      <article id="work-${idxStr}" class="work-card" data-cat="${esc(p.cat)}" data-repo="${esc(p.repo)}" data-idx="${i}">
        <div class="work-card-head mono">
          <span class="work-card-eyebrow">${idxStr} // ${esc(p.eyebrow)}</span>
          ${p.award ? `<span class="work-card-award">${esc(p.award)}</span>` : ''}
        </div>
        <div class="work-card-media" data-spec="${i}" role="button" tabindex="0" aria-label="Open ${esc(p.title)} architecture specs">
          <img src="${esc(p.media)}" alt="${esc(p.title)}" loading="lazy" />
          ${p.kpi ? `<span class="work-card-kpi mono">${esc(p.kpi)}</span>` : ''}
        </div>
        <div class="work-card-body">
          <div class="work-card-title-row">
            <h3><a href="${gh(p.repo)}" target="_blank" rel="noopener">${esc(p.title)}</a></h3>
            <span class="work-card-stars mono" hidden></span>
          </div>
          <p class="work-card-summary">${esc(p.summary)}</p>
          <div class="work-card-foot">
            <div class="tags">${(p.tags || []).slice(0, 4).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
            <div class="work-actions">
              <button class="act-btn spec-trigger" type="button" data-spec="${i}">Specs</button>
              ${primaryLinks.map(l => `<a class="act-btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}
            </div>
          </div>
        </div>
      </article>`;
  }).join('');

  $('#work-list').addEventListener('click', e => {
    const specEl = e.target.closest('[data-spec]');
    if (specEl) openSpec(+specEl.dataset.spec);
  });
  $('#work-list').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const specEl = e.target.closest('.work-card-media[data-spec]');
      if (specEl) { e.preventDefault(); openSpec(+specEl.dataset.spec); }
    }
  });

  /* ---------------- Specs Modal ---------------- */
  const specModal = $('#spec-modal');
  let curSpecIdx = 0;

  const renderSpec = idx => {
    curSpecIdx = (idx + S.featured.length) % S.featured.length;
    const p = S.featured[curSpecIdx];
    const sp = p.specs || {};
    const num = String(curSpecIdx + 1).padStart(2, '0');
    $('#spec-eyebrow').textContent = `${num} // ${p.eyebrow}${p.award ? ' · ' + p.award : ''}`;
    $('#spec-title').textContent = p.title;
    $('#spec-sub').textContent = sp.subtitle || p.summary;
    $('#spec-summary').textContent = sp.summary || p.summary;
    $('#spec-bench').innerHTML = (sp.benchmarks || []).map(b =>
      `<div class="bench-cell"><span>${esc(b.k)}</span><b>${esc(b.v)}</b></div>`
    ).join('');

    const codeWrap = $('#spec-code-wrap');
    if (codeWrap) {
      if (sp.code) {
        codeWrap.hidden = false;
        $('#spec-code').textContent = sp.code;
      } else {
        codeWrap.hidden = true;
      }
    }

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

  /* ---------------- 02 / Metrics & Experience ---------------- */
  if (Array.isArray(S.metrics) && $('#metrics-grid')) {
    $('#metrics-grid').innerHTML = S.metrics.map(m => `
      <div class="metric">
        <div class="metric-num"><span>${esc(m.num)}</span><sup>${esc(m.sup || '')}</sup></div>
        <p>${esc(m.desc)}</p>
      </div>`).join('');
  }

  if (Array.isArray(S.experience) && $('#exp-timeline')) {
    $('#exp-timeline').innerHTML = S.experience.map(item => `
      <article class="exp-card">
        <div class="exp-top">
          <span class="exp-badge">${esc(item.badge)}</span>
          <span class="exp-period">${esc(item.period)}</span>
        </div>
        <h3>${esc(item.role)}</h3>
        <div class="exp-org">${esc(item.org)}</div>
        <p>${esc(item.detail)}</p>
      </article>`).join('');
  }

  /* ---------------- 03 / VisionBench & Compact Lab ---------------- */
  if (S.visionBench && $('#bench-rows') && $('#bench-tabs')) {
    const VB = S.visionBench;
    let curMetric = VB.metrics[0].id;
    if ($('#bench-dataset-lbl')) $('#bench-dataset-lbl').textContent = VB.dataset;

    const renderVisionBench = () => {
      const mInfo = VB.metrics.find(m => m.id === curMetric) || VB.metrics[0];
      $$('.bench-tab', $('#bench-tabs')).forEach(b => {
        const on = b.dataset.bm === curMetric;
        b.classList.toggle('on', on);
        b.setAttribute('aria-selected', String(on));
      });

      const vals = VB.models.map(mod => mod[curMetric]);
      const bestVal = mInfo.higherBetter ? Math.max(...vals) : Math.min(...vals);

      $('#bench-rows').innerHTML = VB.models.map(mod => {
        const val = mod[curMetric];
        const isBest = val === bestVal;
        const pct = Math.max(4, Math.min(100, (val / mInfo.max) * 100));
        const formatted = curMetric === 'f1'
          ? val.toFixed(3)
          : `${val}${mInfo.unit ? ' ' + mInfo.unit : ''}`;
        return `
          <div class="bench-row ${isBest ? 'best' : ''}">
            <div class="bench-model">
              <b>${esc(mod.name)}${isBest ? ' ★' : ''}</b>
              <small>${esc(mod.family)}</small>
            </div>
            <div class="bench-bar-track"><div class="bench-bar-fill" style="width:${pct}%"></div></div>
            <div class="bench-val">${esc(formatted)}</div>
          </div>`;
      }).join('');
    };

    $('#bench-tabs').innerHTML = VB.metrics.map((m, idx) =>
      `<button type="button" role="tab" class="bench-tab ${idx === 0 ? 'on' : ''}" data-bm="${esc(m.id)}" aria-selected="${idx === 0}">${esc(m.label)}</button>`
    ).join('');

    $('#bench-tabs').addEventListener('click', e => {
      const b = e.target.closest('[data-bm]');
      if (!b) return;
      curMetric = b.dataset.bm;
      renderVisionBench();
    });

    renderVisionBench();
  }

  let labCat = 'all';
  let labQuery = '';
  const starMap = {};

  const renderLab = () => {
    const q = labQuery.trim().toLowerCase();
    const visible = S.lab.filter(p => {
      if (labCat !== 'all' && p.cat !== labCat) return false;
      if (!q) return true;
      return `${p.title} ${p.cat} ${p.blurb} ${p.tags.join(' ')}`.toLowerCase().includes(q);
    });

    $('#lab-grid').innerHTML = visible.map(p => {
      const st = starMap[p.repo.toLowerCase()] || 0;
      return `
        <a class="card" href="${gh(p.repo)}" target="_blank" rel="noopener">
          <div class="top"><span>${esc(p.cat)}</span><span>${st ? `★ ${st} · ` : ''}↗</span></div>
          <h4>${esc(p.title)}</h4>
          <p>${esc(p.blurb)}</p>
          <div class="tags">${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        </a>`;
    }).join('');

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
  $('#lab-search')?.addEventListener('input', e => { labQuery = e.target.value; renderLab(); });
  $('#lab-reset')?.addEventListener('click', () => {
    labCat = 'all'; labQuery = '';
    if ($('#lab-search')) $('#lab-search').value = '';
    $$('#filters button').forEach((x, i) => x.classList.toggle('on', i === 0));
    renderLab();
  });
  renderLab();

  /* ---------------- 04 / Connected Stack ---------------- */
  const defaultHint = "Hover or click any item below to see how it is used in production builds.";
  const inspectorEl = $('#stack-inspector');
  const hintEl = $('#stack-hint');
  const projChipsEl = $('#stack-projects');
  let pinnedTool = null;

  const findProjectAction = name => {
    const featIdx = S.featured.findIndex(p => p.title.toLowerCase() === name.toLowerCase());
    if (featIdx >= 0) {
      return {
        run: () => {
          $$('#work-filters button').forEach((b, i) => b.classList.toggle('on', i === 0));
          $$('.work-card').forEach(it => it.classList.remove('hide'));
          const target = $(`#work-${String(featIdx + 1).padStart(2, '0')}`);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            target.classList.add('flash');
            setTimeout(() => target.classList.remove('flash'), 1600);
          }
        }
      };
    }
    const labProj = S.lab.find(p => p.title.toLowerCase() === name.toLowerCase());
    if (labProj) return { run: () => window.open(gh(labProj.repo), '_blank', 'noopener') };
    return null;
  };

  $('#stack-list').innerHTML = Object.entries(S.stack).map(([group, list]) => `
    <div class="stack-row">
      <span class="label">${esc(group)}</span>
      <div class="items">
        ${list.map(obj => {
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
        projChipsEl.innerHTML = `<span>Builds:</span>` + names.map(n =>
          `<button type="button" class="stack-proj-chip" data-jump-proj="${esc(n)}">${esc(n)} ↗</button>`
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
      if (pinnedTool) { pinnedTool.classList.add('active'); showToolHint(pinnedTool); }
      else clearToolHint();
    });
  });

  /* ============================================================
     TRI-ENGINE CEL-SHADED TECHNICAL CONSOLE (`quad` ⇄ `mlp` ⇄ `a2a`)
     ============================================================ */
  const HUD_MODES = ['quad', 'mlp', 'a2a'];
  let activeHud = 'quad';
  const phaseEl = $('#net-phase');
  const dsBtn = $('#net-ds');
  const quadCanvas = $('#quad-canvas');
  const mlpCanvas = $('#net-canvas');
  const a2aCanvas = $('#a2a-canvas');
  let onHudDatasetClick = () => {};
  let syncHudHeader = () => {};

  const setHudMode = (mode, announce = false) => {
    activeHud = HUD_MODES.includes(mode) ? mode : 'quad';
    $$('.hud-tab').forEach(b => {
      const on = b.dataset.hud === activeHud;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', String(on));
    });
    if (quadCanvas) quadCanvas.hidden = activeHud !== 'quad';
    if (mlpCanvas) mlpCanvas.hidden = activeHud !== 'mlp';
    if (a2aCanvas) a2aCanvas.hidden = activeHud !== 'a2a';
    if ($('#hud-foot-quad')) $('#hud-foot-quad').hidden = activeHud !== 'quad';
    if ($('#hud-foot-mlp')) $('#hud-foot-mlp').hidden = activeHud !== 'mlp';
    if ($('#hud-foot-a2a')) $('#hud-foot-a2a').hidden = activeHud !== 'a2a';
    syncHudHeader();
    if (announce) {
      const names = {
        quad: 'Sim · <b>DHAV-Hy 50 Hz Blind Locomotion</b>',
        mlp: 'Sim · <b>CortexCPP MLP Backprop</b>',
        a2a: 'Sim · <b>UNIHELP 7-Service A2A Router</b>'
      };
      showToast(names[activeHud]);
    }
  };

  const cycleHudMode = () => {
    const next = HUD_MODES[(HUD_MODES.indexOf(activeHud) + 1) % HUD_MODES.length];
    setHudMode(next, true);
  };

  $$('.hud-tab').forEach(btn => {
    btn.addEventListener('click', () => setHudMode(btn.dataset.hud, false));
  });
  dsBtn?.addEventListener('click', () => onHudDatasetClick());

  /* ---------------- ENGINE 1: CEL-SHADED TECHNICAL QUADRUPED SIM ---------------- */
  const quadApi = (() => {
    if (!quadCanvas) return { sync: () => {}, nextScenario: () => {} };
    const ctx = quadCanvas.getContext('2d');
    const SCENARIOS = [
      { id: 'sprint', label: 'sprint ↻', title: '100M FLAT DASH', defaultVx: 7.6 },
      { id: 'stairs', label: 'stairs ↻', title: 'BLIND STAIR CLIMB', defaultVx: 2.8 },
      { id: 'rough', label: 'rough ↻', title: 'UNEVEN TERRAIN', defaultVx: 4.8 },
      { id: 'payload', label: 'payload ↻', title: '+10 KG CoM PAYLOAD', defaultVx: 5.1 }
    ];
    let scIdx = 0;
    let cmdVx = 7.6, actualVx = 7.2, worldX = 0, phase = 0, wheelAngle = 0;
    let pushImpulse = 0, impulseTagTimer = 0, pitch = 0, pitchVel = 0;
    let weights = { ROLL: 0, CLIMB: 0, MID: 0.08, HIGH: 0.92 };
    const pitchHist = Array(44).fill(0);
    let histTick = 0;

    const speedInput = $('#q-speed');
    const cmdOut = $('#q-cmd'), expOut = $('#q-exp'), msOut = $('#q-ms'), cbfOut = $('#q-cbf');

    const terrainH = x => {
      const sc = SCENARIOS[scIdx].id;
      if (sc === 'stairs') {
        const period = 16.0;
        const u = ((x % period) + period) % period;
        const stepH = 0.11, stepW = 0.72;
        if (u < 3.6) return Math.floor(u / stepW) * stepH;
        if (u < 6.4) return 5 * stepH;
        if (u < 10.0) return Math.max(0, (5 - Math.floor((u - 6.4) / stepW)) * stepH);
        return 0;
      }
      if (sc === 'rough') return 0.075 * Math.sin(x * 1.45) + 0.045 * Math.cos(x * 3.1) + 0.025 * Math.sin(x * 6.4);
      if (sc === 'payload') return 0.03 * Math.sin(x * 0.9);
      return 0;
    };

    const solveIK2Link = (hx, hy, fx, fy, l1, l2) => {
      const dx = fx - hx, dy = fy - hy;
      const d = Math.min(l1 + l2 - 0.5, Math.max(Math.abs(l1 - l2) + 0.5, Math.hypot(dx, dy)));
      const a = Math.atan2(dy, dx);
      const cosKnee = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d);
      const bend = Math.acos(Math.max(-1, Math.min(1, cosKnee)));
      const th = a - bend * 0.85;
      return { kx: hx + Math.cos(th) * l1, ky: hy + Math.sin(th) * l1 };
    };

    const updateTargets = dt => {
      const sc = SCENARIOS[scIdx].id;
      actualVx += (cmdVx - actualVx) * Math.min(1, dt * 3.4);
      worldX += actualVx * dt;
      wheelAngle += (actualVx / 0.18) * dt;
      if (impulseTagTimer > 0) impulseTagTimer = Math.max(0, impulseTagTimer - dt);

      let tR = 0, tC = 0, tM = 0, tH = 0;
      if (sc === 'stairs') {
        const slope = Math.abs(terrainH(worldX + 0.45) - terrainH(worldX - 0.45));
        tC = slope > 0.04 ? 0.86 : 0.42; tM = 1 - tC;
      } else if (sc === 'payload') {
        tM = actualVx > 2.1 ? 0.88 : 0.35; tR = 1 - tM;
      } else if (actualVx < 2.45) {
        tR = 1;
      } else if (actualVx < 5.4) {
        const alpha = (actualVx - 2.45) / 2.95;
        tR = Math.max(0, 0.35 * (1 - alpha * 2));
        tM = 1 - tR - Math.max(0, (alpha - 0.65) * 1.4);
        tH = Math.max(0, 1 - tR - tM);
      } else {
        const alpha = Math.min(1, (actualVx - 5.4) / 1.4);
        tH = 0.72 + 0.28 * alpha; tM = 1 - tH;
      }

      const blend = Math.min(1, dt * 6.5);
      weights.ROLL += (tR - weights.ROLL) * blend;
      weights.CLIMB += (tC - weights.CLIMB) * blend;
      weights.MID += (tM - weights.MID) * blend;
      weights.HIGH += (tH - weights.HIGH) * blend;

      const strideFreq = 1.6 + actualVx * 0.52;
      phase += dt * strideFreq * Math.PI * 2;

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

      const dom = Object.entries(weights).sort((a, b) => b[1] - a[1])[0][0];
      if (cmdOut) cmdOut.textContent = `${cmdVx.toFixed(1)} m/s`;
      if (expOut) expOut.textContent = dom;
      if (msOut) msOut.textContent = `${(6.9 + 0.35 * Math.sin(worldX * 1.7)).toFixed(1)} ms`;
      const cbfActive = (weights.HIGH > 0.45 || Math.abs(pitch) > 0.16);
      if (cbfOut) cbfOut.textContent = impulseTagTimer > 0.2 ? '250N!' : (cbfActive ? 'GUARD' : 'SAFE');
      if (activeHud === 'quad' && phaseEl) {
        phaseEl.textContent = dom;
        phaseEl.classList.toggle('bwd', impulseTagTimer > 0.2);
      }
    };

    const drawQuad = () => {
      if (activeHud !== 'quad') return;
      const rect = quadCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(rect.width * dpr), ch = Math.round(rect.height * dpr);
      if (quadCanvas.width !== cw || quadCanvas.height !== ch) { quadCanvas.width = cw; quadCanvas.height = ch; }

      const T = themeCache || readThemeTokens();
      const strokeCol = T.isLight ? '#12141a' : '#e2e8f0';
      const darkJoint = '#12141a';
      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width, h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const scale = Math.min(w / 6.2, h / 3.4);
      const baseGroundY = h * 0.78;
      const robotScreenX = w * 0.45;
      const screenToWorldX = sx => worldX + (sx - robotScreenX) / scale;
      const worldToScreenY = wy => baseGroundY - wy * scale;

      // Crisp horizontal velocity drafting streaks
      if (actualVx > 4.0 && !reduced) {
        ctx.strokeStyle = `rgba(${T.accRgb}, ${Math.min(0.32, (actualVx - 3.8) * 0.06)})`;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        for (let i = 0; i < 4; i++) {
          const ly = 96 + i * ((baseGroundY - 122) / 3);
          const lx = ((w - ((worldX * 98 + i * 145) % (w + 90))) - 45);
          ctx.beginPath();
          ctx.moveTo(lx, ly);
          ctx.lineTo(lx + 20 + actualVx * 3.8, ly);
          ctx.stroke();
        }
      }

      // Cel-shaded ground fill + bold 2.4px ink surface line
      ctx.beginPath();
      for (let sx = 0; sx <= w; sx += 4) {
        const wx = screenToWorldX(sx);
        const sy = worldToScreenY(terrainH(wx));
        if (sx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fillStyle = T.tint;
      ctx.fill();

      ctx.beginPath();
      for (let sx = 0; sx <= w; sx += 4) {
        const wx = screenToWorldX(sx);
        const sy = worldToScreenY(terrainH(wx));
        if (sx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Clean meter ticks
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      const firstTick = Math.floor(screenToWorldX(0) / 2) * 2;
      const lastTick = Math.ceil(screenToWorldX(w) / 2) * 2;
      for (let m = firstTick; m <= lastTick; m += 2) {
        const sx = robotScreenX + (m - worldX) * scale;
        const sy = worldToScreenY(terrainH(m));
        ctx.strokeStyle = T.txt3;
        ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, sy + 6); ctx.stroke();
        if (m % 10 === 0) {
          ctx.fillStyle = T.txt2;
          ctx.fillText(`${((m % 100) + 100) % 100}m`, sx, sy + 18);
        }
      }

      const groundUnder = 0.5 * (terrainH(worldX - 0.28) + terrainH(worldX + 0.28));
      const gaitLift = (weights.MID * 0.036 + weights.HIGH * 0.07) * Math.abs(Math.sin(phase));
      const crouch = SCENARIOS[scIdx].id === 'payload' ? -0.025 : 0;
      const bodyWorldY = groundUnder + 0.43 + gaitLift + crouch;
      const bx = robotScreenX, by = worldToScreenY(bodyWorldY);

      const bodyHalfL = 0.32 * scale, bodyH = 0.145 * scale;
      const l1 = 0.23 * scale, l2 = 0.23 * scale, wheelR = 0.09 * scale;

      const cosP = Math.cos(pitch), sinP = Math.sin(pitch);
      const hipPos = sign => ({
        x: bx + sign * bodyHalfL * 0.76 * cosP,
        y: by + sign * bodyHalfL * 0.76 * sinP
      });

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

        ctx.save();
        ctx.globalAlpha = leg.near ? 1 : 0.48;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Cel-inked actuator linkage
        ctx.strokeStyle = darkJoint;
        ctx.lineWidth = leg.near ? 7.2 : 5.6;
        ctx.beginPath(); ctx.moveTo(hip.x, hip.y); ctx.lineTo(knee.x, knee.y); ctx.lineTo(fx, fy); ctx.stroke();

        ctx.strokeStyle = leg.near ? '#f8fafc' : '#94a3b8';
        ctx.lineWidth = leg.near ? 3.4 : 2.4;
        ctx.beginPath(); ctx.moveTo(hip.x, hip.y); ctx.lineTo(knee.x, knee.y); ctx.lineTo(fx, fy); ctx.stroke();

        // Cel-shaded motorized wheel
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = darkJoint;
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(fx, fy, wheelR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.4;
        for (let k = 0; k < 3; k++) {
          const ang = wheelAngle + (k * Math.PI * 2) / 3;
          ctx.beginPath();
          ctx.moveTo(fx, fy);
          ctx.lineTo(fx + Math.cos(ang) * (wheelR - 2.5), fy + Math.sin(ang) * (wheelR - 2.5));
          ctx.stroke();
        }
        ctx.fillStyle = T.acc;
        ctx.beginPath(); ctx.arc(fx, fy, wheelR * 0.3, 0, Math.PI * 2); ctx.fill();

        // Actuator joints
        ctx.fillStyle = leg.near ? T.acc : '#64748b';
        ctx.strokeStyle = darkJoint;
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(knee.x, knee.y, 3.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(hip.x, hip.y, 3.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      };

      legs.filter(l => !l.near).forEach(drawLeg);

      // Industrial Cel-Shaded Chassis (Teenage Engineering aesthetic)
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(pitch);

      if (SCENARIOS[scIdx].id === 'payload') {
        ctx.fillStyle = T.acc;
        ctx.strokeStyle = darkJoint;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-bodyHalfL * 0.45, -bodyH * 1.45, bodyHalfL * 0.94, bodyH * 0.9, 4);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 8.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('10 KG', bodyHalfL * 0.02, -bodyH * 0.88);
      }

      // Main chassis body
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = darkJoint;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(-bodyHalfL, -bodyH / 2, bodyHalfL * 2, bodyH, 7);
      ctx.fill(); ctx.stroke();

      // Technical accent band + status LED
      ctx.fillStyle = T.acc;
      ctx.fillRect(-bodyHalfL + 8, -3, bodyHalfL * 1.25, 6);
      ctx.fillStyle = darkJoint;
      ctx.beginPath();
      ctx.roundRect(bodyHalfL * 0.44, -bodyH * 0.28, bodyHalfL * 0.42, bodyH * 0.56, 3);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(bodyHalfL * 0.68, 0, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      legs.filter(l => l.near).forEach(drawLeg);

      // Crisp Telemetry Vector Badge on 250 N Push
      if (impulseTagTimer > 0) {
        ctx.save();
        const tx = bx - 54, ty = by - bodyH - 36;
        ctx.fillStyle = darkJoint;
        ctx.beginPath(); ctx.roundRect(tx + 2, ty + 2, 108, 22, 5); ctx.fill();
        ctx.fillStyle = T.acc;
        ctx.strokeStyle = darkJoint;
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.roundRect(tx, ty, 108, 22, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('250N IMPULSE', tx + 54, ty + 14.5);
        ctx.restore();
      }

      // Top-left Cel Telemetry Panel
      const pad = 12;
      ctx.fillStyle = T.bg2;
      ctx.strokeStyle = T.rim;
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(pad, 10, 178, 82, 9); ctx.fill(); ctx.stroke();

      ctx.textAlign = 'left';
      ctx.font = '700 9.8px "JetBrains Mono", monospace';
      ctx.fillStyle = T.txt;
      ctx.fillText(SCENARIOS[scIdx].title, pad + 10, 25);
      ctx.font = '500 8.5px "JetBrains Mono", monospace';
      ctx.fillStyle = T.txt3;
      ctx.fillText('click robot: 250N push', pad + 10, 36);

      const expList = [['ROLL', weights.ROLL], ['CLIMB', weights.CLIMB], ['MID', weights.MID], ['HIGH', weights.HIGH]];
      expList.forEach(([name, val], idx) => {
        const y = 43 + idx * 11;
        ctx.fillStyle = val > 0.45 ? T.txt : T.txt3;
        ctx.font = '700 8.5px "JetBrains Mono", monospace';
        ctx.fillText(name, pad + 10, y + 6);
        const barX = pad + 46, barW = 118;
        ctx.fillStyle = T.tint;
        ctx.fillRect(barX, y, barW, 5.8);
        ctx.fillStyle = val > 0.45 ? T.acc : T.acc2;
        ctx.fillRect(barX, y, Math.max(2, barW * Math.min(1, val)), 5.8);
      });

      // Top-right Speed & Pitch Scope Panel
      const rx = w - pad;
      ctx.fillStyle = T.bg2;
      ctx.strokeStyle = T.rim;
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(rx - 108, 10, 108, 68, 9); ctx.fill(); ctx.stroke();

      ctx.textAlign = 'right';
      ctx.font = '800 17px "Bricolage Grotesque", sans-serif';
      ctx.fillStyle = T.txt;
      ctx.fillText(`${actualVx.toFixed(1)} m/s`, rx - 10, 29);
      ctx.font = '500 8.8px "JetBrains Mono", monospace';
      ctx.fillStyle = T.txt3;
      ctx.fillText(`pitch ${(pitch * 57.3).toFixed(1)}°`, rx - 10, 41);

      const sw = 88, sh = 18, sx0 = rx - 98, sy0 = 49;
      ctx.strokeStyle = T.tint;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(sx0, sy0, sw, sh);
      ctx.beginPath();
      pitchHist.forEach((pVal, i) => {
        const px = sx0 + (i / (pitchHist.length - 1)) * sw;
        const py = sy0 + sh / 2 - Math.max(-1, Math.min(1, pVal * 3.2)) * (sh * 0.42);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = T.acc;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.restore();
    };

    const setScenario = idx => {
      scIdx = (idx + SCENARIOS.length) % SCENARIOS.length;
      cmdVx = SCENARIOS[scIdx].defaultVx;
      if (speedInput) speedInput.value = String(cmdVx);
      if (activeHud === 'quad' && dsBtn) dsBtn.textContent = SCENARIOS[scIdx].label;
    };

    speedInput?.addEventListener('input', e => { cmdVx = parseFloat(e.target.value) || 4.0; });
    quadCanvas.addEventListener('click', () => {
      pushImpulse = (Math.random() > 0.5 ? 1 : -1) * 7.8;
      impulseTagTimer = 1.0;
      showToast('Applied <b>250 N impulse</b> · blind IMU recovery');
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
          phaseEl.textContent = dom;
          phaseEl.classList.remove('bwd');
        }
        drawQuad();
      },
      nextScenario: () => setScenario(scIdx + 1)
    };
  })();

  /* ---------------- ENGINE 2: CEL-INK MLP BACKPROP TRAINER ---------------- */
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
      const ink = '#12141a';
      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width, h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const pad = 20, splitX = Math.round(w * 0.61);
      const netW = splitX - pad * 1.4, netH = h - pad * 2 - 14;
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

      for (let l = 0; l < W.length; l++) {
        for (let j = 0; j < W[l].length; j++) {
          for (let i = 0; i < W[l][j].length; i++) {
            const wt = W[l][j][i], mag = Math.min(1, Math.abs(wt) / 2.2);
            const a = pos[l][i], b = pos[l + 1][j];
            const rgb = wt >= 0 ? T.acc2Rgb : T.accRgb;
            ctx.strokeStyle = `rgba(${rgb}, ${0.18 + mag * 0.58})`;
            ctx.lineWidth = 1.0 + mag * 2.1;
            ctx.beginPath();
            const mx = (a.x + b.x) * 0.5;
            ctx.moveTo(a.x, a.y);
            ctx.bezierCurveTo(mx, a.y, mx, b.y, b.x, b.y);
            ctx.stroke();

            if (!reduced && hold === 0 && l === curL && mag > 0.18) {
              const t = isBwd ? 1 - gapT : gapT;
              const inv = 1 - t;
              const px = inv * inv * inv * a.x + 3 * inv * inv * t * mx + 3 * inv * t * t * mx + t * t * t * b.x;
              const py = inv * inv * inv * a.y + 3 * inv * inv * t * a.y + 3 * inv * t * t * b.y + t * t * t * b.y;
              ctx.fillStyle = isBwd ? T.acc : T.acc2;
              ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI * 2); ctx.fill();
            }
          }
        }
      }

      const labels = ['x₁,x₂', 'h₁(6)', 'h₂(6)', 'ŷ'];
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      pos.forEach((ln, l) => {
        ctx.fillStyle = T.txt2;
        ctx.fillText(labels[l], layerX[l], h - 10);
        ln.forEach((n, j) => {
          const val = isBwd ? Math.min(1, (grads[l]?.[j] || 0) * 3.5) : Math.min(1, acts[l]?.[j] || 0.2);
          const r = l === 0 || l === ARCH.length - 1 ? 8.5 : 7.2;
          ctx.fillStyle = val > 0.45 ? (isBwd ? T.acc : T.acc2) : T.bg2;
          ctx.strokeStyle = T.isLight ? ink : '#cbd5e1';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
      });

      const boxPad = 16;
      const availW = w - splitX - boxPad * 2, availH = h - boxPad * 2 - 26;
      const side = Math.max(80, Math.min(availW, availH));
      const bx = splitX + (w - splitX - side) / 2, by = (h - 14 - side) / 2;
      plotBox = { bx, by, side };
      const G = 24, cell = side / G;

      ctx.fillStyle = ink;
      ctx.beginPath(); ctx.roundRect(bx + 3, by + 3, side, side, 9); ctx.fill();

      ctx.save();
      ctx.beginPath(); ctx.roundRect(bx, by, side, side, 9); ctx.clip();
      ctx.fillStyle = T.bg2;
      ctx.fillRect(bx, by, side, side);

      for (let gy = 0; gy < G; gy++) {
        const x2 = 1.15 - ((gy + 0.5) / G) * 2.3;
        for (let gx = 0; gx < G; gx++) {
          const x1 = -1.15 + ((gx + 0.5) / G) * 2.3;
          const p = forward(x1, x2)[W.length][0];
          const conf = Math.abs(p - 0.5) * 2;
          const rgb = p >= 0.5 ? T.acc2Rgb : T.accRgb;
          ctx.fillStyle = `rgba(${rgb}, ${0.12 + conf * 0.34})`;
          ctx.fillRect(bx + gx * cell, by + gy * cell, cell + 0.7, cell + 0.7);
        }
      }

      for (const [x1, x2, y] of data) {
        const px = bx + ((x1 + 1.15) / 2.3) * side;
        const py = by + ((1.15 - x2) / 2.3) * side;
        ctx.fillStyle = y ? T.acc2 : T.acc;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(px, py, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();

      ctx.strokeStyle = T.rim; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(bx, by, side, side, 9); ctx.stroke();
      ctx.fillStyle = T.txt3; ctx.textAlign = 'center';
      ctx.fillText(hold > 0 ? 'converged ✓' : 'decision boundary', bx + side / 2, h - 10);
      ctx.restore();
    };

    const addPointFromEvent = (e, cls) => {
      const r = mlpCanvas.getBoundingClientRect();
      const cx = e.clientX - r.left, cy = e.clientY - r.top;
      const { bx, by, side } = plotBox;
      if (cx < bx || cx > bx + side || cy < by || cy > by + side) return false;
      const x1 = ((cx - bx) / side) * 2.3 - 1.15;
      const x2 = 1.15 - ((cy - by) / side) * 2.3;
      data.push([x1, x2, cls]);
      hold = 0;
      if (epoch > 140) epoch = 60;
      evalMetrics();
      drawMlp();
      showToast(`Added class <b>${cls}</b> sample`);
      return true;
    };

    mlpCanvas.addEventListener('click', e => { addPointFromEvent(e, e.shiftKey ? 0 : 1); });
    mlpCanvas.addEventListener('contextmenu', e => { if (addPointFromEvent(e, 0)) e.preventDefault(); });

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
          if (!prevBwd && animT >= 1 && phaseEl) { phaseEl.textContent = 'BWD'; phaseEl.classList.add('bwd'); }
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
    if (reduced) { for (let i = 0; i < 90; i++) trainStep(); hold = 1; }
    else requestAnimationFrame(frame);

    return {
      sync: () => {
        if (dsBtn) dsBtn.textContent = `${DATASETS[dsIdx]} ↻`;
        if (phaseEl) {
          phaseEl.textContent = hold > 0 ? 'CONV ✓' : (animT >= 1 ? 'BWD' : 'FWD');
          phaseEl.classList.toggle('bwd', hold <= 0 && animT >= 1);
        }
        requestAnimationFrame(drawMlp);
      },
      nextDataset: () => { dsIdx = (dsIdx + 1) % DATASETS.length; initNet(); drawMlp(); }
    };
  })();

  /* ---------------- ENGINE 3: CEL-INK UNIHELP A2A ROUTER SIM ---------------- */
  const a2aApi = (() => {
    if (!a2aCanvas) return { sync: () => {}, triggerBurst: () => {} };
    const ctx = a2aCanvas.getContext('2d');
    const CALLERS = ['Student', 'Faculty', 'Admin', 'CLI Agent'];
    const SERVICES = ['Bus', 'Mess', 'Attend', 'Timetbl', 'Complnt', 'Notices', 'RoomBk'];
    const packets = [];
    let spawnTimer = 0, totalReq = 120, cacheHits = 89;
    const svcFlash = Array(SERVICES.length).fill(0);

    const spawnPacket = () => {
      packets.push({
        caller: Math.floor(Math.random() * CALLERS.length),
        svc: Math.floor(Math.random() * SERVICES.length),
        cached: Math.random() < 0.73,
        stage: 0, t: 0, speed: 1.55 + Math.random() * 0.7
      });
    };

    const triggerBurst = (toast = true) => {
      for (let k = 0; k < 12; k++) setTimeout(spawnPacket, k * 45);
      if (toast) showToast('Triggered <b>45K req/day A2A load burst</b>');
    };

    a2aCanvas.addEventListener('click', () => triggerBurst(true));

    const updateA2A = dt => {
      spawnTimer += dt;
      if (spawnTimer > 0.24) { spawnTimer = 0; if (packets.length < 28) spawnPacket(); }

      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i];
        p.t += dt * p.speed;
        if (p.t >= 1) {
          if (p.stage === 0) {
            totalReq++;
            if (p.cached) { cacheHits++; svcFlash[p.svc] = Math.max(svcFlash[p.svc], 0.45); packets.splice(i, 1); }
            else { p.stage = 1; p.t = 0; }
          } else {
            svcFlash[p.svc] = 1.0;
            packets.splice(i, 1);
          }
        }
      }
      for (let s = 0; s < svcFlash.length; s++) svcFlash[s] = Math.max(0, svcFlash[s] - dt * 1.9);

      const hitPct = Math.round((cacheHits / Math.max(1, totalReq)) * 100);
      if ($('#a2a-hit')) $('#a2a-hit').textContent = `${hitPct}%`;
      if ($('#a2a-lat')) $('#a2a-lat').textContent = `${Math.round(115 - hitPct * 0.98)} ms`;
      if ($('#a2a-cost')) $('#a2a-cost').textContent = `$${(14.5 * (1 - hitPct * 0.0098)).toFixed(1)}/d`;
      if (activeHud === 'a2a' && phaseEl) {
        phaseEl.textContent = `CACHE ${hitPct}%`;
        phaseEl.classList.remove('bwd');
      }
    };

    const drawPill = (x, y, pw, ph, rx, fill, stroke, text, fg) => {
      ctx.fillStyle = '#12141a';
      ctx.beginPath(); ctx.roundRect(x + 2, y + 2, pw, ph, rx); ctx.fill();
      ctx.fillStyle = fill;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(x, y, pw, ph, rx); ctx.fill(); ctx.stroke();
      ctx.fillStyle = fg;
      ctx.font = '600 9.4px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(text, x + pw / 2, y + ph / 2 + 3.2);
    };

    const drawA2A = () => {
      if (activeHud !== 'a2a') return;
      const rect = a2aCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(rect.width * dpr), ch = Math.round(rect.height * dpr);
      if (a2aCanvas.width !== cw || a2aCanvas.height !== ch) { a2aCanvas.width = cw; a2aCanvas.height = ch; }

      const T = themeCache || readThemeTokens();
      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width, h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const lx = 58, cx = w * 0.47, rx = w - 64;
      const topPad = 36, botPad = h - 20;
      const callerPos = CALLERS.map((name, i) => ({
        name, x: lx, y: topPad + 14 + (i / (CALLERS.length - 1)) * (botPad - topPad - 28)
      }));
      const hub = { x: cx, y: (topPad + botPad) / 2 };
      const svcPos = SERVICES.map((name, i) => ({
        name, x: rx, y: topPad + 4 + (i / (SERVICES.length - 1)) * (botPad - topPad - 8)
      }));

      ctx.textAlign = 'left';
      ctx.font = '700 9.8px "JetBrains Mono", monospace';
      ctx.fillStyle = T.txt2;
      ctx.fillText('UNIHELP // A2A RBAC ROUTER + PROMPT CACHE', 14, 19);

      callerPos.forEach(c => {
        ctx.strokeStyle = T.isLight ? 'rgba(18,20,26,0.28)' : 'rgba(148,163,184,0.32)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(c.x + 36, c.y);
        ctx.bezierCurveTo((c.x + hub.x) / 2, c.y, (c.x + hub.x) / 2, hub.y, hub.x - 45, hub.y);
        ctx.stroke();
      });
      svcPos.forEach((s, idx) => {
        const fl = svcFlash[idx];
        ctx.strokeStyle = fl > 0.1 ? T.acc : (T.isLight ? 'rgba(18,20,26,0.24)' : 'rgba(148,163,184,0.28)');
        ctx.lineWidth = fl > 0.1 ? 2.2 : 1.4;
        ctx.beginPath();
        ctx.moveTo(hub.x + 45, hub.y);
        ctx.bezierCurveTo((hub.x + s.x) / 2, hub.y, (hub.x + s.x) / 2, s.y, s.x - 36, s.y);
        ctx.stroke();
      });

      packets.forEach(p => {
        const t = p.t;
        let x0, y0, x1, y1;
        if (p.stage === 0) { x0 = callerPos[p.caller].x + 36; y0 = callerPos[p.caller].y; x1 = hub.x - 45; y1 = hub.y; }
        else { x0 = hub.x + 45; y0 = hub.y; x1 = svcPos[p.svc].x - 36; y1 = svcPos[p.svc].y; }
        const mx = (x0 + x1) * 0.5, inv = 1 - t;
        const px = inv * inv * inv * x0 + 3 * inv * inv * t * mx + 3 * inv * t * t * mx + t * t * t * x1;
        const py = inv * inv * inv * y0 + 3 * inv * inv * t * y0 + 3 * inv * t * t * y1 + t * t * t * y1;
        ctx.fillStyle = p.cached ? T.ok : T.acc;
        ctx.beginPath(); ctx.arc(px, py, 3.8, 0, Math.PI * 2); ctx.fill();
      });

      callerPos.forEach(c => drawPill(c.x - 44, c.y - 11, 82, 22, 6, T.bg2, T.rim, c.name, T.txt));

      ctx.fillStyle = '#12141a';
      ctx.beginPath(); ctx.roundRect(hub.x - 43, hub.y - 32, 90, 68, 11); ctx.fill();
      ctx.fillStyle = T.bg2;
      ctx.strokeStyle = T.rim;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(hub.x - 46, hub.y - 35, 90, 68, 11); ctx.fill(); ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = T.txt;
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillText('A2A HUB', hub.x - 1, hub.y - 10);
      ctx.fillStyle = T.ok;
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.fillText('● CACHE', hub.x - 1, hub.y + 5);
      ctx.fillStyle = T.txt3;
      ctx.fillText('RBAC · SQL', hub.x - 1, hub.y + 19);

      svcPos.forEach((s, idx) => {
        const fl = svcFlash[idx];
        drawPill(s.x - 34, s.y - 9.5, 84, 19, 5, fl > 0.15 ? T.acc : T.bg2, T.rim, s.name, fl > 0.15 ? '#ffffff' : T.txt);
      });

      ctx.restore();
    };

    let lastTs = performance.now();
    const loop = ts => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      if (activeHud === 'a2a') { if (!reduced) updateA2A(dt); drawA2A(); }
      requestAnimationFrame(loop);
    };
    for (let i = 0; i < 6; i++) spawnPacket();
    requestAnimationFrame(loop);

    return {
      sync: () => {
        if (dsBtn) dsBtn.textContent = 'burst ↻';
        const hitPct = Math.round((cacheHits / Math.max(1, totalReq)) * 100);
        if (phaseEl) { phaseEl.textContent = `CACHE ${hitPct}%`; phaseEl.classList.remove('bwd'); }
        drawA2A();
      },
      triggerBurst: () => triggerBurst(true)
    };
  })();

  syncHudHeader = () => {
    if (activeHud === 'quad') quadApi.sync();
    else if (activeHud === 'mlp') mlpApi.sync();
    else a2aApi.sync();
  };
  onHudDatasetClick = () => {
    if (activeHud === 'quad') quadApi.nextScenario();
    else if (activeHud === 'mlp') mlpApi.nextDataset();
    else a2aApi.triggerBurst();
  };
  syncHudHeader();

  /* ---------------- GitHub live stats & IST clock ---------------- */
  const ago = d => {
    const s = (Date.now() - new Date(d)) / 1000;
    for (const [u, n] of [['y', 31536000], ['mo', 2592000], ['d', 86400], ['h', 3600], ['m', 60]]) {
      if (s >= n) return `${Math.floor(s / n)}${u} ago`;
    }
    return 'just now';
  };

  fetch(`https://api.github.com/users/${P.handle}/repos?sort=pushed&per_page=100`)
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(list => {
      const reposEl = $('[data-count="repos"]');
      if (reposEl) reposEl.textContent = list.length;

      list.forEach(r => { starMap[r.full_name.toLowerCase()] = r.stargazers_count || 0; });
      const byName = Object.fromEntries(list.map(r => [r.full_name.toLowerCase(), r]));
      $$('#work-list [data-repo]').forEach(el => {
        const r = byName[el.dataset.repo.toLowerCase()];
        if (!r || !r.stargazers_count) return;
        const b = $('.work-card-stars', el);
        if (b) { b.hidden = false; b.textContent = `★ ${r.stargazers_count}`; }
      });
      renderLab();

      const recentOwn = list.filter(r => !r.fork && !r.private && r.name !== P.handle && r.name !== `${P.handle}.github.io`);
      if (recentOwn[0] && $('#lastpush')) {
        $('#lastpush').innerHTML = `<a href="${recentOwn[0].html_url}" target="_blank" rel="noopener">${esc(recentOwn[0].name)}</a> (${ago(recentOwn[0].pushed_at)})`;
      }
    })
    .catch(() => {});

  const clock = () => {
    const t = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false });
    if ($('#hero-clock')) $('#hero-clock').textContent = t + ' IST';
    if ($('#foot-clock')) $('#foot-clock').textContent = t;
  };
  clock(); setInterval(clock, 15000);

  /* ---------------- smart nav & progress ---------------- */
  const nav = $('#nav');
  const navLinks = $$('.links a[href^="#"]');
  const secs = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
  const bar = $('.progress');
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY, h = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    if (bar) bar.style.width = `${(y / h) * 100}%`;
    if (y > 260 && y > lastY + 8) nav?.classList.add('hidden');
    else if (y < lastY - 6 || y <= 140) nav?.classList.remove('hidden');
    lastY = y;

    let cur = null; secs.forEach(s => { if (s.offsetTop - 180 <= y) cur = s.id; });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${cur}`));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------------- agent markdown mode ---------------- */
  const toMarkdown = () => [
    `# ${P.name} · @${P.handle}`, '',
    `> ${P.kicker}`, '',
    `${P.tagline} ${P.summary}`, '',
    '## Flagship Systems',
    ...S.featured.flatMap((p, i) => [
      `### ${String(i + 1).padStart(2, '0')}. ${p.title}${p.award ? ' — ' + p.award : ''}`,
      p.summary,
      p.specs?.benchmarks ? `Benchmarks: ${p.specs.benchmarks.map(b => `${b.k}: ${b.v}`).join(' | ')}` : '',
      `Stack: ${p.tags.join(', ')} · Repo: ${gh(p.repo)}`, ''
    ].filter(Boolean)),
    '## Experience & Leadership',
    ...(S.experience || []).map(e => `- **${e.role}** — ${e.org} (${e.period}): ${e.detail}`), '',
    '## Lab & Experiments',
    ...S.lab.map(p => `- ${p.title} (${p.cat}): ${p.blurb} — ${gh(p.repo)}`), '',
    '## Links',
    ...Object.entries(P.links).map(([k, v]) => `- ${k}: ${v}`),
    `- email: ${P.email}`
  ].join('\n');

  const setMode = m => {
    root.dataset.mode = m;
    $('#agent-view').hidden = m !== 'agent';
    $('#agent').classList.toggle('on', m === 'agent');
    $('#agent').textContent = m === 'agent' ? '[ui]' : '[md]';
    if (m === 'agent') $('#agent-md').textContent = toMarkdown();
    scrollTo({ top: 0 });
  };
  $('#agent')?.addEventListener('click', () => setMode(root.dataset.mode === 'agent' ? 'human' : 'agent'));
  $('#copy-md')?.addEventListener('click', e => {
    navigator.clipboard?.writeText(toMarkdown());
    e.target.textContent = 'copied ✓';
    showToast('Copied Markdown');
    setTimeout(() => { e.target.textContent = 'copy markdown'; }, 1500);
  });
  if (location.hash === '#agent') setMode('agent');

  /* ---------------- command palette & shortcuts ---------------- */
  const open = u => window.open(u, '_blank', 'noopener');
  const go = id => { setMode('human'); nav?.classList.remove('hidden'); setTimeout(() => $(id)?.scrollIntoView({ behavior: 'smooth' }), 30); };
  const keysModal = $('#keys-modal');
  const openKeys = () => { pal.hidden = true; closeSpec(); keysModal.hidden = false; };
  const closeKeys = () => { keysModal.hidden = true; };
  $('#keys-btn')?.addEventListener('click', openKeys);
  $('#keys-close')?.addEventListener('click', closeKeys);
  keysModal?.addEventListener('click', e => { if (e.target === keysModal) closeKeys(); });

  const items = [
    ...[['work', 'Selected Work'], ['experience', 'Experience & Impact'], ['lab', 'VisionBench & Lab'], ['stack', 'Technical Stack'], ['contact', 'Contact']].map(([id, label]) => ({
      t: `Go to ${label}`, k: 'section', run: () => go('#' + id)
    })),
    { t: 'Sim: DHAV-Hy 50 Hz Quadruped', k: 'console', run: () => { go('#top'); setHudMode('quad', true); } },
    { t: 'Sim: CortexCPP MLP Backprop', k: 'console', run: () => { go('#top'); setHudMode('mlp', true); } },
    { t: 'Sim: UNIHELP A2A Router', k: 'console', run: () => { go('#top'); setHudMode('a2a', true); } },
    ...THEMES.map(th => ({ t: `Theme: ${th.name}`, k: 'palette', run: () => applyTheme(th.id, true) })),
    ...S.featured.map((p, i) => ({ t: `Specs: ${p.title}`, k: 'architecture', run: () => openSpec(i) })),
    { t: 'Open Resume', k: 'link', run: () => open(P.links.resume) },
    { t: 'Open GitHub (@couder-04)', k: 'link', run: () => open(P.links.github) },
    { t: 'Open LinkedIn', k: 'link', run: () => open(P.links.linkedin) },
    { t: 'Copy Email', k: 'action', run: () => copyEmail(false) },
    { t: 'Toggle Markdown Mode (A)', k: 'action', run: () => $('#agent').click() },
    ...[...S.featured, ...S.lab].map(p => ({ t: `Repo: ${p.title}`, k: 'github', run: () => open(gh(p.repo)) }))
  ];

  const pal = $('#palette'), inp = $('#pal-input'), ul = $('#pal-list');
  let shown = [], sel = 0;
  const drawPal = () => {
    const q = inp.value.toLowerCase().trim();
    shown = items.filter(i => !q || (i.t + ' ' + i.k).toLowerCase().includes(q)).slice(0, 45);
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    ul.innerHTML = shown.map((i, n) => `<li class="${n === sel ? 'sel' : ''}" data-n="${n}"><span>${esc(i.t)}</span><small>${esc(i.k)}</small></li>`).join('') || '<li>No matches</li>';
    $('li.sel', ul)?.scrollIntoView({ block: 'nearest' });
  };
  const openPal = () => { closeKeys(); closeSpec(); pal.hidden = false; inp.value = ''; sel = 0; drawPal(); inp.focus(); };
  const closePal = () => { pal.hidden = true; };
  $('#kbtn')?.addEventListener('click', openPal);
  pal?.addEventListener('click', e => {
    if (e.target === pal) closePal();
    const li = e.target.closest('li[data-n]');
    if (li) { closePal(); shown[+li.dataset.n].run(); }
  });
  inp?.addEventListener('input', () => { sel = 0; drawPal(); });

  const jumpMap = { '0': '#top', '1': '#work', '2': '#experience', '3': '#lab', '4': '#stack', '5': '#contact' };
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
    if (!keysModal.hidden) { if (e.key === 'Escape' || e.key === '?') closeKeys(); return; }
    if (/input|textarea/i.test(document.activeElement?.tagName || '') || e.metaKey || e.ctrlKey || e.altKey) return;

    if (e.key === '/') { e.preventDefault(); openPal(); }
    else if (e.key === '?') { e.preventDefault(); openKeys(); }
    else if (jumpMap[e.key]) { e.preventDefault(); go(jumpMap[e.key]); }
    else if (e.key.toLowerCase() === 't') { e.preventDefault(); cycleTheme(); }
    else if (e.key.toLowerCase() === 'h') { e.preventDefault(); cycleHudMode(); }
    else if (e.key.toLowerCase() === 'a') { e.preventDefault(); $('#agent').click(); }
  });
})();
