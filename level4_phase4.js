/* Level 4 · Phase 4 Standalone Entrypoint — Multiple Sun Paths */
(function () {
  window.CH.bootPhasePage({
    phase: 4,
    name: 'Level 4 Phase 4 — Multiple Sun Paths',
    nextPage: 'level4_phase5.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel4Phase4();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 6) {
        window.location.href = `level4_phase${targetPhase}.html?autoplay=1`;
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
