(function () {
  const el = (id) => document.getElementById(id);

  const hud = el('hud');
  const hudEyebrow = el('hud-eyebrow');
  const hudTitle = el('hud-title');
  const shardCount = el('shard-count');
  const shardTotal = el('shard-total');
  const hudSeals = el('hud-seals');
  const sealCount = el('seal-count');
  const sealTotal = el('seal-total');
  const progressLabel = el('hud-progress-label');
  const progressFill = el('hud-progress-fill');
  const progressMarker = el('hud-progress-marker');
  const btnPhaseSwitch = el('btn-phase-switch');

  const titleOverlay = el('title-overlay');
  const inspectOverlay = el('inspect-overlay');
  const controlsOverlay = el('controls-overlay');
  const completeOverlay = el('complete-overlay');

  const promptPill = el('prompt-pill');
  const promptKey = el('prompt-key');
  const promptText = el('prompt-text');
  const mirrorDial = el('mirror-dial');
  const mirrorAngleReadout = el('mirror-angle-readout');

  const touchControls = el('touch-controls');
  const touchInteract = el('touch-interact');
  const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  const ui = {
    syncMode(mode, phase) {
      const inPlay = mode !== 'title';
      hud.classList.toggle('hidden', !inPlay);
      hud.setAttribute('aria-hidden', String(!inPlay));

      titleOverlay.classList.toggle('hidden', mode !== 'title');
      inspectOverlay.classList.toggle('hidden', mode !== 'inspect');
      controlsOverlay.classList.toggle('hidden', mode !== 'controls');
      completeOverlay.classList.toggle('hidden', mode !== 'complete');

      if (isTouch) {
        touchControls.classList.toggle('hidden', mode !== 'playing');
      }

      if (phase === 2) {
        hudEyebrow.textContent = 'Level 1 · Phase 2';
        hudTitle.textContent = 'Sun Mirror Gallery';
        progressLabel.textContent = 'To Sanctuary';
        btnPhaseSwitch.textContent = 'Phase 1';
        hudSeals.classList.remove('hidden');
      } else {
        hudEyebrow.textContent = 'Level 1 · Phase 1';
        hudTitle.textContent = 'Ancient Workshop';
        progressLabel.textContent = 'To the Kiln';
        btnPhaseSwitch.textContent = 'Phase 2';
        hudSeals.classList.add('hidden');
      }
    },

    updateHUD({ phase, shards, totalShards, seals, totalSeals, progress }) {
      shardCount.textContent = String(shards);
      shardTotal.textContent = String(totalShards);
      if (phase === 2) {
        sealCount.textContent = String(seals);
        sealTotal.textContent = String(totalSeals);
      }
      const pct = Math.round(progress * 100);
      progressFill.style.width = `${pct}%`;
      progressMarker.style.left = `${pct}%`;
    },

    setMuted(muted) {
      el('icon-sound-on').classList.toggle('hidden', muted);
      el('icon-sound-off').classList.toggle('hidden', !muted);
    },

    showPrompt(key, text) {
      promptKey.textContent = key;
      promptText.textContent = text;
      promptPill.classList.remove('hidden');
      if (isTouch) touchInteract.classList.remove('hidden');
    },

    hidePrompt() {
      promptPill.classList.add('hidden');
      if (isTouch) touchInteract.classList.add('hidden');
    },

    showMirrorDial(deg) {
      mirrorAngleReadout.textContent = `${deg > 0 ? '+' : ''}${deg}°`;
      mirrorDial.classList.remove('hidden');
      if (isTouch) touchInteract.classList.remove('hidden');
    },

    hideMirrorDial() {
      mirrorDial.classList.add('hidden');
    },

    showInspect(tablet) {
      el('inspect-tag').textContent = tablet.tag || 'Clay Tablet';
      el('inspect-title').textContent = tablet.title || 'Workshop Note';
      el('inspect-body').textContent = tablet.body || '';
    },

    showComplete(stats) {
      const btnNext = el('btn-next-phase');
      if (stats.phase === 1) {
        el('complete-eyebrow').textContent = 'Phase 1 Complete';
        el('complete-title').textContent = 'The Ancient Kiln Awaits';
        el('complete-body').textContent =
          'You crossed the abandoned workshop and entered the kiln antechamber. Ahead lies the sunlit mirror gallery, where the first bronze heliostat waits to be turned.';
        el('stat-third-label').textContent = 'Jumps';
        el('stat-fourth-label').textContent = 'Pots Nudged';
        el('stat-jumps').textContent = String(stats.jumps);
        el('stat-pots').textContent = String(stats.pots);
        btnNext.classList.remove('hidden');
        btnNext.textContent = 'Next: Sun Mirror';
      } else {
        el('complete-eyebrow').textContent = 'Phase 2 Complete';
        el('complete-title').textContent = 'Sunlight Awakened';
        el('complete-body').textContent =
          'By rotating the bronze heliostat mirror, you bent the noon sun across the ancient ceramic seals and unsealed the Kiln Sanctuary doorway.';
        el('stat-third-label').textContent = 'Sun Seals';
        el('stat-fourth-label').textContent = 'Arc Turned';
        el('stat-jumps').textContent = stats.seals;
        el('stat-pots').textContent = `${stats.angleChanges}°`;
        btnNext.classList.remove('hidden');
        btnNext.textContent = 'Return to Phase 1';
      }
      el('stat-shards').textContent = stats.shards;
      el('stat-time').textContent = stats.time;
    },
  };

  const game = new window.CH.WorkshopGame(el('game-canvas'), ui);

  el('btn-start').addEventListener('click', () => game.start(1));
  el('btn-start-phase2').addEventListener('click', () => game.start(2));
  el('btn-phase-switch').addEventListener('click', () => game.switchPhase());
  el('btn-audio').addEventListener('click', () => game.toggleAudio());
  el('btn-restart').addEventListener('click', () => game.restartPhase());
  el('btn-controls').addEventListener('click', () => game.toggleControls());
  el('btn-close-controls').addEventListener('click', () => game.toggleControls());
  el('btn-close-inspect').addEventListener('click', () => game.closeInspect());
  el('btn-keep-exploring').addEventListener('click', () => game.keepExploring());
  el('btn-replay').addEventListener('click', () => game.restartPhase());
  el('btn-next-phase').addEventListener('click', () => game.switchPhase());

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

  // Expose handle for quick inspection in dev tools
  window.CH.game = game;
})();
