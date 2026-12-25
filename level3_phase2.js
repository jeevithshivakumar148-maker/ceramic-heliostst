/* Level 3 · Phase 2 Standalone Entrypoint — Negative Block Discovery */
(function () {
  window.CH.bootPhasePage({
    phase: 2,
    name: 'Level 3 Phase 2 — Negative Block Discovery',
    nextPage: 'level3_phase3.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel3Phase2();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 3) {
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
