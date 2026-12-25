/* Phase 4 Standalone Entrypoint — Polarity Sanctum */
(function () {
  window.CH.bootPhasePage({
    phase: 4,
    name: 'Phase 4 — Polarity Sanctum',
    nextPage: 'phase5.html?autoplay=1',
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.circuits;
      if (el('stat-fourth')) el('stat-fourth').textContent = String(stats.bondsMade);
    },
  });
})();
