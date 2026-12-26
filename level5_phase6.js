/* Level 5 · Phase 6 Standalone Entrypoint — The Thermal Kiln Escape */
(function () {
  window.CH.bootPhasePage({
    phase: 6,
    name: 'Level 5 Phase 6 — The Thermal Kiln Escape',
    nextPage: 'level6_phase1.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel5Phase6();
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
