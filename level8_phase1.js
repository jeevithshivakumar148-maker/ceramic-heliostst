/* Level 8 · Phase 1 Standalone Entrypoint — Connected Kiln Chambers */
(function () {
  window.CH.bootPhasePage({
    phase: 1,
    name: 'Level 8 Phase 1 — Connected Kiln Chambers',
    nextPage: 'level8_phase2.html?autoplay=1',
    levelFactory: function () {
      return window.CH.createLevel8Phase1();
    },
    onNavigate: function (targetPhase) {
      if (targetPhase === 1 || targetPhase === 2) {
        window.location.href = 'level8_phase1.html?autoplay=1';
      } else {
        window.location.href = 'index.html';
      }
    },
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.collectors || '2 / 2';
      if (el('stat-fourth')) el('stat-fourth').textContent = `${stats.angleChanges}°`;
    },
  });
})();
