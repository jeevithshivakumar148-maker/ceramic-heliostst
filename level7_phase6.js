/* Level 7 · Phase 6 Standalone Entrypoint — The Heliostat Master Test */
(function () {
  window.CH.bootPhasePage({
    phase: 6,
    name: 'Level 7 Phase 6 — The Heliostat Master Test',
    nextPage: 'level8_phase1.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel7Phase6();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 6) {
        window.location.href = `level7_phase${targetPhase}.html?autoplay=1`;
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
