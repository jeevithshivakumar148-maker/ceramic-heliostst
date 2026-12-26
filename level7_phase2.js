/* Level 7 · Phase 2 Standalone Entrypoint — Elevated Reflection */
(function () {
  window.CH.bootPhasePage({
    phase: 2,
    name: 'Level 7 Phase 2 — Elevated Reflection',
    nextPage: 'level7_phase3.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel7Phase2();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 4) {
        window.location.href = `level7_phase${targetPhase}.html?autoplay=1`;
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
