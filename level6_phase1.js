/* Level 6 · Phase 1 Standalone Entrypoint — Two Collector Discovery */
(function () {
  window.CH.bootPhasePage({
    phase: 1,
    name: 'Level 6 Phase 1 — Two Collector Discovery',
    nextPage: 'level6_phase2.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel6Phase1();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase === 1 || targetPhase === 2) {
        window.location.href = 'level6_phase1.html?autoplay=1';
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
