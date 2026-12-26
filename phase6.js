/* Phase 6 Standalone Entrypoint — First Ancient Kiln */
(function () {
  window.CH.bootPhasePage({
    phase: 6,
    name: 'Phase 6 — First Ancient Kiln',
    nextPage: 'level2_phase1.html?autoplay=1',
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.bridges;
      if (el('stat-fourth')) el('stat-fourth').textContent = '100%';
    },
  });
})();
