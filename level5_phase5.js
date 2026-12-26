/* Level 5 · Phase 5 Standalone Entrypoint — The Heated Mirror Chamber */
(function () {
  window.CH.bootPhasePage({
    phase: 5,
    name: 'Level 5 Phase 5 — The Heated Mirror Chamber',
    nextPage: 'level5_phase6.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel5Phase5();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 6) {
        window.location.href = `level5_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.collectors || '1 / 1';
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.bridgesBuilt ? `${stats.bridgesBuilt} / 1` : '1 / 1';
    },
  });
})();
