/* Level 8 · Phase 4 Standalone Entrypoint — The Thermal Network */
(function () {
  window.CH.bootPhasePage({
    phase: 4,
    name: 'Level 8 Phase 4 — The Thermal Network',
    nextPage: 'level8_phase5.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel8Phase4();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 5) {
        window.location.href = `level8_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.bridgesBuilt ? `${stats.bridgesBuilt} / 2` : '2 / 2';
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.distance || '0 px';
    },
  });
})();
