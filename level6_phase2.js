/* Level 6 · Phase 2 Standalone Entrypoint — First Collector Activation */
(function () {
  window.CH.bootPhasePage({
    phase: 2,
    name: 'Level 6 Phase 2 — First Collector Activation',
    nextPage: 'level6_phase3.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel6Phase2();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 3) {
        window.location.href = `level6_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.collectors || '1 / 1';
      if (el('stat-fourth')) el('stat-fourth').textContent = `${stats.angleChanges}°`;
    },
  });
})();
