/* Level 9 · Phase 4 Standalone Entrypoint — The Thermal Maze */
(function () {
  window.CH.bootPhasePage({
    phase: 4,
    name: 'Level 9 Phase 4 — The Thermal Maze',
    nextPage: 'level9_phase5.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel9Phase4();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 5) {
        window.location.href = `level9_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.bridgesBuilt ? `${stats.bridgesBuilt} / 3` : '3 / 3';
      if (el('stat-fourth')) el('stat-fourth').textContent = '4 / 4';
    },
  });
})();
