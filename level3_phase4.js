/* Level 3 · Phase 4 Standalone Entrypoint — Multiple Gap Challenge */
(function () {
  window.CH.bootPhasePage({
    phase: 4,
    name: 'Level 3 Phase 4 — Multiple Gap Challenge',
    nextPage: 'level3_phase5.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel3Phase4();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 5) {
        window.location.href = `level3_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.bridges || stats.sockets || '4 / 4';
      if (el('stat-fourth')) el('stat-fourth').textContent = String(stats.jumps);
    },
  });
})();
