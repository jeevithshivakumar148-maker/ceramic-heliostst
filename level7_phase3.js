/* Level 7 · Phase 3 Standalone Entrypoint — Changing Reflection Angles */
(function () {
  window.CH.bootPhasePage({
    phase: 3,
    name: 'Level 7 Phase 3 — Changing Reflection Angles',
    nextPage: 'level7_phase4.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel7Phase3();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 6) {
        window.location.href = `level7_phase${targetPhase}.html?autoplay=1`;
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = '100%';
      if (el('stat-fourth')) el('stat-fourth').textContent = `${stats.angleChanges}°`;
    },
  });
})();
