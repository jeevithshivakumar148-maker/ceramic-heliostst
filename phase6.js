/* Phase 6 Standalone Entrypoint — First Ancient Kiln */
(function () {
  window.CH.bootPhasePage({
    phase: 6,
    name: 'Phase 6 — First Ancient Kiln',
    nextPage: 'index.html',
    applyCompleteStats(stats, el) {
      if (el('stat-third')) el('stat-third').textContent = stats.bridges;
      if (el('stat-fourth')) el('stat-fourth').textContent = '100%';
    },
  });
})();
