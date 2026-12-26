/* Level 5 · Phase 3 Standalone Entrypoint — The Wide Crack */
(function () {
  window.CH.bootPhasePage({
    phase: 3,
    name: 'Level 5 Phase 3 — The Wide Crack',
    nextPage: 'level5_phase4.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel5Phase3();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 5) {
        window.location.href = `level5_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.bridgesBuilt ? `${stats.bridgesBuilt} / 1` : '1 / 1';
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.distance || '0 px';
    },
  });
})();
