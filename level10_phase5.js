/* Level 10 · Phase 5 Standalone Entrypoint — The Ultimate Sunlight Assembly */
(function () {
  window.CH.bootPhasePage({
    phase: 5,
    name: 'Level 10 Phase 5 — The Ultimate Sunlight Assembly',
    nextPage: 'level10_phase6.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel10Phase5();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 6) {
        window.location.href = `level10_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.collectors || '4 / 4';
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.bridgesBuilt ? `${stats.bridgesBuilt} / 2` : '2 / 2';
    },
  });
})();
