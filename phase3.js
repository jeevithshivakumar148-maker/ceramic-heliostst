/* Phase 3 Standalone Entrypoint — First Collector Hall */
(function () {
  window.CH.bootPhasePage({
    phase: 3,
    name: 'Phase 3 — First Collector Hall',
    nextPage: 'phase4.html?autoplay=1',
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = '100%';
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.angleChanges + '°';
    },
  });
})();
