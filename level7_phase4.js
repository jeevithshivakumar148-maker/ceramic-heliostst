/* Level 7 · Phase 4 Standalone Entrypoint — Multiple Sunlight Routes */
(function () {
  window.CH.bootPhasePage({
    phase: 4,
    name: 'Level 7 Phase 4 — Multiple Sunlight Routes',
    nextPage: 'level7_phase5.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel7Phase4();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 5) {
        window.location.href = `level7_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.collectors || '2 / 2';
      if (el('stat-fourth')) el('stat-fourth').textContent = `${stats.angleChanges}°`;
    },
  });
})();
