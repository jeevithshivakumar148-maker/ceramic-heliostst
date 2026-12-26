/* Level 6 · Phase 6 Standalone Entrypoint — The Twin Kiln System */
(function () {
  window.CH.bootPhasePage({
    phase: 6,
    name: 'Level 6 Phase 6 — The Twin Kiln System',
    nextPage: 'level7_phase1.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel6Phase6();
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
