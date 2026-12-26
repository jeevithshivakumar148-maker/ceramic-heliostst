/* Level 4 · Phase 5 Standalone Entrypoint — Sunlight Platform Route */
(function () {
  window.CH.bootPhasePage({
    phase: 5,
    name: 'Level 4 Phase 5 — Sunlight Platform Route',
    nextPage: 'level4_phase6.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel4Phase5();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 6) {
        window.location.href = `level4_phase${targetPhase}.html?autoplay=1`;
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
