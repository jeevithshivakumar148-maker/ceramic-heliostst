/* Level 6 · Phase 4 Standalone Entrypoint — Mirror Position Management */
(function () {
  window.CH.bootPhasePage({
    phase: 4,
    name: 'Level 6 Phase 4 — Mirror Position Management',
    nextPage: 'level6_phase5.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel6Phase4();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 6) {
        window.location.href = `level6_phase${targetPhase}.html?autoplay=1`;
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
