/* ============================================================
   script.js: renders everything from data.js + powers 3 live Cartoon HUD engines,
   Comic Panel Showreel, Quest Timeline, VisionBench Arena & 6-Palette Toon Studio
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

  const cornersHTML = `
    <span class="plate-corner tl" aria-hidden="true"></span>
    <span class="plate-corner tr" aria-hidden="true"></span>
    <span class="plate-corner bl" aria-hidden="true"></span>
    <span class="plate-corner br" aria-hidden="true"></span>`;

  /* ---------------- toast helper ---------------- */
  let toastTimer = null;
  const showToast = html => {
    const el = $('#toast');
    if (!el) return;
    el.innerHTML = html;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  };

  /* ---------------- 6-palette cartoon studio ---------------- */
  const THEMES = [
    { id: 'toon', name: 'Sunday Toon Paper', meta: '#fffdf5' },
    { id: 'arcade', name: 'Arcade Night Toon', meta: '#0f1324' },
    { id: 'kurz', name: 'Cosmic Kurzgesagt', meta: '#171230' },
    { id: 'manga', name: 'Action Manga Ink', meta: '#f8fafc' },
    { id: 'matcha', name: 'Mint & Tangerine Toon', meta: '#f2fbf6' },
    { id: 'blueprint', name: 'Cartoon Blueprint', meta: '#0c2545' }
  ];
  let themeCache = null;
  const readThemeTokens = () => {
    const cs = getComputedStyle(root);
    const get = k => cs.getPropertyValue(k).trim();
    const id = root.dataset.theme || 'toon';
    const isLight = ['toon', 'manga', 'matcha'].includes(id);
    themeCache = {
      acc: get('--accent') || '#2563eb',
      accRgb: get('--accent-rgb') || '37, 99, 235',
      acc2: get('--accent2') || '#ff6b4a',
      acc2Rgb: get('--accent2-rgb') || '255, 107, 74',
      sticker: get('--sticker') || '#facc15',
      stickerRgb: get('--sticker-rgb') || '250, 204, 21',
      mint: get('--mint') || '#34d399',
      gold: get('--gold') || '#ea580c',
      goldRgb: get('--gold-rgb') || '234, 88, 12',
      ink: isLight ? (get('--outline') || '#14161f') : '#0b0f1d',
      rim: get('--outline') || '#14161f',
      shadow: get('--shadow') || '#14161f',
      txt: get('--text') || '#14161f',
      txt2: get('--text2') || '#334155',
      txt3: get('--text3') || '#64748b',
      brd: get('--border') || '#14161f',
      bg2: get('--bg2') || '#ffffff',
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
    localStorage.setItem('pt_theme_toon_v1', info.id);
    syncThemeUI(info.id);
    if (announce) showToast(`🎨 Palette · <b>${esc(info.name)}</b>`);
  };

  const cycleTheme = () => {
    const idx = THEMES.findIndex(t => t.id === root.dataset.theme);
    const next = THEMES[(idx + 1) % THEMES.length];
    applyTheme(next.id, true);
  };

  syncThemeUI(root.dataset.theme || 'toon');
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
        showToast('🎉 All letters booped! Try <b>↑ ↑ ↓ ↓</b> next!');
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

  /* cycling "I build ___" sticker line */
  const cycleEl = $('#build-cycle');
  if (cycleEl && Array.isArray(P.builds) && P.builds.length > 1 && !reduced) {
    let bi = 0;
    setInterval(() => {
      cycleEl.classList.add('swap');
      setTimeout(() => {
        bi = (bi + 1) % P.builds.length;
        cycleEl.textContent = P.builds[bi];
        cycleEl.classList.remove('swap');
      }, 280);
    }, 2800);
  }

  const linkSet = [
    ['Resume ↗', P.links.resume, 'primary'],
    ['GitHub', P.links.github],
    ['LinkedIn', P.links.linkedin],
    ['Open VSX', P.links.openvsx],
    ['Codeforces', P.links.codeforces],
    ['Email', `mailto:${P.email}`]
  ].filter(([, url]) => Boolean(url));

  $('#hero-links').innerHTML = linkSet.map(([t, h, c]) =>
    `<a class="btn ${c || ''}" href="${h}" target="_blank" rel="noopener">${t}</a>`).join('');
  $('#contact-links').innerHTML = linkSet.map(([t, h]) =>
    `<a href="${h}" target="_blank" rel="noopener">${t.replace(' ↗', '')} ↗</a>`).join('');

  const copyEmail = (prevent = false, ev = null) => {
    if (prevent && ev) ev.preventDefault();
    navigator.clipboard?.writeText(P.email);
    showToast(`⚡ Zapped <b>${esc(P.email)}</b> to clipboard!`);
  };
  const em = $('#email-link');
  em.textContent = P.email;
  em.href = `mailto:${P.email}`;
  em.addEventListener('click', () => copyEmail(false));
  $('#copy-orb')?.addEventListener('click', ev => copyEmail(true, ev));

  /* ---------------- bold comic ticker marquee ---------------- */
  const mWords = S.marquee || ['SIM-TO-REAL RL', 'DEEP LEARNING', 'SYSTEMS'];
  const mSeq = [...mWords, ...mWords];
  $('#marquee').innerHTML = mSeq.map((w, i) =>
    `<span class="${i % 2 ? 'm-out' : 'm-fill'}">${esc(w)}</span><i class="m-dot"></i>`
  ).join('');

  /* ---------------- 01 / Comic Panel Showreel Bento ---------------- */
  const reelGrid = $('#showreel-grid');
  if (reelGrid && Array.isArray(S.showreel)) {
    reelGrid.innerHTML = S.showreel.map(r => `
      <article class="reel-card plate-box ${r.wide ? 'wide' : ''} reveal" data-spec="${r.specIdx}" data-cursor="ZOOM! ↗" tabindex="0" role="button" aria-label="Inspect ${esc(r.title)} architecture">
        ${cornersHTML}
        <div class="reel-head mono">
          <span class="reel-plate">${esc(r.plate)}</span>
          <span class="reel-badge">★ ${esc(r.badge)}</span>
        </div>
        <div class="reel-stage">
          <img src="${esc(r.media)}" alt="${esc(r.title)}" loading="lazy" />
          <span class="reel-kpi mono">${esc(r.kpi)}</span>
          <span class="reel-open mono">SPECS! ↗</span>
        </div>
        <div class="reel-body">
          <h3>${esc(r.title)}</h3>
          <p>${esc(r.summary)}</p>
        </div>
      </article>`).join('');

    reelGrid.addEventListener('click', e => {
      const card = e.target.closest('[data-spec]');
      if (card) openSpec(+card.dataset.spec);
    });
    reelGrid.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('[data-spec]');
        if (card) { e.preventDefault(); openSpec(+card.dataset.spec); }
      }
    });
  }

  /* ---------------- 02 / about + metrics + trophies ---------------- */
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
      <a class="honor-card plate-box" href="${esc(h.target || '#work')}" data-cursor="PEEK! ↗">
        ${cornersHTML}
        <span class="honor-tag">★ ${esc(h.tag)}</span>
        <h3>${esc(h.title)}</h3>
        <p>${esc(h.detail)}</p>
      </a>`).join('');
  }

  /* ---------------- 03 / quest log, leadership & community pulse ---------------- */
  const expTimeline = $('#exp-timeline');
  const expFilters = $('#exp-filters');
  if (expTimeline && Array.isArray(S.experience)) {
    const expCats = ['all', ...new Set(S.experience.map(e => e.cat))];
    const catNames = { all: 'all quests', industry: 'industry & robotics', research: 'ai & research', leadership: 'campus leadership' };
    if (expFilters) {
      expFilters.innerHTML = expCats.map((c, i) => {
        const n = c === 'all' ? S.experience.length : S.experience.filter(x => x.cat === c).length;
        return `<button class="${i ? '' : 'on'}" data-ef="${esc(c)}" type="button">${esc(catNames[c] || c)}<span class="count">${n}</span></button>`;
      }).join('');
      expFilters.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        $$('#exp-filters button').forEach(x => x.classList.toggle('on', x === b));
        $$('.exp-card', expTimeline).forEach(card => {
          card.classList.toggle('hide', b.dataset.ef !== 'all' && card.dataset.cat !== b.dataset.ef);
        });
      });
    }

    expTimeline.innerHTML = S.experience.map(item => `
      <article class="exp-card reveal" data-cat="${esc(item.cat)}">
        <div class="exp-top">
          <span class="exp-badge">${esc(item.badge)}</span>
          <span class="exp-period">${esc(item.period)}</span>
        </div>
        <h3>${esc(item.role)}</h3>
        <div class="exp-org">${esc(item.org)}</div>
        <p>${esc(item.detail)}</p>
        <div class="tags">${(item.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      </article>`).join('');
  }

  if (S.communityPulse) {
    const kpiEl = $('#pulse-kpis');
    if (kpiEl && Array.isArray(S.communityPulse.stats)) {
      kpiEl.innerHTML = S.communityPulse.stats.map(st => `
        <div class="pulse-kpi">
          <span>${esc(st.k)}</span>
          <b>${esc(st.v)}</b>
        </div>`).join('');
    }
    const barsEl = $('#pulse-bars');
    if (barsEl && Array.isArray(S.communityPulse.posts)) {
      const maxViews = Math.max(...S.communityPulse.posts.map(p => p.views), 1);
      barsEl.innerHTML = S.communityPulse.posts.map(p => {
        const pct = Math.max(12, Math.round((p.views / maxViews) * 100));
        return `
          <a class="pulse-bar-row" href="${esc(p.target || '#work')}">
            <div class="pulse-bar-meta">
              <span>${esc(p.title)}</span>
              <b>${p.views.toLocaleString()} reads</b>
            </div>
            <div class="pulse-track"><div class="pulse-fill" style="width:${pct}%"></div></div>
          </a>`;
      }).join('');
    }
  }

  /* ---------------- 04 / selected work: filters, rail, showcases & specs modal ---------------- */
  const railEl = $('#work-rail');
  if (railEl) {
    railEl.innerHTML = S.featured.map((p, i) => {
      const id = `work-${String(i + 1).padStart(2, '0')}`;
      return `<a href="#${id}"><b>#${String(i + 1).padStart(2, '0')}</b>${esc(p.title)}</a>`;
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
    <li id="work-${idxStr}" class="work-item plate-box ${p.media ? 'has-media' : ''} reveal" data-cat="${esc(p.cat)}" data-repo="${esc(p.repo)}" data-idx="${i}">
      ${cornersHTML}
      <div class="work-grid">
        <div class="work-body">
          <div class="work-top">
            <span class="work-num">#${idxStr}</span>
            <span class="work-eyebrow">${esc(p.eyebrow || p.cat)} · ${esc(p.year)}</span>
            ${p.award ? `<span class="badge award">★ ${esc(p.award)}</span>` : ''}
            <span class="badge ${p.status === 'active' ? 'active' : ''}">${esc(p.status)}</span>
            <span class="badge stars" hidden></span>
          </div>
          <a class="work-title-link" href="${gh(p.repo)}" target="_blank" rel="noopener" data-cursor="REPO! ↗">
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
              ${links.map(l => {
                const internal = l.url.startsWith('#');
                return `<a class="act-btn" href="${esc(l.url)}" ${internal ? '' : 'target="_blank" rel="noopener"'}>${esc(l.label)}</a>`;
              }).join('')}
            </div>
          </div>
        </div>
        ${p.media ? `
          <figure class="work-media" data-spec="${i}" data-cursor="SPECS!">
            <img src="${esc(p.media)}" alt="${esc(p.title)} preview" loading="lazy" />
            ${p.mediaCaption ? `<figcaption>${esc(p.mediaCaption)}</figcaption>` : ''}
          </figure>` : ''}
      </div>
    </li>`;
  }).join('');

  $('#work-list').addEventListener('click', e => {
    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      navigator.clipboard?.writeText(copyBtn.dataset.copy);
      const prev = copyBtn.textContent;
      copyBtn.textContent = 'Copied!';
      showToast('📋 Zapped snippet to clipboard!');
      setTimeout(() => { copyBtn.textContent = prev; }, 1400);
      return;
    }
    const specBtn = e.target.closest('[data-spec]');
    if (specBtn) openSpec(+specBtn.dataset.spec);
  });

  /* ---------------- Project Architecture & Specs Modal ---------------- */
  const specModal = $('#spec-modal');
  let curSpecIdx = 0;

  const renderSpec = idx => {
    curSpecIdx = (idx + S.featured.length) % S.featured.length;
    const p = S.featured[curSpecIdx];
    const sp = p.specs || {};
    const num = String(curSpecIdx + 1).padStart(2, '0');
    $('#spec-eyebrow').textContent = `PANEL #${num} // ${p.eyebrow || p.cat} · ${p.year}${p.award ? ' · ★ ' + p.award : ''}`;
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
    const links = (Array.isArray(p.links) && p.links.length ? p.links : [{ label: 'GitHub ↗', url: gh(p.repo) }])
      .filter(l => !l.url.startsWith('#'));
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

  /* ---------------- 05A / Interactive 6-Architecture VisionBench Arena ---------------- */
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
        const pct = Math.max(5, Math.min(100, (val / mInfo.max) * 100));
        const formatted = curMetric === 'f1'
          ? val.toFixed(3)
          : `${val}${mInfo.unit ? ' ' + mInfo.unit : ''}`;
        return `
          <div class="bench-row ${isBest ? 'best' : ''}">
            <div class="bench-model">
              <b>${esc(mod.name)} ${isBest ? '👑' : ''}</b>
              <small>${esc(mod.family)}</small>
            </div>
            <div class="bench-bar-wrap">
              <div class="bench-bar-track"><div class="bench-bar-fill" style="width:${pct}%"></div></div>
              <span class="bench-note">${esc(mod.note)}</span>
            </div>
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

  /* ---------------- 05B / lab grid: filters, instant search & sort ---------------- */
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
      <a class="card reveal in" data-cat="${esc(p.cat)}" data-repo="${esc(p.repo)}" data-cursor="CODE! ↗" href="${gh(p.repo)}" target="_blank" rel="noopener">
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

  $('#lab-search')?.addEventListener('input', e => { labQuery = e.target.value; renderLab(); });
  $('#lab-sort')?.addEventListener('click', e => {
    labSortStars = !labSortStars;
    e.currentTarget.classList.toggle('on', labSortStars);
    e.currentTarget.textContent = labSortStars ? 'Sort: Stars ★' : 'Sort: Featured';
    renderLab();
  });
  $('#lab-reset')?.addEventListener('click', () => {
    labCat = 'all'; labQuery = '';
    if ($('#lab-search')) $('#lab-search').value = '';
    $$('#filters button').forEach((x, i) => x.classList.toggle('on', i === 0));
    renderLab();
  });
  renderLab();

  /* ---------------- 06 / connected cartoon toolbelt ---------------- */
  const defaultHint = "Hover or tap any gadget below to see where I used it in real builds — and teleport straight to the repo!";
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

  /* ---------------- typed terminal bubble ---------------- */
  const cmds = [
    'python run_policy.py --policy final.pt --cmd_vx 8.0',
    'clang++ -std=c++17 -O3 cortexcpp_v1.cpp',
    'code --install-extension YAP.reporelic',
    'python unihelp_a2a.py --services 7 --cache on',
    'python bench.py --dataset 25k --models all_6',
    'circuit-vault synth "16-bit CLA" --claude'
  ];
  (function type(ci = 0, i = 0, del = false) {
    const el = $('#typed'), c = cmds[ci];
    if (!el) return;
    el.textContent = c.slice(0, i);
    if (!del && i < c.length) return setTimeout(() => type(ci, i + 1), 42 + Math.random() * 44);
    if (!del) return setTimeout(() => type(ci, i, true), 1800);
    if (i > 0) return setTimeout(() => type(ci, i - 1, true), 18);
    setTimeout(() => type((ci + 1) % cmds.length, 0), 250);
  })();

  /* ============================================================
     TRI-ENGINE CARTOON HUD CONTROLLER (`quad` ⇄ `mlp` ⇄ `a2a`)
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
        quad: '🐾 Toon Sim · <b>DHAV-Hy 50 Hz Blind Quadruped</b>',
        mlp: '🧠 Toon Sim · <b>CortexCPP Live MLP Backprop</b>',
        a2a: '⚡ Toon Sim · <b>UNIHELP 7-Service A2A Mesh</b>'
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

  /* ---------------- ENGINE 1: CEL-SHADED CARTOON DHAV-Hy 50 Hz QUADRUPED SIM ---------------- */
  const quadApi = (() => {
    if (!quadCanvas) return { sync: () => {}, nextScenario: () => {} };
    const ctx = quadCanvas.getContext('2d');
    const SCENARIOS = [
      { id: 'sprint', label: 'sprint ↻', title: '100M TOON DASH!', defaultVx: 7.6 },
      { id: 'stairs', label: 'stairs ↻', title: 'BLIND STAIR CLIMB!', defaultVx: 2.8 },
      { id: 'rough', label: 'rough ↻', title: 'BUMPY HILLS!', defaultVx: 4.8 },
      { id: 'payload', label: 'payload ↻', title: '+10 KG CRATE HAUL!', defaultVx: 5.1 }
    ];
    let scIdx = 0;
    let cmdVx = 7.6;
    let actualVx = 7.2;
    let worldX = 0;
    let phase = 0;
    let wheelAngle = 0;
    let pushImpulse = 0;
    let powTimer = 0;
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

    const drawComicBurst = (cx, cy, label, T) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.12);
      ctx.beginPath();
      const spikes = 12;
      for (let i = 0; i < spikes * 2; i++) {
        const r = i % 2 === 0 ? 34 : 21;
        const ang = (i * Math.PI) / spikes;
        const px = Math.cos(ang) * r * 1.38;
        const py = Math.sin(ang) * r * 0.82;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = T.sticker;
      ctx.strokeStyle = '#14161f';
      ctx.lineWidth = 2.6;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#14161f';
      ctx.font = '800 11.5px "Fredoka", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, 0, 4);
      ctx.restore();
    };

    const updateTargets = dt => {
      const sc = SCENARIOS[scIdx].id;
      actualVx += (cmdVx - actualVx) * Math.min(1, dt * 3.4);
      worldX += actualVx * dt;
      wheelAngle += (actualVx / 0.18) * dt;
      if (powTimer > 0) powTimer = Math.max(0, powTimer - dt);

      let tR = 0, tC = 0, tM = 0, tH = 0;
      if (sc === 'stairs') {
        const slope = Math.abs(terrainH(worldX + 0.45) - terrainH(worldX - 0.45));
        tC = slope > 0.04 ? 0.86 : 0.42;
        tM = 1 - tC;
      } else if (sc === 'payload') {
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
      if (cbfOut) cbfOut.textContent = powTimer > 0.25 ? 'POW!' : (cbfActive ? 'GUARD' : 'SAFE');
      if (activeHud === 'quad' && phaseEl) {
        phaseEl.textContent = `${dom} · ${actualVx.toFixed(1)}m/s`;
        phaseEl.classList.toggle('bwd', powTimer > 0.25);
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
      const ink = '#14161f';
      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width, h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const scale = Math.min(w / 6.2, h / 3.4);
      const baseGroundY = h * 0.77;
      const robotScreenX = w * 0.45;
      const screenToWorldX = sx => worldX + (sx - robotScreenX) / scale;
      const worldToScreenY = wy => baseGroundY - wy * scale;

      // Fluffy cartoon clouds in background
      const drawCloud = (cx, cy, s) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(s, s);
        ctx.fillStyle = T.isLight ? '#ffffff' : 'rgba(255,255,255,0.14)';
        ctx.strokeStyle = T.isLight ? ink : T.rim;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, 14, Math.PI * 0.5, Math.PI * 1.5);
        ctx.arc(14, -8, 16, Math.PI * 1.0, Math.PI * 1.88);
        ctx.arc(31, -2, 13, Math.PI * 1.3, Math.PI * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      };
      const cloudOffset1 = ((w + 140) - ((worldX * 18) % (w + 140))) - 70;
      const cloudOffset2 = ((w + 140) - ((worldX * 11 + 230) % (w + 140))) - 70;
      drawCloud(cloudOffset1, 56, 0.85);
      drawCloud(cloudOffset2, 86, 0.68);

      // Bold Comic Speed Lines
      if (actualVx > 3.8 && !reduced) {
        ctx.strokeStyle = T.isLight ? ink : T.acc;
        ctx.globalAlpha = Math.min(0.45, (actualVx - 3.5) * 0.08);
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        for (let i = 0; i < 5; i++) {
          const ly = 66 + i * ((baseGroundY - 94) / 4);
          const lx = ((w - ((worldX * 105 + i * 147) % (w + 100))) - 50);
          ctx.beginPath();
          ctx.moveTo(lx, ly);
          ctx.lineTo(lx + 24 + actualVx * 4.5, ly);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }

      // Cel-Shaded Cartoon Ground Turf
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
      ctx.fillStyle = T.isLight ? '#86efac' : 'rgba(52, 211, 153, 0.24)';
      ctx.fill();

      // Top Ink Stroke along Terrain
      ctx.beginPath();
      for (let sx = 0; sx <= w; sx += 4) {
        const wx = screenToWorldX(sx);
        const sy = worldToScreenY(terrainH(wx));
        if (sx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = T.isLight ? ink : T.mint;
      ctx.lineWidth = 3.2;
      ctx.stroke();

      // Distance Marker Signposts
      ctx.font = '800 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      const firstTick = Math.floor(screenToWorldX(0) / 2) * 2;
      const lastTick = Math.ceil(screenToWorldX(w) / 2) * 2;
      for (let m = firstTick; m <= lastTick; m += 2) {
        const sx = robotScreenX + (m - worldX) * scale;
        const sy = worldToScreenY(terrainH(m));
        ctx.strokeStyle = T.isLight ? ink : T.rim;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, sy + 7); ctx.stroke();
        if (m % 10 === 0) {
          ctx.fillStyle = T.isLight ? ink : T.txt;
          ctx.fillText(`${((m % 100) + 100) % 100}m`, sx, sy + 19);
        }
      }

      const groundUnder = 0.5 * (terrainH(worldX - 0.28) + terrainH(worldX + 0.28));
      const gaitLift = (weights.MID * 0.038 + weights.HIGH * 0.074) * Math.abs(Math.sin(phase));
      const crouch = SCENARIOS[scIdx].id === 'payload' ? -0.025 : 0;
      const bodyWorldY = groundUnder + 0.43 + gaitLift + crouch;
      const bx = robotScreenX;
      const by = worldToScreenY(bodyWorldY);

      const bodyHalfL = 0.32 * scale;
      const bodyH = 0.16 * scale;
      const l1 = 0.23 * scale, l2 = 0.23 * scale, wheelR = 0.095 * scale;

      // Cartoon Dust Puffs Behind Rear Wheel!
      if (actualVx > 3.2 && !reduced) {
        for (let p = 0; p < 3; p++) {
          const prog = ((phase * 0.35 + p * 0.33) % 1);
          const px = bx - bodyHalfL - 12 - prog * (28 + actualVx * 4);
          const py = worldToScreenY(terrainH(worldX - 0.4)) - 7 - Math.sin(prog * Math.PI) * 11;
          const pr = (1 - prog * 0.55) * (6 + actualVx * 0.6);
          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = ink;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(px, py, Math.max(2, pr), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      const cosP = Math.cos(pitch), sinP = Math.sin(pitch);
      const hipPos = sign => ({
        x: bx + sign * bodyHalfL * 0.74 * cosP,
        y: by + sign * bodyHalfL * 0.74 * sinP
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
        ctx.globalAlpha = leg.near ? 1 : 0.62;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Thick Inked Cartoon Leg Bone
        ctx.strokeStyle = ink;
        ctx.lineWidth = leg.near ? 8.5 : 7;
        ctx.beginPath(); ctx.moveTo(hip.x, hip.y); ctx.lineTo(knee.x, knee.y); ctx.lineTo(fx, fy); ctx.stroke();

        ctx.strokeStyle = leg.near ? '#ffffff' : '#cbd5e1';
        ctx.lineWidth = leg.near ? 4.2 : 3.2;
        ctx.beginPath(); ctx.moveTo(hip.x, hip.y); ctx.lineTo(knee.x, knee.y); ctx.lineTo(fx, fy); ctx.stroke();

        // Chunky Cartoon Tire + Hubcap
        ctx.fillStyle = '#334155';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(fx, fy, wheelR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.strokeStyle = T.sticker;
        ctx.lineWidth = 1.8;
        for (let k = 0; k < 3; k++) {
          const ang = wheelAngle + (k * Math.PI * 2) / 3;
          ctx.beginPath();
          ctx.moveTo(fx, fy);
          ctx.lineTo(fx + Math.cos(ang) * (wheelR - 3), fy + Math.sin(ang) * (wheelR - 3));
          ctx.stroke();
        }
        ctx.fillStyle = T.acc2;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(fx, fy, wheelR * 0.36, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Cartoon Joint Rivets
        ctx.fillStyle = T.sticker;
        ctx.beginPath(); ctx.arc(knee.x, knee.y, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(hip.x, hip.y, 4.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      };

      legs.filter(l => !l.near).forEach(drawLeg);

      // Cel-Shaded Cartoon Robot Chassis + Visor Eyes + Bouncing Antenna!
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(pitch);

      // +10 KG Cartoon Wooden/Steel Crate Payload
      if (SCENARIOS[scIdx].id === 'payload') {
        ctx.fillStyle = T.sticker;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.roundRect(-bodyHalfL * 0.55, -bodyH * 1.48, bodyHalfL * 1.0, bodyH * 0.96, 6);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = ink;
        ctx.font = '800 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('10 KG!', -bodyHalfL * 0.05, -bodyH * 0.88);
      }

      // Little Bouncing Robot Antenna
      const antWobble = Math.sin(phase * 1.2) * 3.5;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(bodyHalfL * 0.48, -bodyH / 2);
      ctx.lineTo(bodyHalfL * 0.56 + antWobble, -bodyH / 2 - 13);
      ctx.stroke();
      ctx.fillStyle = T.acc2;
      ctx.beginPath();
      ctx.arc(bodyHalfL * 0.56 + antWobble, -bodyH / 2 - 15, 4.5, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Main Rounded Torso
      ctx.fillStyle = T.acc;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(-bodyHalfL, -bodyH / 2, bodyHalfL * 2, bodyH, 10);
      ctx.fill(); ctx.stroke();

      // White Cel Specular Highlight along Top of Torso
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-bodyHalfL + 8, -bodyH / 2 + 4.5);
      ctx.lineTo(bodyHalfL * 0.25, -bodyH / 2 + 4.5);
      ctx.stroke();

      // Racing Sticker Stripe
      ctx.fillStyle = T.sticker;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(-bodyHalfL + 8, -4.5, bodyHalfL * 0.82, 9, 4);
      ctx.fill(); ctx.stroke();

      // Cute Robot Face Visor on Front Right
      const vx = bodyHalfL * 0.26, vy = -bodyH * 0.34, vw = bodyHalfL * 0.64, vh = bodyH * 0.68;
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.roundRect(vx, vy, vw, vh, 6);
      ctx.fill();

      // Expressive LED Eyes (wide O_O when pushed, determined eyes in sprint!)
      const surprised = powTimer > 0.2;
      const eyeR = surprised ? 3.8 : 2.9;
      const eye1X = vx + vw * 0.34, eye2X = vx + vw * 0.72, eyeY = vy + vh * 0.52;
      ctx.fillStyle = surprised ? T.sticker : '#38bdf8';
      ctx.beginPath(); ctx.arc(eye1X, eyeY, eyeR, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(eye2X, eyeY, eyeR, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(eye1X + 0.9, eyeY - 0.9, 1.1, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(eye2X + 0.9, eyeY - 0.9, 1.1, 0, Math.PI * 2); ctx.fill();

      ctx.restore();

      legs.filter(l => l.near).forEach(drawLeg);

      // Comic Starburst Popup when clicked ("POW! 250N!")
      if (powTimer > 0) {
        drawComicBurst(bx - 12, by - bodyH - 36, 'POW! 250N!', T);
      }

      // Top-left Comic Telemetry Sticker Card
      const pad = 12;
      ctx.fillStyle = T.bg2;
      ctx.strokeStyle = T.rim;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(pad, 10, 184, 86, 12); ctx.fill(); ctx.stroke();

      ctx.textAlign = 'left';
      ctx.font = '800 10px "JetBrains Mono", monospace';
      ctx.fillStyle = T.acc;
      ctx.fillText(SCENARIOS[scIdx].title, pad + 10, 25);
      ctx.font = '700 8.8px "JetBrains Mono", monospace';
      ctx.fillStyle = T.acc2;
      ctx.fillText('boop robot for 250N POW!', pad + 10, 37);

      const expList = [['ROLL', weights.ROLL], ['CLIMB', weights.CLIMB], ['MID', weights.MID], ['HIGH', weights.HIGH]];
      expList.forEach(([name, val], idx) => {
        const y = 44 + idx * 11.5;
        ctx.fillStyle = val > 0.45 ? T.txt : T.txt3;
        ctx.font = '800 8.5px "JetBrains Mono", monospace';
        ctx.fillText(name, pad + 10, y + 6.5);
        const barX = pad + 48, barW = 122;
        ctx.fillStyle = `rgba(${T.accRgb}, 0.16)`;
        ctx.fillRect(barX, y, barW, 6.5);
        ctx.fillStyle = val > 0.45 ? T.acc2 : T.acc;
        ctx.fillRect(barX, y, Math.max(2, barW * Math.min(1, val)), 6.5);
      });

      // Top-right Speed & Pitch Oscilloscope Pill
      const rx = w - pad;
      ctx.fillStyle = T.bg2;
      ctx.strokeStyle = T.rim;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(rx - 110, 10, 110, 70, 12); ctx.fill(); ctx.stroke();

      ctx.textAlign = 'right';
      ctx.font = '700 18px "Fredoka", sans-serif';
      ctx.fillStyle = T.txt;
      ctx.fillText(`${actualVx.toFixed(1)} m/s`, rx - 10, 30);
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.fillStyle = T.txt3;
      ctx.fillText(`pitch ${(pitch * 57.3).toFixed(1)}°`, rx - 10, 42);

      const sw = 90, sh = 20, sx0 = rx - 100, sy0 = 50;
      ctx.strokeStyle = T.rim;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(sx0, sy0, sw, sh);
      ctx.beginPath();
      pitchHist.forEach((pVal, i) => {
        const px = sx0 + (i / (pitchHist.length - 1)) * sw;
        const py = sy0 + sh / 2 - Math.max(-1, Math.min(1, pVal * 3.2)) * (sh * 0.42);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = T.acc2;
      ctx.lineWidth = 2;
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
      pushImpulse = (Math.random() > 0.5 ? 1 : -1) * 8.2;
      powTimer = 1.15;
      showToast('💥 <b>POW! 250 N push!</b> Watch blind 50 Hz IMU recovery!');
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

  /* ---------------- ENGINE 2: CEL-SHADED CARTOON MLP TRAINER ---------------- */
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
      const ink = '#14161f';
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

      ctx.strokeStyle = T.rim; ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.moveTo(splitX, 14); ctx.lineTo(splitX, h - 14); ctx.stroke();
      ctx.setLineDash([]);

      for (let l = 0; l < W.length; l++) {
        for (let j = 0; j < W[l].length; j++) {
          for (let i = 0; i < W[l][j].length; i++) {
            const wt = W[l][j][i], mag = Math.min(1, Math.abs(wt) / 2.2);
            const a = pos[l][i], b = pos[l + 1][j];
            const rgb = wt >= 0 ? T.accRgb : T.acc2Rgb;
            ctx.strokeStyle = `rgba(${rgb}, ${0.22 + mag * 0.65})`;
            ctx.lineWidth = 1.2 + mag * 2.4;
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
              ctx.fillStyle = isBwd ? T.sticker : T.acc2;
              ctx.strokeStyle = ink;
              ctx.lineWidth = 1.4;
              ctx.beginPath(); ctx.arc(px, py, 2.6 + mag * 1.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            }
          }
        }
      }

      const labels = ['x₁,x₂', 'h₁ (6)', 'h₂ (6)', 'ŷ'];
      ctx.font = '800 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      pos.forEach((ln, l) => {
        ctx.fillStyle = T.txt;
        ctx.fillText(labels[l], layerX[l], h - 9);
        ln.forEach((n, j) => {
          const val = isBwd ? Math.min(1, (grads[l]?.[j] || 0) * 3.5) : Math.min(1, acts[l]?.[j] || 0.2);
          const r = l === 0 || l === ARCH.length - 1 ? 10 : 8.5;
          // Cel-shaded cartoon neuron with thick ink border + white shine dot!
          ctx.fillStyle = isBwd ? T.sticker : (val > 0.45 ? T.acc : T.bg2);
          ctx.strokeStyle = ink;
          ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(n.x - r * 0.32, n.y - r * 0.32, r * 0.24, 0, Math.PI * 2); ctx.fill();
        });
      });

      const boxPad = 16;
      const availW = w - splitX - boxPad * 2, availH = h - boxPad * 2 - 26;
      const side = Math.max(80, Math.min(availW, availH));
      const bx = splitX + (w - splitX - side) / 2, by = (h - 14 - side) / 2;
      plotBox = { bx, by, side };
      const G = 24, cell = side / G;

      // Hard cartoon offset shadow behind decision boundary box
      ctx.fillStyle = ink;
      ctx.beginPath(); ctx.roundRect(bx + 4, by + 4, side, side, 12); ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(bx, by, side, side, 12);
      ctx.clip();

      ctx.fillStyle = T.bg2;
      ctx.fillRect(bx, by, side, side);

      for (let gy = 0; gy < G; gy++) {
        const x2 = 1.15 - ((gy + 0.5) / G) * 2.3;
        for (let gx = 0; gx < G; gx++) {
          const x1 = -1.15 + ((gx + 0.5) / G) * 2.3;
          const p = forward(x1, x2)[W.length][0];
          const conf = Math.abs(p - 0.5) * 2;
          const rgb = p >= 0.5 ? T.accRgb : T.stickerRgb;
          ctx.fillStyle = `rgba(${rgb}, ${0.18 + conf * 0.42})`;
          ctx.fillRect(bx + gx * cell, by + gy * cell, cell + 0.7, cell + 0.7);
        }
      }

      for (const [x1, x2, y] of data) {
        const px = bx + ((x1 + 1.15) / 2.3) * side;
        const py = by + ((1.15 - x2) / 2.3) * side;
        ctx.fillStyle = y ? T.acc : T.accent2 || T.acc2;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(px, py, 4.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();

      ctx.strokeStyle = ink; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(bx, by, side, side, 12); ctx.stroke();
      ctx.fillStyle = T.txt; ctx.textAlign = 'center';
      ctx.fillText(hold > 0 ? 'CONVERGED! (click +pt)' : 'click plot to add dot!', bx + side / 2, h - 9);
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
      showToast(`🎯 Dropped class <b>${cls}</b> dot at (${x1.toFixed(2)}, ${x2.toFixed(2)})!`);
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

  /* ---------------- ENGINE 3: CARTOON UNIHELP A2A MULTI-AGENT SIM ---------------- */
  const a2aApi = (() => {
    if (!a2aCanvas) return { sync: () => {}, triggerBurst: () => {} };
    const ctx = a2aCanvas.getContext('2d');
    const CALLERS = ['Student', 'Faculty', 'Admin', 'Coding CLI'];
    const SERVICES = ['Bus', 'Mess', 'Attend', 'Timetbl', 'Complnt', 'Notices', 'RoomBk'];
    let cacheOn = true;
    const packets = [];
    let spawnTimer = 0;
    let totalReq = 120, cacheHits = 89;
    const svcFlash = Array(SERVICES.length).fill(0);

    const spawnPacket = () => {
      const caller = Math.floor(Math.random() * CALLERS.length);
      const svc = Math.floor(Math.random() * SERVICES.length);
      const cached = cacheOn && Math.random() < 0.73;
      packets.push({ caller, svc, cached, stage: 0, t: 0, speed: 1.55 + Math.random() * 0.7 });
    };

    const triggerBurst = (toast = true) => {
      cacheOn = !cacheOn ? true : cacheOn;
      for (let k = 0; k < 12; k++) {
        setTimeout(spawnPacket, k * 45);
      }
      if (toast) showToast('⚡ <b>ZAP! 45,000 req/day A2A Burst!</b> Prompt cache eating load!');
    };

    a2aCanvas.addEventListener('click', () => triggerBurst(true));

    const updateA2A = dt => {
      spawnTimer += dt;
      if (spawnTimer > 0.24) {
        spawnTimer = 0;
        if (packets.length < 28) spawnPacket();
      }

      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i];
        p.t += dt * p.speed;
        if (p.t >= 1) {
          if (p.stage === 0) {
            totalReq++;
            if (p.cached) {
              cacheHits++;
              svcFlash[p.svc] = Math.max(svcFlash[p.svc], 0.45);
              packets.splice(i, 1);
            } else {
              p.stage = 1;
              p.t = 0;
            }
          } else {
            svcFlash[p.svc] = 1.0;
            packets.splice(i, 1);
          }
        }
      }
      for (let s = 0; s < svcFlash.length; s++) {
        svcFlash[s] = Math.max(0, svcFlash[s] - dt * 1.9);
      }

      const hitPct = Math.round((cacheHits / Math.max(1, totalReq)) * 100);
      if ($('#a2a-hit')) $('#a2a-hit').textContent = `${hitPct}%`;
      if ($('#a2a-lat')) $('#a2a-lat').textContent = `${Math.round(115 - hitPct * 0.98)} ms`;
      if ($('#a2a-cost')) $('#a2a-cost').textContent = `$${(14.5 * (1 - hitPct * 0.0098)).toFixed(1)}/d`;
      if (activeHud === 'a2a' && phaseEl) {
        phaseEl.textContent = `CACHE ${hitPct}%`;
        phaseEl.classList.remove('bwd');
      }
    };

    const drawCartoonPill = (x, y, pw, ph, rx, fill, stroke, text, textCol, fontStr) => {
      ctx.fillStyle = '#14161f';
      ctx.beginPath(); ctx.roundRect(x + 2.5, y + 2.5, pw, ph, rx); ctx.fill();
      ctx.fillStyle = fill;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(x, y, pw, ph, rx); ctx.fill(); ctx.stroke();
      ctx.fillStyle = textCol;
      ctx.font = fontStr;
      ctx.textAlign = 'center';
      ctx.fillText(text, x + pw / 2, y + ph / 2 + 3.5);
    };

    const drawA2A = () => {
      if (activeHud !== 'a2a') return;
      const rect = a2aCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(rect.width * dpr), ch = Math.round(rect.height * dpr);
      if (a2aCanvas.width !== cw || a2aCanvas.height !== ch) { a2aCanvas.width = cw; a2aCanvas.height = ch; }

      const T = themeCache || readThemeTokens();
      const ink = '#14161f';
      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width, h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const lx = 58, cx = w * 0.47, rx = w - 64;
      const topPad = 38, botPad = h - 20;
      const callerPos = CALLERS.map((name, i) => ({
        name,
        x: lx,
        y: topPad + 14 + (i / (CALLERS.length - 1)) * (botPad - topPad - 28)
      }));
      const hub = { x: cx, y: (topPad + botPad) / 2 };
      const svcPos = SERVICES.map((name, i) => ({
        name,
        x: rx,
        y: topPad + 4 + (i / (SERVICES.length - 1)) * (botPad - topPad - 8)
      }));

      ctx.textAlign = 'left';
      ctx.font = '800 10px "JetBrains Mono", monospace';
      ctx.fillStyle = T.txt;
      ctx.fillText('⚡ UNIHELP // A2A RBAC ROUTER + CACHE (2ND PRIZE · TECHQUEST 26)', 13, 19);

      // Inked Pipes Callers -> Hub -> 7 Micro-Agents
      callerPos.forEach(c => {
        ctx.strokeStyle = T.isLight ? 'rgba(20,22,31,0.35)' : `rgba(${T.accRgb}, 0.42)`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(c.x + 36, c.y);
        ctx.bezierCurveTo((c.x + hub.x) / 2, c.y, (c.x + hub.x) / 2, hub.y, hub.x - 45, hub.y);
        ctx.stroke();
      });
      svcPos.forEach((s, idx) => {
        const fl = svcFlash[idx];
        ctx.strokeStyle = fl > 0.1 ? T.acc2 : (T.isLight ? 'rgba(20,22,31,0.32)' : `rgba(${T.accRgb}, 0.35)`);
        ctx.lineWidth = fl > 0.1 ? 3 : 1.8;
        ctx.beginPath();
        ctx.moveTo(hub.x + 45, hub.y);
        ctx.bezierCurveTo((hub.x + s.x) / 2, hub.y, (hub.x + s.x) / 2, s.y, s.x - 36, s.y);
        ctx.stroke();
      });

      // Moving Cartoon Request Bubbles
      packets.forEach(p => {
        const t = p.t;
        let x0, y0, x1, y1;
        if (p.stage === 0) {
          x0 = callerPos[p.caller].x + 36; y0 = callerPos[p.caller].y;
          x1 = hub.x - 45; y1 = hub.y;
        } else {
          x0 = hub.x + 45; y0 = hub.y;
          x1 = svcPos[p.svc].x - 36; y1 = svcPos[p.svc].y;
        }
        const mx = (x0 + x1) * 0.5;
        const inv = 1 - t;
        const px = inv * inv * inv * x0 + 3 * inv * inv * t * mx + 3 * inv * t * t * mx + t * t * t * x1;
        const py = inv * inv * inv * y0 + 3 * inv * inv * t * y0 + 3 * inv * t * t * y1 + t * t * t * y1;
        ctx.fillStyle = p.cached ? '#34d399' : T.sticker;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(px, py, 4.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // Caller Cartoon Pill Nodes
      callerPos.forEach(c => {
        drawCartoonPill(c.x - 44, c.y - 11, 82, 22, 8, T.bg2, ink, c.name, T.txt, '800 9.5px "JetBrains Mono", monospace');
      });

      // Central Cartoon Robot A2A Hub
      ctx.fillStyle = ink;
      ctx.beginPath(); ctx.roundRect(hub.x - 43, hub.y - 33, 92, 72, 16); ctx.fill();
      ctx.fillStyle = T.sticker;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(hub.x - 46, hub.y - 36, 92, 72, 16); ctx.fill(); ctx.stroke();

      ctx.fillStyle = '#14161f';
      ctx.font = '800 11px "Fredoka", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('A2A BOT', hub.x, hub.y - 10);
      ctx.fillStyle = '#059669';
      ctx.font = '800 9.2px "JetBrains Mono", monospace';
      ctx.fillText('● CACHE ON', hub.x, hub.y + 6);
      ctx.fillStyle = '#14161f';
      ctx.fillText('RBAC · SQL', hub.x, hub.y + 21);

      // 7 Campus Micro-Agent Pills
      svcPos.forEach((s, idx) => {
        const fl = svcFlash[idx];
        const fill = fl > 0.15 ? T.acc2 : T.bg2;
        const fg = fl > 0.15 ? '#ffffff' : T.txt;
        drawCartoonPill(s.x - 34, s.y - 9.5, 84, 19.5, 7, fill, ink, s.name, fg, '800 9.2px "JetBrains Mono", monospace');
      });

      ctx.restore();
    };

    let lastTs = performance.now();
    const loop = ts => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      if (activeHud === 'a2a') {
        if (!reduced) updateA2A(dt);
        drawA2A();
      }
      requestAnimationFrame(loop);
    };
    for (let i = 0; i < 6; i++) spawnPacket();
    requestAnimationFrame(loop);

    return {
      sync: () => {
        if (dsBtn) dsBtn.textContent = 'zap! ↻';
        const hitPct = Math.round((cacheHits / Math.max(1, totalReq)) * 100);
        if (phaseEl) {
          phaseEl.textContent = `CACHE ${hitPct}%`;
          phaseEl.classList.remove('bwd');
        }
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
  const showStats = repos => {
    if (statsShown) return;
    statsShown = true;
    setCount('repos', repos);
  };

  fetch(`https://api.github.com/users/${P.handle}/repos?sort=pushed&per_page=100`)
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(list => {
      const own = list.filter(r => !r.fork);
      showStats(list.length);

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
    .catch(() => showStats(38));

  const clock = () => {
    const t = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false });
    if ($('#clock')) $('#clock').textContent = t + ' IST';
    if ($('#hero-clock')) $('#hero-clock').textContent = t + ' IST';
    if ($('#foot-clock')) $('#foot-clock').textContent = t;
  };
  clock(); setInterval(clock, 15000);

  /* ---------------- scroll reveals + smart nav ---------------- */
  const io = new IntersectionObserver(es => es.forEach((e, i) => {
    if (e.isIntersecting) { setTimeout(() => e.target.classList.add('in'), (i % 6) * 50); io.unobserve(e.target); }
  }), { threshold: 0.05, rootMargin: '0px 0px -32px 0px' });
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

  /* ---------------- cartoon sticker cursor + bouncy orb ---------------- */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced) {
    document.body.classList.add('has-cursor');
    const dot = $('.cursor'), ring = $('.cursor-ring'), lbl = $('#cursor-label');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.left = mx + 'px'; dot.style.top = my + 'px'; });
    (function loop() { rx += (mx - rx) * .18; ry += (my - ry) * .18; ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; requestAnimationFrame(loop); })();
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

  const ctaOrb = $('#copy-orb');
  if (ctaOrb && !reduced) {
    ctaOrb.addEventListener('pointermove', e => {
      const r = ctaOrb.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      ctaOrb.style.transform = `translate(${dx * 0.2}px, ${dy * 0.2}px) rotate(4deg)`;
    });
    ctaOrb.addEventListener('pointerleave', () => { ctaOrb.style.transform = ''; });
  }

  /* ---------------- agent markdown mode ---------------- */
  const toMarkdown = () => [
    `# ${P.name} (${P.pronouns || ''}) · @${P.handle}`, '',
    `> ${P.headline || P.role}`, '',
    `${P.schoolFull} (${P.degree}) · ${P.location} (${P.workModes || 'Open to Work'})`, '',
    strip(P.aboutStatement || ''), '',
    ...P.bio.map(strip), '',
    '## Experience & Leadership Roles',
    ...(S.experience || []).map(e => `- **${e.role}** — ${e.org} (${e.period}): ${e.detail}`), '',
    '## Achievements & Impact Metrics',
    ...(S.honors || []).map(h => `- [${h.tag}] ${h.title}: ${h.detail}`),
    ...(S.metrics || []).map(m => `- ${m.num} ${m.sup}: ${m.desc}`),
    ...S.highlights.map(h => `- ${strip(h)}`), '',
    '## Links',
    ...Object.entries(P.links).map(([k, v]) => `- ${k}: ${v}`),
    `- email: ${P.email}`, '',
    '## Flagship Builds',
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
    '## Technical Skills & Stack',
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
    showToast('📋 Copied agent Markdown to clipboard!');
    setTimeout(() => e.target.textContent = 'copy markdown', 1500);
  });
  if (location.hash === '#agent') setMode('agent');

  /* ---------------- command palette, ? cheat codes & ↑↑↓↓ sketch grid ---------------- */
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
    showToast(on ? '✏️ Comic Sketch Grid · <b>ON</b>' : '✏️ Comic Sketch Grid · <b>OFF</b>');
  };
  $('#dev-badge')?.addEventListener('click', () => toggleDev(false));

  const items = [
    ...[['showreel', 'Comic Showreel'], ['about', 'Origin Story & Trophies'], ['experience', 'Quests & Leadership'], ['work', 'Flagship Inventions'], ['lab', 'Toon Lab & VisionBench Arena'], ['stack', 'Cartoon Toolbelt'], ['contact', 'Contact']].map(([id, label]) => ({
      t: `go to ${label}`, k: 'panel', run: () => go('#' + id)
    })),
    { t: 'sim: DHAV-Hy 50 Hz Cartoon Quadruped Dog', k: 'toon sim', run: () => { go('#top'); setHudMode('quad', true); } },
    { t: 'sim: CortexCPP Live Cartoon MLP Backprop', k: 'toon sim', run: () => { go('#top'); setHudMode('mlp', true); } },
    { t: 'sim: UNIHELP 7-Service Cartoon A2A Mesh', k: 'toon sim', run: () => { go('#top'); setHudMode('a2a', true); } },
    ...THEMES.map(th => ({
      t: `palette: ${th.name}`, k: 'cartoon theme', run: () => applyTheme(th.id, true)
    })),
    ...S.featured.map((p, i) => ({
      t: `specs: ${p.title} — blueprint & benchmarks`, k: 'specs', run: () => openSpec(i)
    })),
    ...(S.experience || []).map(e => ({
      t: `quest: ${e.role} @ ${e.org}`, k: 'quest', run: () => go('#experience')
    })),
    { t: 'open resume', k: 'link', run: () => open(P.links.resume) },
    { t: 'open github (@couder-04)', k: 'link', run: () => open(P.links.github) },
    { t: 'open linkedin (@parth-tomar-iitp)', k: 'link', run: () => open(P.links.linkedin) },
    { t: 'open RepoRelic on Open VSX', k: 'link', run: () => open(P.links.openvsx) },
    { t: 'open codeforces', k: 'link', run: () => open(P.links.codeforces) },
    { t: 'copy email to clipboard', k: 'action', run: () => copyEmail(false) },
    { t: 'toggle agent markdown mode (A)', k: 'action', run: () => $('#agent').click() },
    { t: 'cheat codes & shortcuts (?)', k: 'action', run: openKeys },
    { t: 'toggle comic sketch grid (↑↑↓↓)', k: 'secret', run: () => toggleDev() },
    ...[...S.featured, ...S.lab].map(p => ({ t: `repo: ${p.title}`, k: 'github', run: () => open(gh(p.repo)) }))
  ];

  const pal = $('#palette'), inp = $('#pal-input'), ul = $('#pal-list');
  let shown = [], sel = 0;
  const drawPal = () => {
    const q = inp.value.toLowerCase().trim();
    shown = items.filter(i => !q || (i.t + ' ' + i.k).toLowerCase().includes(q)).slice(0, 50);
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    ul.innerHTML = shown.map((i, n) => `<li class="${n === sel ? 'sel' : ''}" data-n="${n}"><span>${esc(i.t)}</span><small>${esc(i.k)}</small></li>`).join('') || '<li>no matches!</li>';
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

  const jumpMap = { '0': '#top', '1': '#showreel', '2': '#about', '3': '#experience', '4': '#work', '5': '#lab', '6': '#stack' };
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
    else if (e.key.toLowerCase() === 'h') { e.preventDefault(); cycleHudMode(); }
    else if (e.key.toLowerCase() === 'a') { e.preventDefault(); $('#agent').click(); }
  });

  console.log('%c 🎨 PT // TOON LAB · 6 cartoon palettes (T), 3 live sims (H), cheat codes (?), search (⌘K) ', 'background:#facc15;color:#14161f;border:2px solid #14161f;padding:4px 10px;border-radius:6px;font-family:monospace;font-weight:bold');
})();
