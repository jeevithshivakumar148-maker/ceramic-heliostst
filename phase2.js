/* Phase 2 Standalone Entrypoint — Sun Mirror Gallery */
(function () {
  window.CH.bootPhasePage({
    phase: 2,
    name: 'Phase 2 — Sun Mirror Gallery',
    nextPage: 'phase3.html?autoplay=1',
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.seals;
      if (el('stat-fourth')) el('stat-fourth').textContent = stats.angleChanges + '°';
    },
  });
})();
