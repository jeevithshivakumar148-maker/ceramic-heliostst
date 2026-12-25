/* Level 2 · Phase 6 Standalone Entrypoint — The Mirror Gate */
(function () {
  window.CH.bootPhasePage({
    phase: 6,
    name: 'Level 2 Phase 6 — The Mirror Gate',
    nextPage: 'level3_phase1.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel2Phase6();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 6) {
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
