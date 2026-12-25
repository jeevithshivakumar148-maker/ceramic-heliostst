/* Level 3 · Phase 1 Standalone Entrypoint — Positive Block Control */
(function () {
  window.CH.bootPhasePage({
    phase: 1,
    name: 'Level 3 Phase 1 — Positive Block Control',
    nextPage: 'level3_phase2.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel3Phase1();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase === 1 || targetPhase === 2) {
        window.location.href = `level3_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.sockets || '3 / 3';
      if (el('stat-fourth')) el('stat-fourth').textContent = String(stats.jumps);
    },
  });
})();
