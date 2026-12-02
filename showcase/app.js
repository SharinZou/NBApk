(() => {
  'use strict';

  const DATA = window.ARENA_DATA;
  if (!DATA || !Array.isArray(DATA.rounds) || DATA.rounds.length === 0) {
    console.error('ARENA_DATA missing or empty.');
    return;
  }

  const state = {
    roundIndex: DATA.rounds.length - 1,
    campFilter: 'all', // 'all' | 'webgl' | 'canvas2d'
    sortKey: 'total',
    sortDir: 'desc',
    selectedDim: DATA.dimensions[0].key,
    radarIds: new Set(),
    activePlayAgentId: null,
    activeDetailAgentId: null
  };

  const $ = (id) => document.getElementById(id);

  function getCurrentRound() {
    return DATA.rounds[state.roundIndex];
  }

  function getEntryById(agentId) {
    return getCurrentRound().entries.find((e) => e.agentId === agentId) || null;
  }

  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(successMsg || '✅ 已复制到剪贴板');
    } catch (err) {
      console.error('Copy failed:', err);
      showToast('⚠️ 复制失败，请在细评弹窗中手动选中复制');
    }
  }

  function initSelectors() {
    const roundSel = $('round-select');
    roundSel.innerHTML = DATA.rounds
      .map((r, idx) => `<option value="${idx}">${escHtml(r.label)}</option>`)
      .join('');
    roundSel.value = String(state.roundIndex);
    roundSel.addEventListener('change', () => {
      state.roundIndex = Number(roundSel.value);
      resetRadarToTop3();
      renderAll();
    });

    const dimSel = $('dim-select');
    dimSel.innerHTML = DATA.dimensions
      .map((d) => `<option value="${d.key}">${escHtml(d.label)} (${Math.round(d.weight * 100)}%)</option>`)
      .join('');
    dimSel.value = state.selectedDim;
    dimSel.addEventListener('change', () => {
      state.selectedDim = dimSel.value;
      renderDimBars();
    });
  }

  function resetRadarToTop3() {
    const sorted = [...getCurrentRound().entries].sort((a, b) => b.total - a.total);
    state.radarIds = new Set(sorted.slice(0, 3).map((e) => e.agentId));
  }

  function renderHeroAndKPI() {
    const round = getCurrentRound();
    const entries = round.entries;
    const sorted = [...entries].sort((a, b) => b.total - a.total);
    const champ = sorted[0];
    const totalLines = entries.reduce((sum, e) => sum + e.lines, 0);
    const totalKB = entries.reduce((sum, e) => sum + e.sizeKB, 0);
    const zeroErrCount = entries.filter((e) => e.consoleErrors === 0).length;
    const avgScore = entries.reduce((s, e) => s + e.total, 0) / entries.length;

    $('project-title').textContent = DATA.projectTitle;
    $('project-subtitle').textContent = DATA.projectSubtitle;
    if ($('btn-pk-repo') && DATA.pkRepoUrl) $('btn-pk-repo').href = DATA.pkRepoUrl;
    $('round-version-pill').textContent = `${round.label}`;
    $('round-date-pill').textContent = round.date;
    $('round-summary').textContent = round.summary;

    $('round-insights').innerHTML = (round.insights || [])
      .map((item) => `<li>${escHtml(item)}</li>`)
      .join('');

    const webglCount = entries.filter((e) => e.camp === 'webgl').length;
    const canvasCount = entries.filter((e) => e.camp === 'canvas2d').length;

    $('kpi-grid').innerHTML = `
      <div class="kpi-card">
        <span class="kpi-label">本轮榜首 Champion</span>
        <div class="kpi-val gold">${champ.total.toFixed(2)}</div>
        <div class="kpi-sub">${escHtml(champ.agentId)} · ${escHtml(champ.campLabel)}</div>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">全量审查代码规模</span>
        <div class="kpi-val">${totalLines.toLocaleString()} 行</div>
        <div class="kpi-sub">6 份单文件 HTML · 共 ${(totalKB / 1024).toFixed(2)} MB</div>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">实机启动稳定性</span>
        <div class="kpi-val">${zeroErrCount} / ${entries.length}</div>
        <div class="kpi-sub">全部零控制台报错 · 平均分 ${avgScore.toFixed(2)}</div>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">技术阵营分布</span>
        <div class="kpi-val">${webglCount} vs ${canvasCount}</div>
        <div class="kpi-sub">Three.js 3D (${webglCount}) / 零依赖 Canvas (${canvasCount})</div>
      </div>
    `;

    // Update filter tab counts
    document.querySelectorAll('.filter-tabs .tab-btn').forEach((btn) => {
      const c = btn.dataset.camp;
      if (c === 'all') btn.textContent = `全部作品 (${entries.length})`;
      if (c === 'webgl') btn.textContent = `Three.js 3D (${webglCount})`;
      if (c === 'canvas2d') btn.textContent = `零依赖 Canvas 2D (${canvasCount})`;
    });
  }

  function renderRadar() {
    const round = getCurrentRound();
    const dims = DATA.dimensions;
    const svg = $('radar-svg');
    const cx = 270;
    const cy = 215;
    const maxR = 145;
    const n = dims.length;
    const angleFor = (i) => -Math.PI / 2 + (i * Math.PI * 2) / n;

    const pt = (i, scoreVal) => {
      const ratio = Math.max(0, Math.min(1, scoreVal / 10));
      const ang = angleFor(i);
      return [cx + Math.cos(ang) * maxR * ratio, cy + Math.sin(ang) * maxR * ratio];
    };

    const parts = [];

    // Concentric polygons (4, 6, 8, 10)
    [4, 6, 8, 10].forEach((level) => {
      const pts = dims.map((_, i) => pt(i, level).map((v) => v.toFixed(1)).join(',')).join(' ');
      parts.push(
        `<polygon points="${pts}" fill="${level === 10 ? 'rgba(15,23,42,0.45)' : 'none'}" stroke="rgba(148,163,184,${level === 10 ? '0.32' : '0.16'})" stroke-width="1" />`
      );
      const [lx, ly] = pt(0, level);
      parts.push(
        `<text x="${(lx + 6).toFixed(1)}" y="${(ly + 4).toFixed(1)}" fill="#64748b" font-size="10" font-weight="700">${level}</text>`
      );
    });

    // Axes & labels
    dims.forEach((d, i) => {
      const [ax, ay] = pt(i, 10);
      parts.push(
        `<line x1="${cx}" y1="${cy}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="rgba(148,163,184,0.2)" stroke-width="1" />`
      );
      const ang = angleFor(i);
      const labelR = maxR + 28;
      const tx = cx + Math.cos(ang) * labelR;
      const ty = cy + Math.sin(ang) * labelR;
      let anchor = 'middle';
      if (Math.cos(ang) > 0.25) anchor = 'start';
      else if (Math.cos(ang) < -0.25) anchor = 'end';
      parts.push(`
        <text x="${tx.toFixed(1)}" y="${(ty - 3).toFixed(1)}" text-anchor="${anchor}" fill="#e2e8f0" font-size="11.5" font-weight="700">${escHtml(d.short)}</text>
        <text x="${tx.toFixed(1)}" y="${(ty + 11).toFixed(1)}" text-anchor="${anchor}" fill="#64748b" font-size="10">${Math.round(d.weight * 100)}%</text>
      `);
    });

    // Selected contender polygons
    const selectedEntries = round.entries.filter((e) => state.radarIds.has(e.agentId));
    selectedEntries.forEach((entry) => {
      const coords = dims.map((d, i) => pt(i, entry.scores[d.key]));
      const polyPts = coords.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
      parts.push(
        `<polygon points="${polyPts}" fill="${entry.accent}" fill-opacity="0.16" stroke="${entry.accent}" stroke-width="2.4" stroke-linejoin="round" />`
      );
      coords.forEach(([x, y], i) => {
        const d = dims[i];
        parts.push(
          `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${entry.accent}" stroke="#070b14" stroke-width="1.5"><title>${escHtml(entry.agentId)} · ${escHtml(d.label)}: ${entry.scores[d.key].toFixed(1)}</title></circle>`
        );
      });
    });

    svg.innerHTML = parts.join('');
    $('radar-selected-count').textContent = `已叠加 ${selectedEntries.length} / ${round.entries.length} 款`;

    // Legend toggle buttons
    const legendEl = $('radar-legend');
    legendEl.innerHTML = round.entries
      .map((entry) => {
        const active = state.radarIds.has(entry.agentId);
        return `
          <button type="button" class="legend-chip ${active ? 'active' : ''}" data-agent="${escHtml(entry.agentId)}" style="--chip-color:${entry.accent}">
            <span class="legend-dot"></span>
            <span>#${entry.rank} ${escHtml(entry.agentId)} (${entry.total.toFixed(1)})</span>
          </button>
        `;
      })
      .join('');

    legendEl.querySelectorAll('.legend-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const id = chip.dataset.agent;
        if (state.radarIds.has(id)) {
          if (state.radarIds.size > 1) state.radarIds.delete(id);
        } else {
          state.radarIds.add(id);
        }
        renderRadar();
      });
    });
  }

  function renderDimBars() {
    const round = getCurrentRound();
    const dim = DATA.dimensions.find((d) => d.key === state.selectedDim) || DATA.dimensions[0];
    $('dim-desc').textContent = `${dim.desc}（权重 ${Math.round(dim.weight * 100)}%）`;

    const ranked = [...round.entries].sort((a, b) => b.scores[dim.key] - a.scores[dim.key]);
    $('dim-bars').innerHTML = ranked
      .map((e, idx) => {
        const val = e.scores[dim.key];
        const pct = (val / 10) * 100;
        return `
          <div class="dim-bar-row">
            <div class="dim-bar-top">
              <span>${idx === 0 ? '👑 ' : ''}${escHtml(e.agentId)} <span class="muted">(${escHtml(e.campLabel)})</span></span>
              <strong style="color:${e.accent}">${val.toFixed(1)} / 10</strong>
            </div>
            <div class="dim-bar-track">
              <div class="dim-bar-fill" style="width:${pct}%;background:${e.accent}"></div>
            </div>
          </div>
        `;
      })
      .join('');

    // Camp average comparison
    const avgOf = (camp) => {
      const list = round.entries.filter((e) => e.camp === camp);
      if (!list.length) return { dimAvg: 0, totalAvg: 0 };
      const dimAvg = list.reduce((s, e) => s + e.scores[dim.key], 0) / list.length;
      const totalAvg = list.reduce((s, e) => s + e.total, 0) / list.length;
      return { dimAvg, totalAvg };
    };
    const w3d = avgOf('webgl');
    const c2d = avgOf('canvas2d');

    $('camp-split-box').innerHTML = `
      <div class="camp-stat">
        <div class="camp-stat-title" style="color:#d8b4fe">Three.js 3D 阵营均分</div>
        <div class="camp-stat-score">${w3d.dimAvg.toFixed(2)} <span class="muted">/ 10</span></div>
        <div class="muted">综合均分 ${w3d.totalAvg.toFixed(2)} / 100</div>
      </div>
      <div class="camp-stat">
        <div class="camp-stat-title" style="color:#7dd3fc">零依赖 Canvas 2D 阵营均分</div>
        <div class="camp-stat-score">${c2d.dimAvg.toFixed(2)} <span class="muted">/ 10</span></div>
        <div class="muted">综合均分 ${c2d.totalAvg.toFixed(2)} / 100</div>
      </div>
    `;
  }

  function getFilteredAndSortedEntries() {
    const round = getCurrentRound();
    const list = round.entries.filter((e) => state.campFilter === 'all' || e.camp === state.campFilter);
    const dir = state.sortDir === 'asc' ? 1 : -1;
    const k = state.sortKey;

    list.sort((a, b) => {
      const va = k in a.scores ? a.scores[k] : a[k];
      const vb = k in b.scores ? b.scores[k] : b[k];
      if (va === vb) return a.rank - b.rank;
      return (va - vb) * dir;
    });
    return list;
  }

  function renderLeaderboard() {
    const entries = getFilteredAndSortedEntries();
    const allEntries = getCurrentRound().entries;

    // Max score per dimension for gold highlight
    const dimMax = {};
    DATA.dimensions.forEach((d) => {
      dimMax[d.key] = Math.max(...allEntries.map((e) => e.scores[d.key]));
    });

    const medal = (r) => (r === 1 ? '🥇 1' : r === 2 ? '🥈 2' : r === 3 ? '🥉 3' : `#${r}`);

    $('leaderboard-tbody').innerHTML = entries
      .map((e) => {
        const scoreCells = DATA.dimensions
          .map((d) => {
            const v = e.scores[d.key];
            const isMax = v === dimMax[d.key];
            return `<td class="num score-cell ${isMax ? 'score-top' : ''}">${v.toFixed(1)}</td>`;
          })
          .join('');
        return `
          <tr>
            <td class="rank-medal">${medal(e.rank)}</td>
            <td class="agent-cell">
              <strong>${escHtml(e.agentId)}</strong>
              <span>${escHtml(e.title)}</span>
            </td>
            <td><span class="pill camp-pill-${e.camp}">${escHtml(e.campLabel)}</span></td>
            <td class="num">${e.lines.toLocaleString()}</td>
            ${scoreCells}
            <td class="num"><span class="total-badge">${e.total.toFixed(2)}</span></td>
            <td>
              <div class="row-actions">
                <button type="button" class="btn btn-xs btn-gold" data-action="play" data-agent="${escHtml(e.agentId)}">▶ 试玩</button>
                ${e.liveUrl ? `<a class="btn btn-xs" href="${escHtml(e.liveUrl)}" target="_blank" rel="noopener" title="Vercel 线上版">🌐</a>` : ''}
                ${e.repoUrl ? `<a class="btn btn-xs" href="${escHtml(e.repoUrl)}" target="_blank" rel="noopener" title="GitHub 仓库">🐙</a>` : ''}
                <button type="button" class="btn btn-xs" data-action="detail" data-agent="${escHtml(e.agentId)}">细评</button>
                <button type="button" class="btn btn-xs btn-cyan" data-action="copy" data-agent="${escHtml(e.agentId)}">提示词</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    // Update active sort header markers
    document.querySelectorAll('#leaderboard-table th.sortable').forEach((th) => {
      const active = th.dataset.sort === state.sortKey;
      th.classList.toggle('active-sort', active);
      const baseText = th.dataset.baseLabel || th.innerHTML;
      if (!th.dataset.baseLabel) th.dataset.baseLabel = baseText;
      th.innerHTML = active
        ? `${th.dataset.baseLabel} ${state.sortDir === 'desc' ? '↓' : '↑'}`
        : th.dataset.baseLabel;
    });
  }

  function renderCards() {
    const entries = getFilteredAndSortedEntries();
    const medal = (r) => (r === 1 ? '🥇 RANK #1' : r === 2 ? '🥈 RANK #2' : r === 3 ? '🥉 RANK #3' : `RANK #${r}`);

    $('cards-grid').innerHTML = entries
      .map((e) => {
        const miniBars = DATA.dimensions
          .map(
            (d) => `
              <div class="mini-bar-col">
                <span>${escHtml(d.short)}</span>
                <strong>${e.scores[d.key].toFixed(1)}</strong>
              </div>
            `
          )
          .join('');

        const firstBug = e.bugs[0];
        return `
          <article class="game-card" style="--card-accent:${e.accent}">
            <div class="game-card-head">
              <div class="game-card-title">
                <div class="pill-row" style="margin-bottom:4px">
                  <span class="pill pill-live">${medal(e.rank)}</span>
                  <span class="pill camp-pill-${e.camp}">${escHtml(e.campLabel)}</span>
                  <span class="pill">${e.offlineReady ? '100% 离线' : '需 CDN'}</span>
                </div>
                <h3>${escHtml(e.title)}</h3>
                <div class="agent-sub">${escHtml(e.agentId)} · ${escHtml(e.badge)}</div>
              </div>
              <div class="game-score-box">
                <div class="game-score-num">${e.total.toFixed(2)}</div>
                <div class="game-score-max">/ 100 分</div>
              </div>
            </div>

            <div class="meta-strip">
              <span>📄 ${e.lines.toLocaleString()} 行 (${e.sizeKB} KB)</span>
              <span>⚡ ${escHtml(e.fpsText)}</span>
              <span>🎮 ${escHtml(e.modes.join(' / '))}</span>
            </div>

            <div class="link-strip">
              ${e.liveUrl ? `<a class="ext-link-pill" href="${escHtml(e.liveUrl)}" target="_blank" rel="noopener">🌐 ${escHtml(e.liveUrl.replace(/^https?:\/\//, ''))}</a>` : ''}
              ${e.repoUrl ? `<a class="ext-link-pill repo" href="${escHtml(e.repoUrl)}" target="_blank" rel="noopener">🐙 ${escHtml(e.repoUrl.replace(/^https?:\/\/github\.com\//, ''))}</a>` : ''}
            </div>

            <div class="tag-cloud">
              ${e.techTags.map((t) => `<span class="tech-tag">${escHtml(t)}</span>`).join('')}
            </div>

            <p class="verdict-text">${escHtml(e.verdict)}</p>

            <div class="mini-bars">${miniBars}</div>

            ${
              firstBug
                ? `<div class="bug-preview"><strong>核心待修 (${escHtml(firstBug.severity)} · ${escHtml(firstBug.loc)})：</strong>${escHtml(firstBug.desc)}</div>`
                : ''
            }

            <div class="card-actions">
              <button type="button" class="btn btn-gold" data-action="play" data-agent="${escHtml(e.agentId)}">▶ 页内试玩</button>
              ${e.liveUrl ? `<a class="btn" href="${escHtml(e.liveUrl)}" target="_blank" rel="noopener">🌐 线上版</a>` : `<a class="btn" href="${escHtml(e.filePath)}" target="_blank" rel="noopener">↗ 新标签试玩</a>`}
              ${e.repoUrl ? `<a class="btn" href="${escHtml(e.repoUrl)}" target="_blank" rel="noopener">🐙 仓库</a>` : ''}
              <button type="button" class="btn" data-action="detail" data-agent="${escHtml(e.agentId)}">🔍 源码细评</button>
              <button type="button" class="btn btn-cyan" data-action="copy" data-agent="${escHtml(e.agentId)}">📋 复制 Round 2 提示词</button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ==================== PLAY MODAL (LAZY IFRAME) ==================== */
  function openPlayModal(agentId, sourceMode = null) {
    const entry = getEntryById(agentId);
    if (!entry) return;
    state.activePlayAgentId = agentId;

    const switcher = $('play-switcher');
    switcher.innerHTML = getCurrentRound().entries
      .map((e) => `<option value="${escHtml(e.agentId)}">#${e.rank} ${escHtml(e.agentId)} (${e.total.toFixed(1)})</option>`)
      .join('');
    switcher.value = agentId;

    const srcSelect = $('play-source');
    if (sourceMode) srcSelect.value = sourceMode;
    const useLive = srcSelect.value === 'live' && Boolean(entry.liveUrl);

    $('play-modal-camp').textContent = entry.campLabel;
    $('play-modal-title').textContent = `${entry.agentId} — ${entry.title}`;
    $('play-modal-meta').textContent = `${entry.lines.toLocaleString()} 行 · ${entry.fpsText}`;
    $('btn-play-live').href = entry.liveUrl || entry.filePath;
    $('btn-play-repo').href = entry.repoUrl || DATA.pkRepoUrl || '#';

    const targetSrc = useLive ? entry.liveUrl : entry.filePath;
    const iframe = $('play-iframe');
    iframe.src = 'about:blank';
    // Delay slightly to guarantee previous WebGL context disposal before next mount
    requestAnimationFrame(() => {
      iframe.src = targetSrc;
    });

    $('play-modal').classList.remove('hidden');
  }

  function closePlayModal() {
    $('play-iframe').src = 'about:blank';
    $('play-modal').classList.add('hidden');
    state.activePlayAgentId = null;
  }

  /* ==================== DETAIL & PROMPT MODAL ==================== */
  function openDetailModal(agentId) {
    const entry = getEntryById(agentId);
    if (!entry) return;
    state.activeDetailAgentId = agentId;

    $('detail-badge').textContent = `RANK #${entry.rank} · ${entry.total.toFixed(2)} / 100 · ${entry.campLabel}`;
    $('detail-modal-title').textContent = `${entry.agentId} — ${entry.title}`;
    $('btn-detail-live').href = entry.liveUrl || entry.filePath;
    $('btn-detail-repo').href = entry.repoUrl || DATA.pkRepoUrl || '#';

    const scoreRows = DATA.dimensions
      .map(
        (d) => `
          <div class="mini-bar-col">
            <span>${escHtml(d.label)} (${Math.round(d.weight * 100)}%)</span>
            <strong style="color:${entry.accent}">${entry.scores[d.key].toFixed(1)}</strong>
          </div>
        `
      )
      .join('');

    const bugsHtml = entry.bugs
      .map(
        (b) => `
          <div class="bug-item ${b.severity === 'P1' ? 'p1' : ''}">
            <div class="bug-item-head">
              <span class="sev-tag">${escHtml(b.severity)}</span>
              <code>${escHtml(b.loc)}</code>
            </div>
            <div>${escHtml(b.desc)}</div>
          </div>
        `
      )
      .join('');

    $('detail-modal-body').innerHTML = `
      <div class="detail-block">
        <h4>🔗 线上试玩与仓库直达</h4>
        <div class="link-strip">
          ${entry.liveUrl ? `<a class="ext-link-pill" href="${escHtml(entry.liveUrl)}" target="_blank" rel="noopener">🌐 Vercel 线上地址：${escHtml(entry.liveUrl)}</a>` : ''}
          ${entry.repoUrl ? `<a class="ext-link-pill repo" href="${escHtml(entry.repoUrl)}" target="_blank" rel="noopener">🐙 GitHub 仓库：${escHtml(entry.repoUrl)}</a>` : ''}
          <a class="ext-link-pill repo" href="${escHtml(entry.filePath)}" target="_blank" rel="noopener">📦 本轮归档快照：${escHtml(entry.fileName)}</a>
        </div>
      </div>

      <div class="detail-block">
        <h4>7 维度得分明细</h4>
        <div class="mini-bars">${scoreRows}</div>
      </div>

      <div class="detail-block">
        <h4>✨ 核心亮点与技术特色</h4>
        <ul class="detail-list">
          ${entry.highlights.map((h) => `<li>${escHtml(h)}</li>`).join('')}
        </ul>
      </div>

      <div class="detail-block">
        <h4>🕹️ 实机试玩记录（${escHtml(entry.fpsText)} · 控制台报错：${entry.consoleErrors}）</h4>
        <p style="font-size:0.88rem;color:#e2e8f0;">${escHtml(entry.playtestNotes)}</p>
      </div>

      <div class="detail-block">
        <h4>🐛 源码级 Bug 与缺陷取证（带函数名与行号）</h4>
        ${bugsHtml}
      </div>

      <div class="detail-block">
        <h4>
          <span>🚀 专属 Round 2 完整迭代提示词</span>
          <button type="button" class="btn btn-xs btn-cyan" id="btn-copy-detail-prompt">📋 一键复制完整提示词</button>
        </h4>
        <pre class="prompt-pre">${escHtml(entry.nextPrompt)}</pre>
      </div>
    `;

    $('btn-copy-detail-prompt').addEventListener('click', () => {
      copyText(entry.nextPrompt, `✅ 已复制 ${entry.agentId} 的 Round 2 完整迭代提示词！`);
    });

    $('detail-modal').classList.remove('hidden');
  }

  function closeDetailModal() {
    $('detail-modal').classList.add('hidden');
    state.activeDetailAgentId = null;
  }

  /* ==================== FULL REPORT MODAL ==================== */
  async function openReportModal() {
    const body = $('report-modal-body');
    body.innerHTML = '<div class="muted">正在加载完整横评报告...</div>';
    $('report-modal').classList.remove('hidden');

    try {
      const resp = await fetch(DATA.reportPath);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const md = await resp.text();
      body.innerHTML = `
        <div class="detail-block">
          <h4>
            <span>evaluation_report.md（完整原始报告）</span>
            <button type="button" class="btn btn-xs btn-cyan" id="btn-copy-full-md">📋 复制全文 Markdown</button>
          </h4>
          <pre class="prompt-pre" style="max-height:68vh;white-space:pre-wrap;">${escHtml(md)}</pre>
        </div>
      `;
      $('btn-copy-full-md').addEventListener('click', () => copyText(md, '✅ 已复制完整横评报告 Markdown'));
    } catch (_err) {
      // Fallback for file:// opening without HTTP server
      const round = getCurrentRound();
      const fallbackSummary = round.entries
        .map((e) => `#${e.rank} ${e.agentId} (${e.total.toFixed(2)}/100) — ${e.verdict}`)
        .join('\n\n');
      body.innerHTML = `
        <div class="evolution-placeholder">
          当前通过本地文件协议直接打开，无法异步读取 <code>../evaluation_report.md</code>；下方展示已内置的本轮完整摘要，或通过本地 HTTP 服务访问以查看完整 Markdown 原文。
        </div>
        <pre class="prompt-pre" style="max-height:58vh;">${escHtml(fallbackSummary)}</pre>
      `;
    }
  }

  /* ==================== EVOLUTION MODAL ==================== */
  function openEvolutionModal() {
    const body = $('evolution-modal-body');
    if (DATA.rounds.length < 2) {
      const r1 = DATA.rounds[0];
      const rows = [...r1.entries]
        .sort((a, b) => b.total - a.total)
        .map(
          (e) => `
            <tr>
              <td>#${e.rank}</td>
              <td><strong>${escHtml(e.agentId)}</strong></td>
              <td><span class="pill camp-pill-${e.camp}">${escHtml(e.campLabel)}</span></td>
              <td class="num"><strong>${e.total.toFixed(2)}</strong></td>
              <td class="num muted">待 Round 2 录入</td>
            </tr>
          `
        )
        .join('');

      body.innerHTML = `
        <div class="evolution-placeholder">
          <strong>当前已收录 1 轮基线数据（${escHtml(r1.label)}）。</strong><br/>
          后续完成 Round 2（v2.0）开发与评测后，只需向 <code>showcase/data/rounds.js</code> 的 <code>ARENA_DATA.rounds</code> 数组追加一条 <code>id: 'r2'</code> 对象（保持相同 <code>agentId</code>），本页将自动激活<strong>跨轮总分折线进化图</strong>与<strong>每项得分涨跌 Δ 对比表</strong>！
        </div>
        <div class="table-wrap card">
          <table class="leaderboard-table" style="min-width:560px">
            <thead>
              <tr><th>Round 1 排名</th><th>Agent</th><th>阵营</th><th class="num">Round 1 基线分</th><th class="num">Round 2 趋势</th></tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    } else {
      const firstRound = DATA.rounds[0];
      const latestRound = DATA.rounds[DATA.rounds.length - 1];
      const rows = latestRound.entries
        .map((e) => {
          const prev = firstRound.entries.find((p) => p.agentId === e.agentId);
          const delta = prev ? e.total - prev.total : 0;
          const deltaStr = delta >= 0 ? `+${delta.toFixed(2)}` : delta.toFixed(2);
          const color = delta > 0 ? '#4ade80' : delta < 0 ? '#f87171' : '#94a3b8';
          return `
            <tr>
              <td>#${e.rank}</td>
              <td><strong>${escHtml(e.agentId)}</strong></td>
              <td class="num">${prev ? prev.total.toFixed(2) : '--'}</td>
              <td class="num"><strong>${e.total.toFixed(2)}</strong></td>
              <td class="num" style="color:${color};font-weight:800">${deltaStr}</td>
            </tr>
          `;
        })
        .join('');

      body.innerHTML = `
        <div class="table-wrap card">
          <table class="leaderboard-table" style="min-width:560px">
            <thead>
              <tr>
                <th>最新排名</th>
                <th>Agent</th>
                <th class="num">${escHtml(firstRound.version)}</th>
                <th class="num">${escHtml(latestRound.version)}</th>
                <th class="num">累计变化 Δ</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    }
    $('evolution-modal').classList.remove('hidden');
  }

  function bindEvents() {
    // Filter tabs
    document.querySelectorAll('.filter-tabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.campFilter = btn.dataset.camp;
        renderLeaderboard();
        renderCards();
      });
    });

    // Sortable headers
    document.querySelectorAll('#leaderboard-table th.sortable').forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.dataset.sort;
        if (state.sortKey === key) {
          state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
        } else {
          state.sortKey = key;
          state.sortDir = key === 'rank' ? 'asc' : 'desc';
        }
        renderLeaderboard();
        renderCards();
      });
    });

    // Radar quick presets
    $('btn-radar-top3').addEventListener('click', () => {
      resetRadarToTop3();
      renderRadar();
    });
    $('btn-radar-camps').addEventListener('click', () => {
      const list = [...getCurrentRound().entries].sort((a, b) => b.total - a.total);
      const topWebgl = list.find((e) => e.camp === 'webgl');
      const topCanvas = list.find((e) => e.camp === 'canvas2d');
      state.radarIds = new Set([topWebgl?.agentId, topCanvas?.agentId].filter(Boolean));
      renderRadar();
    });
    $('btn-radar-all').addEventListener('click', () => {
      state.radarIds = new Set(getCurrentRound().entries.map((e) => e.agentId));
      renderRadar();
    });

    // Delegated card / table action buttons
    document.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const agentId = btn.dataset.agent;
      if (action === 'play') openPlayModal(agentId);
      else if (action === 'detail') openDetailModal(agentId);
      else if (action === 'copy') {
        const entry = getEntryById(agentId);
        if (entry) copyText(entry.nextPrompt, `✅ 已复制 ${entry.agentId} 的 Round 2 迭代提示词！`);
      }
    });

    // Play modal events
    $('play-switcher').addEventListener('change', (ev) => openPlayModal(ev.target.value));
    $('play-source').addEventListener('change', () => {
      if (state.activePlayAgentId) openPlayModal(state.activePlayAgentId);
    });
    $('btn-play-reload').addEventListener('click', () => {
      if (state.activePlayAgentId) openPlayModal(state.activePlayAgentId);
    });
    $('btn-play-close').addEventListener('click', closePlayModal);
    $('btn-play-inspect').addEventListener('click', () => {
      const id = state.activePlayAgentId;
      closePlayModal();
      if (id) openDetailModal(id);
    });

    // Detail modal events
    $('btn-detail-close').addEventListener('click', closeDetailModal);
    $('btn-detail-play').addEventListener('click', () => {
      const id = state.activeDetailAgentId;
      closeDetailModal();
      if (id) openPlayModal(id);
    });

    // Report & Evolution modals
    $('btn-open-report').addEventListener('click', openReportModal);
    $('btn-report-close').addEventListener('click', () => $('report-modal').classList.add('hidden'));
    $('btn-open-evolution').addEventListener('click', openEvolutionModal);
    $('btn-evolution-close').addEventListener('click', () => $('evolution-modal').classList.add('hidden'));

    // Backdrop click & Escape close
    ['play-modal', 'detail-modal', 'report-modal', 'evolution-modal'].forEach((id) => {
      $(id).addEventListener('click', (ev) => {
        if (ev.target === $(id)) {
          if (id === 'play-modal') closePlayModal();
          else $(id).classList.add('hidden');
        }
      });
    });

    window.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        if (!$('play-modal').classList.contains('hidden')) closePlayModal();
        if (!$('detail-modal').classList.contains('hidden')) closeDetailModal();
        if (!$('report-modal').classList.contains('hidden')) $('report-modal').classList.add('hidden');
        if (!$('evolution-modal').classList.contains('hidden')) $('evolution-modal').classList.add('hidden');
      }
    });
  }

  function renderAll() {
    renderHeroAndKPI();
    renderRadar();
    renderDimBars();
    renderLeaderboard();
    renderCards();
  }

  initSelectors();
  resetRadarToTop3();
  bindEvents();
  renderAll();
})();
