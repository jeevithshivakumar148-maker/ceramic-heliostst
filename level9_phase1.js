/* Level 9 · Phase 1 Standalone Entrypoint — Master Mirror Alignment */
(function () {
  window.CH.bootPhasePage({
    phase: 1,
    name: 'Level 9 Phase 1 — Master Mirror Alignment',
    nextPage: 'level9_phase2.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel9Phase1();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 5) {
        window.location.href = 'level9_phase1.html?autoplay=1';
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = '5 / 5';
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.collectors || '1 / 1';
    },
  });
})();
