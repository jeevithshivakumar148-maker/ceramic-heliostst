/* Level 4 · Phase 1 Standalone Entrypoint — Morning Sunlight */
(function () {
  window.CH.bootPhasePage({
    phase: 1,
    name: 'Level 4 Phase 1 — Morning Sunlight',
    nextPage: 'index.html',
    levelFactory: function () {
      return window.CH.createLevel4Phase1();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase === 1) {
        window.location.href = 'level4_phase1.html?autoplay=1';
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
