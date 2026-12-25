/* Level 2 · Phase 3 Standalone Entrypoint — Twin Collectors */
(function () {
  window.CH.bootPhasePage({
    phase: 3,
    name: 'Level 2 Phase 3 — Twin Collectors',
    nextPage: 'level2_phase4.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel2Phase3();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 4) {
        window.location.href = `level2_phase${targetPhase}.html?autoplay=1`;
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
