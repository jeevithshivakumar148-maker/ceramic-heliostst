/* Level 4 · Phase 2 Standalone Entrypoint — Changing Sun Position */
(function () {
  window.CH.bootPhasePage({
    phase: 2,
    name: 'Level 4 Phase 2 — Changing Sun Position',
    nextPage: 'level4_phase3.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel4Phase2();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 4) {
        window.location.href = `level4_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = '100%';
      if (el('stat-fourth')) el('stat-fourth').textContent = `${stats.angleChanges}°`;
    },
  });
})();
