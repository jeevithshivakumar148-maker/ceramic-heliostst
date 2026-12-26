/* Level 5 · Phase 2 Standalone Entrypoint — Unstable Platforms */
(function () {
  window.CH.bootPhasePage({
    phase: 2,
    name: 'Level 5 Phase 2 — Unstable Platforms',
    nextPage: 'level5_phase3.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel5Phase2();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 4) {
        window.location.href = `level5_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = '6 / 6';
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.distance || '0 px';
    },
  });
})();
