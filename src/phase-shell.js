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
      },
    };

    const autoPlay = new URLSearchParams(window.location.search).get('autoplay') === '1';

    const game = new window.CH.WorkshopGame(el('game-canvas'), ui, {
      initialPhase: config.phase,
      initialMode: autoPlay ? 'playing' : 'title',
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
