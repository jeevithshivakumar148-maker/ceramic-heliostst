/* Level 2 · Phase 5 Standalone Entrypoint — Mirror Navigation */
(function () {
  window.CH.bootPhasePage({
    phase: 5,
    name: 'Level 2 Phase 5 — Mirror Navigation',
    nextPage: 'level2_phase6.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel2Phase5();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 6) {
        window.location.href = `level2_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.litMirrors || '3 / 3';
      if (el('stat-fourth')) el('stat-fourth').textContent = `${stats.angleChanges}°`;
    },
  });
})();
