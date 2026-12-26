/* Level 9 · Phase 3 Standalone Entrypoint — The Bridge Architect */
(function () {
  window.CH.bootPhasePage({
    phase: 3,
    name: 'Level 9 Phase 3 — The Bridge Architect',
    nextPage: 'level9_phase4.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel9Phase3();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 5) {
        window.location.href = `level9_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.bridgesBuilt ? `${stats.bridgesBuilt} / 4` : '4 / 4';
      if (el('stat-fourth')) el('stat-fourth').textContent = '100%';
    },
  });
})();
