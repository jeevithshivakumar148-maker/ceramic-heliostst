/* Phase 1 Standalone Entrypoint — Ancient Workshop */
(function () {
  window.CH.bootPhasePage({
    phase: 1,
    name: 'Phase 1 — Ancient Workshop',
    nextPage: 'phase2.html?autoplay=1',
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = String(stats.jumps);
      if (el('stat-fourth')) el('stat-fourth').textContent = String(stats.pots);
    },
  });
})();
