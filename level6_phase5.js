/* Level 6 · Phase 5 Standalone Entrypoint — Dual Collector Bridge */
(function () {
  window.CH.bootPhasePage({
    phase: 5,
    name: 'Level 6 Phase 5 — Dual Collector Bridge',
    nextPage: 'level6_phase6.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel6Phase5();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 6) {
        window.location.href = `level6_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.collectors || '2 / 2';
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.bridgesBuilt ? `${stats.bridgesBuilt} / 1` : '1 / 1';
    },
  });
})();
