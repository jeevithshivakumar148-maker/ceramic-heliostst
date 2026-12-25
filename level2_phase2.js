/* Level 2 · Phase 2 Standalone Entrypoint — The Second Reflection */
(function () {
  window.CH.bootPhasePage({
    phase: 2,
    name: 'Level 2 Phase 2 — The Second Reflection',
    nextPage: 'index.html',
    levelFactory: function () {
      return window.CH.createLevel2Phase2();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase === 1) {
        window.location.href = 'level2_phase1.html?autoplay=1';
      } else if (targetPhase === 2) {
        window.location.href = 'level2_phase2.html?autoplay=1';
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.litMirrors || '2 / 2';
      if (el('stat-fourth')) el('stat-fourth').textContent = `${stats.angleChanges}°`;
    },
  });
})();
