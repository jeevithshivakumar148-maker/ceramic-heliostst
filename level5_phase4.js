/* Level 5 · Phase 4 Standalone Entrypoint — Safe Bridge Construction */
(function () {
  window.CH.bootPhasePage({
    phase: 4,
    name: 'Level 5 Phase 4 — Safe Bridge Construction',
    nextPage: 'level5_phase5.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel5Phase4();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 5) {
        window.location.href = `level5_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.bridgesBuilt ? `${stats.bridgesBuilt} / 3` : '3 / 3';
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.distance || '0 px';
    },
  });
})();
