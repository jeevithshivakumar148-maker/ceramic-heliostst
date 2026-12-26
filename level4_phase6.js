/* Level 4 · Phase 6 Standalone Entrypoint — The Full-Day Challenge */
(function () {
  window.CH.bootPhasePage({
    phase: 6,
    name: 'Level 4 Phase 6 — The Full-Day Challenge',
    nextPage: 'level5_phase1.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel4Phase6();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 6) {
        window.location.href = `level4_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.collectors || '3 / 3';
      if (el('stat-fourth')) el('stat-fourth').textContent = `${stats.angleChanges}°`;
    },
  });
})();
