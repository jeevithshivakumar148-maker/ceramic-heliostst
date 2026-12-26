/* Level 8 · Phase 6 Standalone Entrypoint — The Ancient Kiln Network */
(function () {
  window.CH.bootPhasePage({
    phase: 6,
    name: 'Level 8 Phase 6 — The Ancient Kiln Network',
    nextPage: 'level9_phase1.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel8Phase6();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 6) {
        window.location.href = `level8_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.collectors || '3 / 3';
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.bridgesBuilt ? `${stats.bridgesBuilt} / 3` : '3 / 3';
    },
  });
})();
