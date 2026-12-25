/* Level 3 · Phase 3 Standalone Entrypoint — Stable Bridge Formation */
(function () {
  window.CH.bootPhasePage({
    phase: 3,
    name: 'Level 3 Phase 3 — Stable Bridge Formation',
    nextPage: 'level3_phase4.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel3Phase3();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 4) {
        window.location.href = `level3_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.bridges || stats.sockets || '3 / 3';
      if (el('stat-fourth')) el('stat-fourth').textContent = String(stats.jumps);
    },
  });
})();
