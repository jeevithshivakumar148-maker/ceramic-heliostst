/* Level 2 · Phase 1 Standalone Entrypoint — Multiple Mirror Mounts */
(function () {
  window.CH.bootPhasePage({
    phase: 1,
    name: 'Level 2 Phase 1 — Multiple Mirror Mounts',
    nextPage: 'level2_phase2.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel2Phase1();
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
      if (el('stat-third')) el('stat-third').textContent = stats.litMirrors || '3 / 3';
      if (el('stat-fourth')) el('stat-fourth').textContent = `${stats.angleChanges}°`;
    },
  });
})();
