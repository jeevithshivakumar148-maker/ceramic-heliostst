(function () {
  window.CH = window.CH || {};

  // Shared lightweight bootstrap used by each standalone phaseN.js file.
  // Each phase keeps its own HTML, CSS, JS config, level script, and page navigation!
  window.CH.bootPhasePage = function (config) {
    const el = (id) => document.getElementById(id);

    const hud = el('hud');
    const shardCount = el('shard-count');
    const shardTotal = el('shard-total');
    const sealCount = el('seal-count');
    const sealTotal = el('seal-total');
    const collectorFill = el('hud-collector-fill');
    const collectorPct = el('hud-collector-pct');
    const progressFill = el('hud-progress-fill');
    const progressMarker = el('hud-progress-marker');

    const titleOverlay = el('title-overlay');
    const inspectOverlay = el('inspect-overlay');
    const controlsOverlay = el('controls-overlay');
    const completeOverlay = el('complete-overlay');

    const promptPill = el('prompt-pill');
    const promptKey = el('prompt-key');
    const promptText = el('prompt-text');
    const mirrorDial = el('mirror-dial');
    const mirrorAngleReadout = el('mirror-angle-readout');
    const mirrorDialLabel = mirrorDial ? mirrorDial.querySelector('.mirror-dial-label') : null;

    const touchControls = el('touch-controls');
    const touchInteract = el('touch-interact');
    const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

    const STORAGE_KEY = 'ch_campaign_v1';
    const CAMPAIGN_ORDER = [];
    for (let p = 1; p <= 6; p++) CAMPAIGN_ORDER.push(`phase${p}.html`);
    for (let l = 2; l <= 10; l++) {
      for (let p = 1; p <= 6; p++) CAMPAIGN_ORDER.push(`level${l}_phase${p}.html`);
    }
    const LEVEL_TITLES = [
      'Level 1 · Ancient Kiln',
      'Level 2 · Mirror Chambers',
      'Level 3 · Polarity Bridge',
      'Level 4 · Moving Sun',
      'Level 5 · Thermal Crack',
      'Level 6 · Dual Collector',
      'Level 7 · Heliostat Chambers',
      'Level 8 · Cracked Kiln Network',
      'Level 9 · Master of Sun & Polarity',
      'Level 10 · The Grand Sunlit Kiln',
    ];
    const labelForHref = (href) => {
      const idx = CAMPAIGN_ORDER.indexOf(href);
      if (idx < 0) return href;
      const lvl = Math.floor(idx / 6) + 1;
      const ph = (idx % 6) + 1;
      return `Level ${lvl} · Phase ${ph}`;
    };
    const currentHref = (window.location.pathname.split('/').pop() || 'phase1.html');
    const loadProgress = () => {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
      } catch (_) {
        return {};
      }
    };
    const saveProgress = (patch) => {
      try {
        const cur = loadProgress();
        const completed = Object.assign({}, cur.completed || {}, patch.completed || {});
        const next = Object.assign({}, cur, patch, { completed });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (_) {}
    };
    const isPhaseUnlocked = (href, completedMap) => {
      const idx = CAMPAIGN_ORDER.indexOf(href);
      if (idx <= 0) return true;
      return Boolean(completedMap && completedMap[CAMPAIGN_ORDER[idx - 1]]);
    };
    const getFurthestUnlockedHref = (completedMap) => {
      let best = CAMPAIGN_ORDER[0];
      for (let i = 0; i < CAMPAIGN_ORDER.length; i++) {
        if (isPhaseUnlocked(CAMPAIGN_ORDER[i], completedMap)) {
          best = CAMPAIGN_ORDER[i];
        } else {
          break;
        }
      }
      return best;
    };

    const ui = {
      syncMode(mode) {
        const inPlay = mode !== 'title';
        if (hud) {
          hud.classList.toggle('hidden', !inPlay);
          hud.setAttribute('aria-hidden', String(!inPlay));
        }
        if (titleOverlay) titleOverlay.classList.toggle('hidden', mode !== 'title');
        if (inspectOverlay) inspectOverlay.classList.toggle('hidden', mode !== 'inspect');
        if (controlsOverlay) controlsOverlay.classList.toggle('hidden', mode !== 'controls');
        if (completeOverlay) completeOverlay.classList.toggle('hidden', mode !== 'complete');
        if (isTouch && touchControls) {
          touchControls.classList.toggle('hidden', mode !== 'playing');
        }
      },

      updateHUD(data) {
        if (shardCount) shardCount.textContent = String(data.shards);
        if (shardTotal) shardTotal.textContent = String(data.totalShards);
        if (sealCount) sealCount.textContent = String(data.seals);
        if (sealTotal) sealTotal.textContent = String(data.totalSeals);
        if (collectorFill && collectorPct) {
          const cp = Math.round((data.collectorCharge || 0) * 100);
          collectorFill.style.width = `${cp}%`;
          collectorPct.textContent = `${cp}%`;
        }
        if (progressFill && progressMarker) {
          const pct = Math.round(data.progress * 100);
          progressFill.style.width = `${pct}%`;
          progressMarker.style.left = `${pct}%`;
        }
        const sunLabel = el('hud-sun-phase');
        if (sunLabel && typeof data.sunProgress === 'number') {
          const u = data.sunProgress;
          sunLabel.textContent = u < 0.32 ? 'Dawn' : (u < 0.68 ? 'Noon' : 'Dusk');
        }
      },

      setMuted(muted) {
        const on = el('icon-sound-on');
        const off = el('icon-sound-off');
        if (on) on.classList.toggle('hidden', muted);
        if (off) off.classList.toggle('hidden', !muted);
      },

      showPrompt(key, text) {
        if (!promptPill) return;
        promptKey.textContent = key;
        promptText.textContent = text;
        promptPill.classList.remove('hidden');
        if (isTouch && touchInteract) touchInteract.classList.remove('hidden');
      },

      hidePrompt() {
        if (!promptPill) return;
        promptPill.classList.add('hidden');
        if (isTouch && touchInteract) touchInteract.classList.add('hidden');
      },

      showMirrorDial(deg, label, railHint) {
        if (!mirrorDial) return;
        if (mirrorDialLabel) mirrorDialLabel.textContent = label || 'Heliostat Mirror';
        if (mirrorAngleReadout) mirrorAngleReadout.textContent = `${deg > 0 ? '+' : ''}${deg}°`;
        const hints = mirrorDial.querySelector('.mirror-dial-hints');
        if (hints) {
          hints.innerHTML = railHint
            ? `<span><kbd>A</kbd><kbd>D</kbd> Rotate</span><span><kbd>W</kbd><kbd>S</kbd> ${railHint.replace('W/S ', '')}</span><span><kbd>E</kbd> Release</span>`
            : '<span><kbd>A</kbd><kbd>D</kbd> / <kbd>←</kbd><kbd>→</kbd> Rotate</span><span>or Drag</span><span><kbd>E</kbd> Release</span>';
        }
        mirrorDial.classList.remove('hidden');
        if (isTouch && touchInteract) touchInteract.classList.remove('hidden');
      },

      hideMirrorDial() {
        if (mirrorDial) mirrorDial.classList.add('hidden');
      },

      showInspect(tablet) {
        if (el('inspect-tag')) el('inspect-tag').textContent = tablet.tag || 'Clay Tablet';
        if (el('inspect-title')) el('inspect-title').textContent = tablet.title || 'Workshop Note';
        if (el('inspect-body')) el('inspect-body').textContent = tablet.body || '';
      },

      showComplete(stats) {
        if (el('stat-shards')) el('stat-shards').textContent = stats.shards;
        if (el('stat-time')) el('stat-time').textContent = stats.time;
        if (typeof config.applyCompleteStats === 'function') {
          config.applyCompleteStats(stats, el);
        }
        const donePatch = { completed: { [currentHref]: true } };
        if (config.nextPage && config.nextPage !== 'index.html') {
          donePatch.lastPage = config.nextPage.split('?')[0];
          donePatch.lastLabel = (el('btn-next-phase') && el('btn-next-phase').textContent) || 'Continue Adventure';
        }
        saveProgress(donePatch);
        refreshTabLocks(loadProgress().completed || {});
      },
    };

    const progressData = loadProgress();
    const completedMap = progressData.completed || {};
    const unlockedNow = isPhaseUnlocked(currentHref, completedMap);

    // Sync HUD phase-tabs lock state
    const refreshTabLocks = (comp) => {
      document.querySelectorAll('.phase-tabs .phase-tab[href]').forEach((tab) => {
        const href = (tab.getAttribute('href') || '').split('?')[0];
        const ok = isPhaseUnlocked(href, comp);
        tab.classList.toggle('locked', !ok);
        if (!ok) {
          tab.setAttribute('aria-disabled', 'true');
          tab.title = `Level Locked — Complete previous phase to unlock`;
          if (!tab.dataset.lockBound) {
            tab.dataset.lockBound = '1';
            tab.addEventListener('click', (e) => {
              const latest = loadProgress().completed || {};
              if (!isPhaseUnlocked(href, latest)) {
                e.preventDefault();
                showLockToast(`Level Locked — Complete previous phase first`);
              }
            });
          }
        } else {
          tab.removeAttribute('aria-disabled');
        }
      });
    };

    const showLockToast = (msg) => {
      if (!promptPill || !promptText || !promptKey) return;
      promptKey.textContent = '🔒';
      promptText.textContent = msg;
      promptPill.classList.remove('hidden');
      clearTimeout(showLockToast._t);
      showLockToast._t = setTimeout(() => {
        promptPill.classList.add('hidden');
      }, 2200);
    };

    refreshTabLocks(completedMap);

    // Build in-game Levels (1..10) Modal replacing the front hub interface
    const buildLevelsModal = () => {
      const shell = el('game-shell') || document.body;
      const overlay = document.createElement('section');
      overlay.id = 'ch-levels-overlay';
      overlay.className = 'overlay modal-overlay hidden';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.innerHTML = `
        <div class="ceramic-panel ch-levels-panel">
          <p class="panel-eyebrow">Campaign Progression · Levels 1–10</p>
          <h2 class="panel-title">Select Unlocked Level &amp; Phase</h2>
          <div id="ch-levels-list" class="ch-levels-list"></div>
          <div class="panel-actions">
            <button id="ch-close-levels" class="btn-secondary" type="button">Resume Game</button>
          </div>
        </div>
      `;
      shell.appendChild(overlay);
      const list = overlay.querySelector('#ch-levels-list');
      const renderLevels = () => {
        const comp = loadProgress().completed || {};
        list.innerHTML = '';
        for (let l = 1; l <= 10; l++) {
          const firstHref = l === 1 ? 'phase1.html' : `level${l}_phase1.html`;
          const levelUnlocked = isPhaseUnlocked(firstHref, comp);
          const row = document.createElement('div');
          row.className = 'ch-level-row' + (levelUnlocked ? '' : ' is-locked');
          const head = document.createElement('div');
          head.className = 'ch-level-head';
          head.innerHTML = `<span class="ch-level-name">${LEVEL_TITLES[l - 1]}</span>` +
            (levelUnlocked
              ? `<span class="ch-level-status unlocked">Unlocked</span>`
              : `<span class="ch-level-status locked">🔒 Level Locked</span>`);
          row.appendChild(head);
          const pills = document.createElement('div');
          pills.className = 'ch-level-phases';
          for (let p = 1; p <= 6; p++) {
            const href = l === 1 ? `phase${p}.html` : `level${l}_phase${p}.html`;
            const done = Boolean(comp[href]);
            const ok = isPhaseUnlocked(href, comp);
            const isCur = href === currentHref;
            const node = document.createElement(ok ? 'a' : 'span');
            node.className = 'ch-phase-pill' + (done ? ' is-done' : '') + (ok ? ' is-open' : ' is-locked') + (isCur ? ' is-current' : '');
            if (ok) {
              node.href = `${href}?autoplay=1`;
              node.textContent = done ? `P${p} ✓` : `P${p}`;
            } else {
              node.textContent = `🔒 P${p}`;
              node.title = 'Level Locked — Complete previous phase to unlock';
            }
            pills.appendChild(node);
          }
          row.appendChild(pills);
          list.appendChild(row);
        }
      };
      overlay.querySelector('#ch-close-levels').addEventListener('click', () => {
        overlay.classList.add('hidden');
      });
      return { overlay, renderLevels };
    };

    const levelsModal = buildLevelsModal();
    document.querySelectorAll('.hub-back-btn').forEach((btn) => {
      btn.textContent = 'Levels 1–10';
      btn.title = 'View Levels 1–10 & Lock Status';
      btn.setAttribute('href', '#levels');
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        levelsModal.renderLevels();
        levelsModal.overlay.classList.remove('hidden');
      });
    });

    // If the user navigated directly to a locked level/phase, show Level Locked overlay
    if (!unlockedNow) {
      const idx = CAMPAIGN_ORDER.indexOf(currentHref);
      const prevLabel = idx > 0 ? labelForHref(CAMPAIGN_ORDER[idx - 1]) : 'Level 1 · Phase 1';
      const curLabel = labelForHref(currentHref);
      const resumeHref = getFurthestUnlockedHref(completedMap);
      const shell = el('game-shell') || document.body;
      const lockOverlay = document.createElement('section');
      lockOverlay.id = 'ch-locked-overlay';
      lockOverlay.className = 'overlay modal-overlay';
      lockOverlay.setAttribute('role', 'dialog');
      lockOverlay.setAttribute('aria-modal', 'true');
      lockOverlay.innerHTML = `
        <div class="ceramic-panel ch-locked-panel">
          <p class="panel-eyebrow">🔒 Level Locked</p>
          <h2 class="panel-title">${curLabel} is Locked</h2>
          <p class="panel-body">Complete <strong>${prevLabel}</strong> first to unlock ${curLabel}.</p>
          <div class="panel-actions">
            <button id="ch-btn-view-levels" class="btn-secondary" type="button">Levels 1–10</button>
            <a class="btn-primary" href="${resumeHref}?autoplay=1">Play ${labelForHref(resumeHref)}</a>
          </div>
        </div>
      `;
      shell.appendChild(lockOverlay);
      lockOverlay.querySelector('#ch-btn-view-levels').addEventListener('click', () => {
        levelsModal.renderLevels();
        levelsModal.overlay.classList.remove('hidden');
      });
    }

    const autoPlay = new URLSearchParams(window.location.search).get('autoplay') === '1';

    const game = new window.CH.WorkshopGame(el('game-canvas'), ui, {
      initialPhase: config.phase,
      initialMode: !unlockedNow ? 'title' : (autoPlay || currentHref === 'phase1.html' ? 'playing' : 'title'),
      levelFactory: config.levelFactory,
      onNavigate: config.onNavigate || function (targetPhase) {
        window.location.href = `phase${targetPhase}.html?autoplay=1`;
      },
    });

    const onClick = (id, fn) => {
      const node = el(id);
      if (node) node.addEventListener('click', fn);
    };

    onClick('btn-start', () => game.start(config.phase));
    onClick('btn-audio', () => game.toggleAudio());
    onClick('btn-restart', () => game.restartPhase());
    onClick('btn-controls', () => game.toggleControls());
    onClick('btn-close-controls', () => game.toggleControls());
    onClick('btn-close-inspect', () => game.closeInspect());
    onClick('btn-keep-exploring', () => game.keepExploring());
    onClick('btn-replay', () => game.restartPhase());
    onClick('btn-next-phase', () => {
      window.location.href = config.nextPage;
    });

    saveProgress({ lastPage: currentHref, lastLabel: config.name || currentHref });

    // Unlock Web Audio cleanly on first interaction when entering via ?autoplay=1
    if (autoPlay && game.audio && typeof game.audio._ensureCtx === 'function') {
      const unlockAudio = () => {
        try { game.audio._ensureCtx(); } catch (_) {}
        window.removeEventListener('keydown', unlockAudio);
        window.removeEventListener('pointerdown', unlockAudio);
      };
      window.addEventListener('keydown', unlockAudio, { once: true });
      window.addEventListener('pointerdown', unlockAudio, { once: true });
    }

    // Allow pressing Enter on the completion overlay to advance seamlessly
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && completeOverlay && !completeOverlay.classList.contains('hidden')) {
        e.preventDefault();
        window.location.href = config.nextPage;
      }
    });

    // Touch bindings
    const bindTouch = (id, action) => {
      const btn = el(id);
      if (!btn) return;
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        game.handleTouchButton(action, true);
      });
      const release = (e) => {
        e.preventDefault();
        game.handleTouchButton(action, false);
      };
      btn.addEventListener('pointerup', release);
      btn.addEventListener('pointercancel', release);
      btn.addEventListener('pointerleave', release);
    };
    bindTouch('touch-left', 'left');
    bindTouch('touch-right', 'right');
    bindTouch('touch-jump', 'jump');
    bindTouch('touch-interact', 'interact');

    window.CH.game = game;
    return game;
  };
})();
