(function () {
  window.CH = window.CH || {};

  // Level 3 – Polarity Bridge Workshop
  // Phase 4 – Multiple Gap Challenge (Medium)
  //
  // FOUR sequential unjumpable gaps across FIVE elevated workshop piers!
  // Every platform carries forward the exact opposite-polarity block needed for the
  // NEXT gap — plan your carry order carefully to build one continuous 4-span route!
  //
  //   Platform 1 (36..580):
  //     - Red (+) r1 -> Socket 1 (520) <-> Fixed Blue (-) Anchor (872) => Bridge 1 (304px)
  //     - Blue (-) b-carry1 -> optional proximity circuit on West Upper Shelf (non-locking,
  //       reveals golden Relic Shard!) then CARRY across Bridge 1 to Platform 2 Socket 2!
  //   Platform 2 (858..1138):
  //     - Socket 2 (1078, expects neg) <-> Fixed Red (+) Anchor (1428) => Bridge 2 (302px)
  //     - Red (+) r-carry2 -> CARRY across Bridge 2 to Platform 3 Socket 3!
  //   Platform 3 (1414..1694):
  //     - Socket 3 (1634, expects pos) <-> Fixed Blue (-) Anchor (1984) => Bridge 3 (302px)
  //     - Blue (-) b-carry3 -> CARRY across Bridge 3 to Platform 4 Socket 4!
  //   Platform 4 (1970..2250):
  //     - Socket 4 (2190, expects neg) <-> Fixed Red (+) Anchor (2544) => Bridge 4 (306px)
  //   Platform 5 (2530..3020):
  //     - Sealed Exit Gate (opens ONLY when ALL 4 bridges stand!)
  window.CH.createLevel3Phase4 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l3p4-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Platform 1: West Launch Cliff
      { id: 'l3p4-plat-1', x: 36, y: 560, w: 544, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l3p4-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },
      // Optional West Secret Shelf (non-locking BFS proximity bond -> never wastes your carry block!)
      { id: 'l3p4-west-rack', x: 164, y: 468, w: 120, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l3p4-west-shelf', x: 316, y: 382, w: 196, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // Platform 2: Pier II (Gap 1 = 278px)
      { id: 'l3p4-plat-2', x: 858, y: 560, w: 280, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l3p4-p2-trim', x: 928, y: 554, w: 140, h: 8, type: 'glazed', surface: 'stone' },

      // Platform 3: Pier III (Gap 2 = 276px)
      { id: 'l3p4-plat-3', x: 1414, y: 560, w: 280, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l3p4-p3-trim', x: 1484, y: 554, w: 140, h: 8, type: 'glazed', surface: 'stone' },

      // Platform 4: Pier IV (Gap 3 = 276px)
      { id: 'l3p4-plat-4', x: 1970, y: 560, w: 280, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l3p4-p4-trim', x: 2040, y: 554, w: 140, h: 8, type: 'glazed', surface: 'stone' },

      // Platform 5: East Exit Sanctuary (Gap 4 = 280px)
      { id: 'l3p4-plat-5', x: 2530, y: 560, w: 500, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l3p4-gate-dais', x: 2654, y: 520, w: 376, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l3p4-gate-lintel', x: 2682, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l3p4-wall-right', x: 2990, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    // Heavy stone-and-bronze gate opening once ALL FOUR chasm bridges lock into place!
    const doors = [
      {
        id: 'l3p4-gauntlet-door',
        x: 2689,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllSockets: ['l3p4-sock-1', 'l3p4-sock-2', 'l3p4-sock-3', 'l3p4-sock-4'],
      },
    ];

    // Four alternating chasm bridge sockets (+ ↔ − ↔ + ↔ −)
    const bridgeSockets = [
      {
        id: 'l3p4-sock-1',
        x: 520,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'pos',
        anchorId: 'l3p4-anchor-b1',
        bridgeId: 'l3p4-bridge-1',
        lockedBlockId: null,
        repelActive: false,
      },
      {
        id: 'l3p4-sock-2',
        x: 1078,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'neg',
        anchorId: 'l3p4-anchor-r2',
        bridgeId: 'l3p4-bridge-2',
        lockedBlockId: null,
        repelActive: false,
      },
      {
        id: 'l3p4-sock-3',
        x: 1634,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'pos',
        anchorId: 'l3p4-anchor-b3',
        bridgeId: 'l3p4-bridge-3',
        lockedBlockId: null,
        repelActive: false,
      },
      {
        id: 'l3p4-sock-4',
        x: 2190,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'neg',
        anchorId: 'l3p4-anchor-r4',
        bridgeId: 'l3p4-bridge-4',
        lockedBlockId: null,
        repelActive: false,
      },
    ];

    const polarityBridges = [
      { id: 'l3p4-bridge-1', x: 568, y: 556, w: 304, h: 22, fromPolarity: 'pos', toPolarity: 'neg', active: false, progress: 0, label: 'Span I' },
      { id: 'l3p4-bridge-2', x: 1126, y: 556, w: 302, h: 22, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0, label: 'Span II' },
      { id: 'l3p4-bridge-3', x: 1682, y: 556, w: 302, h: 22, fromPolarity: 'pos', toPolarity: 'neg', active: false, progress: 0, label: 'Span III' },
      { id: 'l3p4-bridge-4', x: 2238, y: 556, w: 306, h: 22, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0, label: 'Span IV' },
    ];

    // Exact planned supply: every loose carry block fits the NEXT platform's socket!
    const polarityBlocks = [
      // --- Platform 1 ---
      // Optional secret shelf Fixed Red (+) anchor (non-locking BFS trigger!)
      { id: 'l3p4-secret-r', x: 438, y: 334, w: 48, h: 48, polarity: 'pos', fixed: true, minX: 438, maxX: 438, vx: 0 },
      // Loose Blue (-) carry block -> optionally ping secret shelf, then carry across Bridge 1 to Socket 2!
      { id: 'l3p4-b-carry1', x: 244, y: 512, w: 48, h: 48, polarity: 'neg', fixed: false, homeX: 244, homeY: 512, minX: 140, maxX: 1086, vx: 0 },
      // Loose Red (+) -> locks into Socket 1 to build Bridge 1!
      { id: 'l3p4-r1', x: 382, y: 512, w: 48, h: 48, polarity: 'pos', fixed: false, homeX: 382, homeY: 512, minX: 140, maxX: 528, vx: 0 },

      // --- Platform 2 ---
      { id: 'l3p4-anchor-b1', x: 872, y: 512, w: 48, h: 48, polarity: 'neg', fixed: true, minX: 872, maxX: 872, vx: 0 },
      // Loose Red (+) -> carry across Bridge 2 to Socket 3!
      { id: 'l3p4-r-carry2', x: 966, y: 512, w: 48, h: 48, polarity: 'pos', fixed: false, homeX: 966, homeY: 512, minX: 926, maxX: 1642, vx: 0 },

      // --- Platform 3 ---
      { id: 'l3p4-anchor-r2', x: 1428, y: 512, w: 48, h: 48, polarity: 'pos', fixed: true, minX: 1428, maxX: 1428, vx: 0 },
      // Loose Blue (-) -> carry across Bridge 3 to Socket 4!
      { id: 'l3p4-b-carry3', x: 1522, y: 512, w: 48, h: 48, polarity: 'neg', fixed: false, homeX: 1522, homeY: 512, minX: 1482, maxX: 2198, vx: 0 },

      // --- Platform 4 ---
      { id: 'l3p4-anchor-b3', x: 1984, y: 512, w: 48, h: 48, polarity: 'neg', fixed: true, minX: 1984, maxX: 1984, vx: 0 },

      // --- Platform 5 ---
      { id: 'l3p4-anchor-r4', x: 2544, y: 512, w: 48, h: 48, polarity: 'pos', fixed: true, minX: 2544, maxX: 2544, vx: 0 },
    ];

    // Non-locking proximity circuit for optional Secret Relic Shard (keeps carry block reusable!)
    const polarityCircuits = [
      {
        id: 'l3p4-secret-bond',
        label: 'Upper Relay Relic',
        fromId: 'l3p4-b-carry1',
        toId: 'l3p4-secret-r',
        required: false,
        active: false,
        revealsShardId: 'l3p4-s10',
      },
    ];

    const conduits = [
      {
        id: 'l3p4-cond-all',
        triggerId: 'l3p4-sock-4',
        points: [
          { x: 2568, y: 512 },
          { x: 2568, y: 444 },
          { x: 2870, y: 444 },
        ],
      },
      {
        id: 'l3p4-cond-low',
        triggerId: 'l3p4-sock-2',
        points: [
          { x: 1452, y: 560 },
          { x: 1452, y: 596 },
          { x: 2870, y: 596 },
          { x: 2870, y: 460 },
        ],
      },
    ];

    const shards = [
      { id: 'l3p4-s1', x: 220, y: 420, bob: 0.0 },
      { id: 'l3p4-s2', x: 672, y: 502, bob: 0.6 },
      { id: 'l3p4-s3', x: 774, y: 502, bob: 1.2 },
      { id: 'l3p4-s4', x: 1228, y: 502, bob: 1.8 },
      { id: 'l3p4-s5', x: 1330, y: 502, bob: 2.4 },
      { id: 'l3p4-s6', x: 1784, y: 502, bob: 3.0 },
      { id: 'l3p4-s7', x: 1886, y: 502, bob: 3.6 },
      { id: 'l3p4-s8', x: 2340, y: 502, bob: 4.2 },
      { id: 'l3p4-s9', x: 2442, y: 502, bob: 4.8 },
      // Non-consuming secret golden relic on West Upper Shelf!
      { id: 'l3p4-s10', x: 356, y: 332, bob: 5.5, isRelic: true, hidden: true, hiddenUntilSeal: 'l3p4-secret-bond' },
    ];

    const pots = [
      { id: 'l3p4-p1', x: 168, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l3p4-p2', x: 2624, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
    ];

    const checkpoints = [
      { id: 'l3p4-cp-1', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l3p4-cp-2', x: 938, y: 560, lit: false, glow: 0 },
      { id: 'l3p4-cp-3', x: 1494, y: 560, lit: false, glow: 0 },
      { id: 'l3p4-cp-4', x: 2050, y: 560, lit: false, glow: 0 },
      { id: 'l3p4-cp-5', x: 2608, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l3p4-tablet-1',
        x: 200,
        y: 560,
        tag: 'Workshop Log · IV',
        title: 'Plan Every Carry',
        body: 'Four unjumpable gaps lie ahead, and each pier supplies only ONE block — always meant for the pier AFTER it! Spend the Red (+) here for Gap 1, then carry the Blue (−) forward for Gap 2.',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l3p4-tablet-2',
        x: 988,
        y: 560,
        tag: 'Relay Note',
        title: 'Keep the Chain Moving',
        body: 'Notice how each completed bridge lets you ferry the opposite block to the next socket. Falling safely returns any carried block to its home pier so you can never get stuck!',
        prompt: 'Read Note',
      },
    ];

    const glyphs = [
      { id: 'l3p4-g-1', x: 520, y: 422, kind: 'connect', label: '1 · USE + (KEEP −!)', keys: ['E'] },
      { id: 'l3p4-g-2', x: 1078, y: 422, kind: 'connect', label: '2 · PLACE −', keys: ['E'] },
      { id: 'l3p4-g-3', x: 1634, y: 422, kind: 'connect', label: '3 · PLACE +', keys: ['E'] },
      { id: 'l3p4-g-4', x: 2190, y: 422, kind: 'connect', label: '4 · PLACE −', keys: ['E'] },
    ];

    const sunbeams = [
      { x: 180, width: 132, skew: 112, alpha: 0.13 },
      { x: 720, width: 170, skew: 120, alpha: 0.14 },
      { x: 1280, width: 170, skew: 120, alpha: 0.14 },
      { x: 1840, width: 170, skew: 120, alpha: 0.14 },
      { x: 2400, width: 180, skew: 120, alpha: 0.14 },
      { x: 2840, width: 230, skew: 94, alpha: 0.24, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 452, y: 124, len: 160, color: '#c47b2b' },
      { kind: 'banner', x: 998, y: 124, len: 160, color: '#2b6da8' },
      { kind: 'banner', x: 1554, y: 124, len: 160, color: '#b53f34' },
      { kind: 'banner', x: 2110, y: 124, len: 160, color: '#2b6da8' },
      { kind: 'kiln-gate', x: 2870, y: 520 },
      { kind: 'amphora-cluster', x: 2768, y: 520 },
      { kind: 'amphora-cluster', x: 2970, y: 520 },
    ];

    const pillars = [310, 880, 1440, 2000, 2560, 2970];

    return {
      levelIndex: 3,
      phaseIndex: 4,
      hudSealMode: 'sockets',
      name: 'Level 3 · Phase 4',
      subtitle: 'Multiple Gap Challenge',
      worldWidth: 3030,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2810, y: 360, w: 128, h: 162 },
      killY: 740,
      platforms,
      doors,
      bridgeSockets,
      polarityBridges,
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
