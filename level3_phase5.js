/* Level 3 · Phase 5 Standalone Entrypoint — Bridge and Sunlight */
(function () {
  window.CH.bootPhasePage({
    phase: 5,
    name: 'Level 3 Phase 5 — Bridge and Sunlight',
    nextPage: 'level3_phase6.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel3Phase5();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 6) {
        window.location.href = `level3_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.bridges || stats.sockets || '2 / 2';
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.collectors ? '100%' : String(stats.jumps);
    },
  });
})();
