/* Level 8 · Phase 3 Standalone Entrypoint — The Moving Collector */
(function () {
  window.CH.bootPhasePage({
    phase: 3,
    name: 'Level 8 Phase 3 — The Moving Collector',
    nextPage: 'index.html',
    levelFactory: function () {
      return window.CH.createLevel8Phase3();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase >= 1 && targetPhase <= 3) {
        window.location.href = `level8_phase${targetPhase}.html?autoplay=1`;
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
