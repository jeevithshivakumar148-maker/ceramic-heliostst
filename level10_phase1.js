/* Level 10 · Phase 1 Standalone Entrypoint — Entrance to the Grand Kiln */
(function () {
  window.CH.bootPhasePage({
    phase: 1,
    name: 'Level 10 Phase 1 — Entrance to the Grand Kiln',
    nextPage: 'level10_phase2.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel10Phase1();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 4) {
        window.location.href = 'level10_phase1.html?autoplay=1';
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = '2 / 2';
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.collectors || '1 / 1';
    },
  });
})();
