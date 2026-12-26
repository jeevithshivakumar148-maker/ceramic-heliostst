/* Level 8 · Phase 2 Standalone Entrypoint — The Broken Bridge Network */
(function () {
  window.CH.bootPhasePage({
    phase: 2,
    name: 'Level 8 Phase 2 — The Broken Bridge Network',
    nextPage: 'level8_phase3.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel8Phase2();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 6) {
        window.location.href = `level8_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.bridgesBuilt ? `${stats.bridgesBuilt} / 4` : '4 / 4';
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.distance || '0 px';
    },
  });
})();
