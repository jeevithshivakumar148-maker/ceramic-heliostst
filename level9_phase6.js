/* Level 9 · Phase 6 Standalone Entrypoint — The Master Kiln Trial */
(function () {
  window.CH.bootPhasePage({
    phase: 6,
    name: 'Level 9 Phase 6 — The Master Kiln Trial',
    nextPage: 'level10_phase1.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel9Phase6();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 6) {
        window.location.href = `level9_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.collectors || '3 / 3';
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.bridgesBuilt ? `${stats.bridgesBuilt} / 2` : '2 / 2';
    },
  });
})();
