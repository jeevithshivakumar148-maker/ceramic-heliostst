/* Level 5 · Phase 1 Standalone Entrypoint — First Thermal Cracks */
(function () {
  window.CH.bootPhasePage({
    phase: 1,
    name: 'Level 5 Phase 1 — First Thermal Cracks',
    nextPage: 'level5_phase2.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel5Phase1();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase === 1 || targetPhase === 2) {
        window.location.href = 'level5_phase1.html?autoplay=1';
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = '5 / 5';
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.distance || '0 px';
    },
  });
})();
