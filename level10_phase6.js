/* Level 10 · Phase 6 Standalone Entrypoint — The Grand Kiln Restoration */
(function () {
  window.CH.bootPhasePage({
    phase: 6,
    name: 'Level 10 Phase 6 — The Grand Kiln Restoration',
    nextPage: 'index.html',
    levelFactory: function () {
      return window.CH.createLevel10Phase6();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 6) {
        window.location.href = `level10_phase${targetPhase}.html?autoplay=1`;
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
