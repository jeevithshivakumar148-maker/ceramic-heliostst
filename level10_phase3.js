/* Level 10 · Phase 3 Standalone Entrypoint — The Final Bridge System */
(function () {
  window.CH.bootPhasePage({
    phase: 3,
    name: 'Level 10 Phase 3 — The Final Bridge System',
    nextPage: 'level10_phase4.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel10Phase3();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 5) {
        window.location.href = `level10_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.bridgesBuilt ? `${stats.bridgesBuilt} / 3` : '3 / 3';
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.collectors || '1 / 1';
    },
  });
})();
