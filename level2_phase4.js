/* Level 2 · Phase 4 Standalone Entrypoint — Blocked Sunlight */
(function () {
  window.CH.bootPhasePage({
    phase: 4,
    name: 'Level 2 Phase 4 — Blocked Sunlight',
    nextPage: 'level2_phase5.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel2Phase4();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 5) {
        window.location.href = `level2_phase${targetPhase}.html?autoplay=1`;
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
