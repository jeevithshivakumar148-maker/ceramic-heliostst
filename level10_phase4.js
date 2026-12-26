/* Level 10 · Phase 4 Standalone Entrypoint — The Last Thermal Passage */
(function () {
  window.CH.bootPhasePage({
    phase: 4,
    name: 'Level 10 Phase 4 — The Last Thermal Passage',
    nextPage: 'level10_phase5.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel10Phase4();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 6) {
        window.location.href = `level10_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.bridgesBuilt ? `${stats.bridgesBuilt} / 1` : '1 / 1';
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.collectors || '1 / 1';
    },
  });
})();
