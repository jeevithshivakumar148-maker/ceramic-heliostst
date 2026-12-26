/* Level 9 · Phase 2 Standalone Entrypoint — The Collector Sequence */
(function () {
  window.CH.bootPhasePage({
    phase: 2,
    name: 'Level 9 Phase 2 — The Collector Sequence',
    nextPage: 'level9_phase3.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel9Phase2();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 5) {
        window.location.href = `level9_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.collectors || '3 / 3';
      if (el('stat-fourth')) el('stat-fourth').textContent = '100%';
    },
  });
})();
