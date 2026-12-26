/* Level 7 · Phase 1 Standalone Entrypoint — Three-Mirror Assembly */
(function () {
  window.CH.bootPhasePage({
    phase: 1,
    name: 'Level 7 Phase 1 — Three-Mirror Assembly',
    nextPage: 'level7_phase2.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel7Phase1();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase === 1 || targetPhase === 2) {
        window.location.href = 'level7_phase1.html?autoplay=1';
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.collectors || '1 / 1';
      if (el('stat-fourth')) el('stat-fourth').textContent = `${stats.angleChanges}°`;
    },
  });
})();
