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
  const hudCollector = el('hud-collector');
  const collectorFill = el('hud-collector-fill');
  const collectorPct = el('hud-collector-pct');
  const progressLabel = el('hud-progress-label');
  const progressFill = el('hud-progress-fill');
  const progressMarker = el('hud-progress-marker');

  const btnP1 = el('btn-p1');
  const btnP2 = el('btn-p2');
  const btnP3 = el('btn-p3');
  const btnP4 = el('btn-p4');
  const btnP5 = el('btn-p5');
  const btnP6 = el('btn-p6');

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

      btnP1.classList.toggle('active', phase === 1);
      btnP2.classList.toggle('active', phase === 2);
      btnP3.classList.toggle('active', phase === 3);
      btnP4.classList.toggle('active', phase === 4);
      btnP5.classList.toggle('active', phase === 5);
      btnP6.classList.toggle('active', phase === 6);

      if (phase === 6) {
        hudEyebrow.textContent = 'Level 1 · Finale';
        hudTitle.textContent = 'First Ancient Kiln';
        progressLabel.textContent = 'To Ignited Kiln';
        hudSeals.classList.remove('hidden');
        hudSeals.title = 'Polarity Bridges Built';
        hudCollector.classList.remove('hidden');
      } else if (phase === 5) {
        hudEyebrow.textContent = 'Level 1 · Phase 5';
        hudTitle.textContent = 'Polarity Chasm';
        progressLabel.textContent = 'To Kiln Gate';
        hudSeals.classList.remove('hidden');
        hudSeals.title = 'Polarity Bridges Built';
        hudCollector.classList.add('hidden');
      } else if (phase === 4) {
        hudEyebrow.textContent = 'Level 1 · Phase 4';
        hudTitle.textContent = 'Polarity Sanctum';
        progressLabel.textContent = 'To Inner Gate';
        hudSeals.classList.remove('hidden');
        hudSeals.title = 'Polarity Circuits Connected';
        hudCollector.classList.add('hidden');
      } else if (phase === 3) {
        hudEyebrow.textContent = 'Level 1 · Phase 3';
        hudTitle.textContent = 'First Collector Hall';
        progressLabel.textContent = 'To Kiln Core';
        hudSeals.classList.add('hidden');
        hudCollector.classList.remove('hidden');
      } else if (phase === 2) {
        hudEyebrow.textContent = 'Level 1 · Phase 2';
        hudTitle.textContent = 'Sun Mirror Gallery';
        progressLabel.textContent = 'To Sanctuary';
        hudSeals.classList.remove('hidden');
        hudCollector.classList.add('hidden');
      } else {
        hudEyebrow.textContent = 'Level 1 · Phase 1';
        hudTitle.textContent = 'Ancient Workshop';
        progressLabel.textContent = 'To the Kiln';
        hudSeals.classList.add('hidden');
        hudCollector.classList.add('hidden');
      }
    },

    updateHUD({ phase, shards, totalShards, seals, totalSeals, collectorCharge, progress }) {
      shardCount.textContent = String(shards);
      shardTotal.textContent = String(totalShards);
      if (phase === 2 || phase === 4 || phase === 5 || phase === 6) {
        sealCount.textContent = String(seals);
        sealTotal.textContent = String(totalSeals);
      }
      if (phase === 3 || phase === 6) {
        const cp = Math.round((collectorCharge || 0) * 100);
        collectorFill.style.width = `${cp}%`;
        collectorPct.textContent = `${cp}%`;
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

    showMirrorDial(deg, label) {
      if (mirrorDialLabel) {
        mirrorDialLabel.textContent = label || 'Heliostat Mirror';
      }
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
        btnNext.textContent = 'Next: Sun Mirror';
      } else if (stats.phase === 2) {
        el('complete-eyebrow').textContent = 'Phase 2 Complete';
        el('complete-title').textContent = 'Sunlight Awakened';
        el('complete-body').textContent =
          'By rotating the bronze heliostat mirror, you bent the noon sun across the ancient ceramic seals and unsealed the doorway toward the First Solar Collector.';
        el('stat-third-label').textContent = 'Sun Seals';
        el('stat-fourth-label').textContent = 'Arc Turned';
        el('stat-jumps').textContent = stats.seals;
        el('stat-pots').textContent = `${stats.angleChanges}°`;
        btnNext.textContent = 'Next: First Collector';
      } else if (stats.phase === 3) {
        el('complete-eyebrow').textContent = 'Phase 3 Complete';
        el('complete-title').textContent = 'The First Collector Ignites';
        el('complete-body').textContent =
          'Your two-mirror sunlight relay spun the First Solar Collector to life, surging golden heat through the copper conduits and opening the way to the Polarity Sanctum.';
        el('stat-third-label').textContent = 'Collector';
        el('stat-fourth-label').textContent = 'Arc Turned';
        el('stat-jumps').textContent = '100%';
        el('stat-pots').textContent = `${stats.angleChanges}°`;
        btnNext.textContent = 'Next: Polarity Blocks';
      } else if (stats.phase === 4) {
        el('complete-eyebrow').textContent = 'Phase 4 Complete';
        el('complete-title').textContent = 'Polarity Mastered';
        el('complete-body').textContent =
          'By pairing Red Positive (+) and Blue Negative (−) glaze blocks into alternating chains, you energized the gate toward the ancient chasm.';
        el('stat-third-label').textContent = 'Circuits';
        el('stat-fourth-label').textContent = 'Bonds Forged';
        el('stat-jumps').textContent = stats.circuits;
        el('stat-pots').textContent = String(stats.bondsMade);
        btnNext.textContent = 'Next: Build Bridge';
      } else if (stats.phase === 5) {
        el('complete-eyebrow').textContent = 'Phase 5 Complete';
        el('complete-title').textContent = 'First Bridge Forged';
        el('complete-body').textContent =
          'Using opposite-polarity blocks across the ancient chasms, you crystallized stable bridges straight to the heart of the First Ancient Kiln!';
        el('stat-third-label').textContent = 'Bridges';
        el('stat-fourth-label').textContent = 'Bonds';
        el('stat-jumps').textContent = stats.bridges;
        el('stat-pots').textContent = String(stats.bondsMade);
        btnNext.textContent = 'Finale: Ignite Kiln';
      } else {
        el('complete-eyebrow').textContent = 'Level 1 Complete!';
        el('complete-title').textContent = 'The First Kiln Burns';
        el('complete-body').textContent =
          'Mirrors aligned, solar conduits surging, and polarity bridges locked across the chasm — you have awakened the First Ancient Kiln and completed all six phases of Level 1!';
        el('stat-third-label').textContent = 'Bridges';
        el('stat-fourth-label').textContent = 'Collector';
        el('stat-jumps').textContent = stats.bridges;
        el('stat-pots').textContent = '100%';
        btnNext.textContent = 'Replay from Phase 1';
      }
      el('stat-shards').textContent = stats.shards;
      el('stat-time').textContent = stats.time;
    },
  };

  const game = new window.CH.WorkshopGame(el('game-canvas'), ui);

  el('btn-start').addEventListener('click', () => game.start(1));
  el('btn-start-phase2').addEventListener('click', () => game.start(2));
  el('btn-start-phase3').addEventListener('click', () => game.start(3));
  el('btn-start-phase4').addEventListener('click', () => game.start(4));
  el('btn-start-phase5').addEventListener('click', () => game.start(5));
  el('btn-start-phase6').addEventListener('click', () => game.start(6));
  btnP1.addEventListener('click', () => game.switchPhase(1));
  btnP2.addEventListener('click', () => game.switchPhase(2));
  btnP3.addEventListener('click', () => game.switchPhase(3));
  btnP4.addEventListener('click', () => game.switchPhase(4));
  btnP5.addEventListener('click', () => game.switchPhase(5));
  btnP6.addEventListener('click', () => game.switchPhase(6));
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

  window.CH.game = game;
})();
