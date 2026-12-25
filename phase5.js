/* Phase 5 Standalone Entrypoint — Polarity Chasm */
(function () {
  window.CH.bootPhasePage({
    phase: 5,
    name: 'Phase 5 — Polarity Chasm',
    nextPage: 'phase6.html?autoplay=1',
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.bridges;
      if (el('stat-fourth')) el('stat-fourth').textContent = String(stats.bondsMade);
    },
  });
})();
