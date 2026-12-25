(function () {
  window.CH = window.CH || {};

  // Phase 4 – Discover Polarity Blocks
  // Introduces Red Positive (+) and Blue Negative (-) glazed ceramic blocks:
  //   - Opposite polarities (+ <-> -) attract softly and forge luminous energy connections!
  //   - Same polarities (+ <-> + or - <-> -) visibly spark and repel!
  //
  // Two crystal-clear discovery zones:
  //   1. West Discovery Hall (First Connection):
  //      Fixed Red (+) decoy at x=300, Pushable Red (+) at x=470, Fixed Blue (-) Anchor at x=730.
  //      Pushing left shows (+) vs (+) repulsion; pushing right snaps (+) <-> (-) into Bond 1!
  //      Bond 1 raises the central stone bridge step and powers Conduit 1!
  //   2. East Polarity Bridge (Alternating Chain: + <-> - <-> + <-> -):
  //      Fixed Red (+) Anchor at x=1220, Fixed Blue (-) Anchor at x=1780.
  //      Two pushable blocks sit between them initially SWAPPED (Red + near Red Anchor,
  //      Blue - near Blue Anchor) so the player visually discovers repulsion immediately!
  //      Swap them past each other (jump over to push from either side) to lock in:
  //        Red(+) [1220] <-> Blue(-) [~1390] <-> Red(+) [~1595] <-> Blue(-) [1780]
  //      Completing the chain powers the Kiln Polarity Gate & unseals the exit!
  //   3. Optional Upper Relic Shelf:
  //      Push a small Blue (-) block rightward toward a Fixed Red (+) wall anchor
  //      to forge a secret sky bond and reveal a golden Sun-Glaze Relic shard!
  window.CH.createLevel1Phase4 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'p4-wall-left', x: -120, y: -120, w: 156, h: 920, type: 'wall', surface: 'stone' },

      // West Discovery Hall floor
      { id: 'p4-floor-west', x: 36, y: 560, w: 860, h: 260, type: 'stone', surface: 'stone' },
      { id: 'p4-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Optional upper rack leading to the Secret Polarity Relic Shelf
      { id: 'p4-rack-1', x: 752, y: 468, w: 120, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'p4-rack-2', x: 896, y: 392, w: 148, h: 20, type: 'rack', surface: 'wood', oneWay: true },
      { id: 'p4-secret-ledge', x: 470, y: 344, w: 396, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // Central linking terrace between Discovery Hall and East Polarity Track
      { id: 'p4-mid-floor', x: 896, y: 560, w: 224, h: 260, type: 'stone', surface: 'stone' },
      // Energy-activated raised ceramic bridge that lights up after Bond 1 (convenient shortcut!)
      { id: 'p4-bond-bridge', x: 936, y: 468, w: 164, h: 20, type: 'sunbridge', surface: 'wood', oneWay: true, triggerId: 'bond-west', active: false },

      // East Polarity Chain Track (flat unobstructed stone track so sliding blocks feels silky smooth!)
      { id: 'p4-floor-east', x: 1120, y: 560, w: 1220, h: 260, type: 'stone', surface: 'stone' },
      { id: 'p4-track-inlay', x: 1210, y: 554, w: 580, h: 8, type: 'glazed', surface: 'stone' },

      // Raised ceremonial Kiln Polarity Dais & Gate
      { id: 'p4-kiln-dais', x: 1860, y: 520, w: 480, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'p4-gate-lintel', x: 1894, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'p4-wall-right', x: 2300, y: -120, w: 160, h: 940, type: 'wall', surface: 'stone' },
    ];

    // Heavy stone-and-bronze Kiln Polarity Door (opens when the East Chain connects!)
    const doors = [
      {
        id: 'polarity-gate',
        x: 1901,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        triggerId: 'bond-east',
      },
    ];

    // Polarity Blocks (x, y are top-left of block! Ground y=560 -> block height 48 => y=512)
    // Fixed anchors are bolted onto brass floor sockets; pushable blocks ride smoothly along stone!
    const polarityBlocks = [
      // --- Puzzle 1: West Discovery Hall ---
      // Left decoy Fixed Red (+) — pushing Red block left produces (+) vs (+) repulsion sparks!
      {
        id: 'p4-anchor-r1',
        x: 280,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: true,
        minX: 280,
        maxX: 280,
        vx: 0,
      },
      // Pushable Red (+) discovery block
      {
        id: 'p4-push-r1',
        x: 432,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: false,
        minX: 334,
        maxX: 648,
        vx: 0,
      },
      // Right Fixed Blue (-) anchor — snap-links with p4-push-r1 for Bond 1!
      {
        id: 'p4-anchor-b1',
        x: 706,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: true,
        minX: 706,
        maxX: 706,
        vx: 0,
      },

      // --- Optional Secret Upper Shelf Pair (y=344 - 44 = 300) ---
      {
        id: 'p4-secret-push-b',
        x: 786,
        y: 300,
        w: 44,
        h: 44,
        polarity: 'neg',
        fixed: false,
        minX: 540,
        maxX: 814,
        vx: 0,
      },
      {
        id: 'p4-secret-anchor-r',
        x: 482,
        y: 300,
        w: 44,
        h: 44,
        polarity: 'pos',
        fixed: true,
        minX: 482,
        maxX: 482,
        vx: 0,
      },

      // --- Puzzle 2: East Alternating Polarity Chain (+ <-> - <-> + <-> -) ---
      {
        id: 'p4-anchor-r2',
        x: 1196,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: true,
        minX: 1196,
        maxX: 1196,
        vx: 0,
      },
      // Initially placed near SAME-polarity anchor so players immediately witness repulsion sparks!
      {
        id: 'p4-push-r2',
        x: 1326,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: false,
        minX: 1252,
        maxX: 1696,
        vx: 0,
      },
      {
        id: 'p4-push-b2',
        x: 1598,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: false,
        minX: 1252,
        maxX: 1696,
        vx: 0,
      },
      {
        id: 'p4-anchor-b2',
        x: 1756,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: true,
        minX: 1756,
        maxX: 1756,
        vx: 0,
      },
    ];

    // Required polarity circuits (verified via BFS graph traversal over active opposite links!)
    const polarityCircuits = [
      {
        id: 'bond-west',
        label: 'First Polarity Bond',
        fromId: 'p4-push-r1',
        toId: 'p4-anchor-b1',
        required: true,
        active: false,
      },
      {
        id: 'bond-east',
        label: 'Polarity Bridge Chain',
        fromId: 'p4-anchor-r2',
        toId: 'p4-anchor-b2',
        required: true,
        active: false,
        opensDoorId: 'polarity-gate',
      },
      {
        id: 'bond-secret',
        label: 'High Glaze Bond',
        fromId: 'p4-secret-push-b',
        toId: 'p4-secret-anchor-r',
        required: false,
        active: false,
        revealsShardId: 'p4-s10',
      },
    ];

    // Energy conduit pipes lighting up as circuits lock in
    const conduits = [
      {
        id: 'p4-conduit-west',
        triggerId: 'bond-west',
        points: [
          { x: 730, y: 560 },
          { x: 730, y: 590 },
          { x: 1018, y: 590 },
          { x: 1018, y: 488 },
        ],
      },
      {
        id: 'p4-conduit-east',
        triggerId: 'bond-east',
        points: [
          { x: 1780, y: 560 },
          { x: 1780, y: 590 },
          { x: 2088, y: 590 },
          { x: 2088, y: 460 },
        ],
      },
      {
        id: 'p4-conduit-gate',
        triggerId: 'bond-east',
        points: [
          { x: 1780, y: 512 },
          { x: 1780, y: 224 },
          { x: 2088, y: 224 },
          { x: 2088, y: 312 },
        ],
      },
    ];

    // Sun-Glaze Shards guiding jumps and rewarding discovery
    const shards = [
      { id: 'p4-s1', x: 206, y: 514, bob: 0.0 },
      { id: 'p4-s2', x: 586, y: 488, bob: 0.7 },
      { id: 'p4-s3', x: 814, y: 416, bob: 1.4 },
      { id: 'p4-s4', x: 966, y: 340, bob: 2.1 },
      { id: 'p4-s5', x: 1018, y: 418, bob: 2.8 },
      { id: 'p4-s6', x: 1152, y: 514, bob: 3.4 },
      { id: 'p4-s7', x: 1408, y: 452, bob: 4.0 },
      { id: 'p4-s8', x: 1554, y: 452, bob: 4.6 },
      { id: 'p4-s9', x: 1704, y: 452, bob: 5.2 },
      // Secret golden relic shard revealed by connecting the High Glaze Bond!
      { id: 'p4-s10', x: 642, y: 294, bob: 5.8, isRelic: true, hidden: true, hiddenUntilSeal: 'bond-secret' },
    ];

    // Decorative ceramic pots safely away from sliding block tracks
    const pots = [
      { id: 'p4-p1', x: 184, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'p4-p2', x: 1066, y: 560, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'p4-p3', x: 1828, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
    ];

    const checkpoints = [
      { id: 'p4-cp-start', x: 140, y: 560, lit: true, glow: 1 },
      { id: 'p4-cp-mid', x: 1018, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'p4-tablet-intro',
        x: 222,
        y: 560,
        tag: 'Clay Tablet · V',
        title: 'Red & Blue Polarity',
        body: 'Two kinds of magnetized glaze emerge from the fired kiln: Red Positive (+) and Blue Negative (-). Push like colors together and they spark and repel. Bring opposite colors close and they forge a living energy bridge!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'p4-tablet-chain',
        x: 1142,
        y: 560,
        tag: 'Artisan Note · VI',
        title: 'Alternating Chains',
        body: 'The two bolted pillars sit too far apart to link directly, and the loose blocks beside them repel. Jump over the loose blocks to push them from either side — build an alternating +  −  +  − chain to unseal the gate!',
        prompt: 'Read Note',
      },
    ];

    const glyphs = [
      { id: 'p4-g-repel', x: 378, y: 446, kind: 'repel', label: '+ & + REPEL', keys: [] },
      { id: 'p4-g-connect', x: 590, y: 432, kind: 'connect', label: 'PUSH →  +  ↔  −  CONNECT', keys: [] },
      { id: 'p4-g-chain', x: 1496, y: 400, kind: 'connect', label: 'SWAP TO CHAIN:  + ↔ − ↔ + ↔ −', keys: [] },
    ];

    const sunbeams = [
      { x: 200, width: 150, skew: 120, alpha: 0.14 },
      { x: 640, width: 180, skew: 130, alpha: 0.15 },
      { x: 1420, width: 220, skew: 125, alpha: 0.15 },
      { x: 2060, width: 210, skew: 95, alpha: 0.22, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 372, y: 124, len: 162, color: '#b53f34' },
      { kind: 'banner', x: 730, y: 124, len: 162, color: '#2b6da8' },
      { kind: 'mosaic-panel', x: 524, y: 184, w: 136, h: 98 },
      { kind: 'banner', x: 1220, y: 124, len: 168, color: '#b53f34' },
      { kind: 'banner', x: 1780, y: 124, len: 168, color: '#2b6da8' },
      { kind: 'kiln-gate', x: 2088, y: 520 },
      { kind: 'amphora-cluster', x: 1986, y: 520 },
      { kind: 'amphora-cluster', x: 2190, y: 520 },
    ];

    const pillars = [330, 880, 1490, 1872, 2260];

    return {
      phaseIndex: 4,
      name: 'Level 1 · Phase 4',
      subtitle: 'Discover Polarity Blocks',
      worldWidth: 2340,
      worldHeight: 820,
      spawn: { x: 108, y: 512 },
      goal: { x: 2028, y: 360, w: 128, h: 162 },
      killY: 810,
      platforms,
      doors,
      polarityBlocks,
      polarityCircuits,
      conduits,
      shards,
      pots,
      checkpoints,
      tablets,
      glyphs,
      sunbeams,
      props,
      pillars,
    };
  };
})();
