/* Level 3 · Phase 6 Standalone Entrypoint — The Polarity Chamber */
(function () {
  window.CH.bootPhasePage({
    phase: 6,
    name: 'Level 3 Phase 6 — The Polarity Chamber',
    nextPage: 'level4_phase1.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel3Phase6();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 6) {
        window.location.href = `level3_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.sockets || '3 / 3';
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.collectors || '2 / 2';
    },
  });
})();
