/* Level 10 · Phase 2 Standalone Entrypoint — The Golden Collector Network */
(function () {
  window.CH.bootPhasePage({
    phase: 2,
    name: 'Level 10 Phase 2 — The Golden Collector Network',
    nextPage: 'level10_phase3.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel10Phase2();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 3) {
        window.location.href = `level10_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.collectors || '4 / 4';
      if (el('stat-fourth')) el('stat-fourth').textContent = '4 / 4';
    },
  });
})();
