(function () {
  window.CH = window.CH || {};

  // Level 3 – Polarity Bridge Workshop
  // Phase 3 – Stable Bridge Formation (Medium)
  //
  // Activate THREE opposite-polarity chasm connections across FOUR separated platforms
  // to form one continuous, stable sky-bridge walkway to the East Sanctuary Gate!
  //   1. Bridge 1 (Gap 1: x=610->890, 280px unjumpable!):
  //      Platform 1 Socket 1 (550, 512, expects pos) <-> Platform 2 Fixed Blue (-) Anchor (902, 512)
  //      Match loose Red (+) (ignore Blue - decoy!) -> builds Bridge 1 (304px wide)!
  //      (Secret: carry spare Blue (-) up to West Shelf beside Fixed Red (+) anchor -> Relic Shard!)
  //   2. Bridge 2 (Gap 2: x=1240->1514, 274px unjumpable!):
  //      Platform 2 Socket 2 (1178, 512, expects neg) <-> Platform 3 Fixed Red (+) Anchor (1528, 512)
  //      Match loose Blue (-) (avoid Red + block!) -> builds Bridge 2 (302px wide)!
  //   3. Bridge 3 (Gap 3: x=1864->2146, 282px unjumpable!):
  //      Carry Platform 2's spare Red (+) block across Bridge 2 onto Platform 3!
  //      Platform 3 Socket 3 (1802, 512, expects pos) <-> Platform 4 Fixed Blue (-) Anchor (2160, 512)
  //      Lock Red (+) -> builds Bridge 3 (310px wide) & unseals the East Sanctuary Gate!
  window.CH.createLevel3Phase3 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l3p3-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Platform 1: West Launch Cliff
      { id: 'l3p3-plat-1', x: 36, y: 560, w: 574, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l3p3-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },
      // Optional West Secret Shelf
      { id: 'l3p3-west-rack', x: 164, y: 468, w: 122, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l3p3-west-shelf', x: 320, y: 382, w: 214, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // Platform 2: Central Polarity Isle (gap 1 = 280px unjumpable!)
      { id: 'l3p3-plat-2', x: 890, y: 560, w: 350, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l3p3-plat-2-trim', x: 960, y: 554, w: 210, h: 8, type: 'glazed', surface: 'stone' },

      // Platform 3: High-Span Terrace (gap 2 = 274px unjumpable!)
      { id: 'l3p3-plat-3', x: 1514, y: 560, w: 350, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l3p3-plat-3-trim', x: 1584, y: 554, w: 210, h: 8, type: 'glazed', surface: 'stone' },

      // Platform 4: East Sanctuary Cliff (gap 3 = 282px unjumpable!)
      { id: 'l3p3-plat-4', x: 2146, y: 560, w: 534, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l3p3-gate-dais', x: 2274, y: 520, w: 406, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l3p3-gate-lintel', x: 2300, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l3p3-wall-right', x: 2640, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    // Heavy stone-and-bronze gate opening once ALL THREE chasm bridges lock into place!
    const doors = [
      {
        id: 'l3p3-bridge-door',
        x: 2307,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllSockets: ['l3p3-sock-1', 'l3p3-sock-2', 'l3p3-sock-3'],
      },
    ];

    // Three required bridge sockets + 1 optional secret upper shelf socket
    const bridgeSockets = [
      {
        id: 'l3p3-sock-1',
        x: 550,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'pos',
        anchorId: 'l3p3-anchor-b1',
        bridgeId: 'l3p3-bridge-1',
        lockedBlockId: null,
        repelActive: false,
      },
      {
        id: 'l3p3-sock-2',
        x: 1178,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'neg',
        anchorId: 'l3p3-anchor-r2',
        bridgeId: 'l3p3-bridge-2',
        lockedBlockId: null,
        repelActive: false,
      },
      {
        id: 'l3p3-sock-3',
        x: 1802,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'pos',
        anchorId: 'l3p3-anchor-b3',
        bridgeId: 'l3p3-bridge-3',
        lockedBlockId: null,
        repelActive: false,
      },
      {
        id: 'l3p3-sock-secret',
        x: 382,
        y: 334,
        w: 48,
        h: 48,
        expectedPolarity: 'neg',
        anchorId: 'l3p3-secret-r',
        optional: true,
        revealsShardId: 'l3p3-s10',
        lockedBlockId: null,
        repelActive: false,
      },
    ];

    // THREE crystallizing energy bridges spanning the entire separated chasm hall!
    const polarityBridges = [
      {
        id: 'l3p3-bridge-1',
        x: 598,
        y: 556,
        w: 304,
        h: 22,
        fromPolarity: 'pos',
        toPolarity: 'neg',
        active: false,
        progress: 0,
        label: 'First Span',
      },
      {
        id: 'l3p3-bridge-2',
        x: 1226,
        y: 556,
        w: 302,
        h: 22,
        fromPolarity: 'neg',
        toPolarity: 'pos',
        active: false,
        progress: 0,
        label: 'Central Span',
      },
      {
        id: 'l3p3-bridge-3',
        x: 1850,
        y: 556,
        w: 310,
        h: 22,
        fromPolarity: 'pos',
        toPolarity: 'neg',
        active: false,
        progress: 0,
        label: 'Sanctuary Span',
      },
    ];

    const polarityBlocks = [
      // --- Platform 1 ---
      // Loose Blue (-) decoy (repels Socket 1, unlocks West Secret Shelf!)
      {
        id: 'l3p3-b1-decoy',
        x: 244,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: false,
        homeX: 244,
        homeY: 512,
        minX: 140,
        maxX: 558,
        vx: 0,
      },
      // Loose Red (+) #1 (correct match for Bridge 1!)
      {
        id: 'l3p3-r1',
        x: 382,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: false,
        homeX: 382,
        homeY: 512,
        minX: 140,
        maxX: 558,
        vx: 0,
      },
      // West Secret Shelf Fixed Red (+) anchor
      {
        id: 'l3p3-secret-r',
        x: 454,
        y: 334,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: true,
        minX: 454,
        maxX: 454,
        vx: 0,
      },

      // --- Platform 2 ---
      // Far Anchor for Bridge 1 (Fixed Blue -)
      {
        id: 'l3p3-anchor-b1',
        x: 902,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: true,
        minX: 902,
        maxX: 902,
        vx: 0,
      },
      // Loose Red (+) block (CARRY across Bridge 2 to solve Bridge 3 on Platform 3!)
      {
        id: 'l3p3-r3-carry',
        x: 992,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: false,
        homeX: 992,
        homeY: 512,
        minX: 956,
        maxX: 1810,
        vx: 0,
      },
      // Loose Blue (-) #2 (correct match for Bridge 2!)
      {
        id: 'l3p3-b2',
        x: 1094,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: false,
        homeX: 1094,
        homeY: 512,
        minX: 956,
        maxX: 1186,
        vx: 0,
      },

      // --- Platform 3 ---
      // Far Anchor for Bridge 2 (Fixed Red +)
      {
        id: 'l3p3-anchor-r2',
        x: 1528,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: true,
        minX: 1528,
        maxX: 1528,
        vx: 0,
      },
      // Loose Blue (-) decoy on Platform 3 (repels Socket 3!)
      {
        id: 'l3p3-b3-decoy',
        x: 1656,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: false,
        homeX: 1656,
        homeY: 512,
        minX: 1582,
        maxX: 1810,
        vx: 0,
      },

      // --- Platform 4 ---
      // Far Anchor for Bridge 3 (Fixed Blue -)
      {
        id: 'l3p3-anchor-b3',
        x: 2160,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: true,
        minX: 2160,
        maxX: 2160,
        vx: 0,
      },
    ];

    // Glowing conduits visualizing all three bridge connections feeding the Exit Gate!
    const conduits = [
      {
        id: 'l3p3-cond-1',
        triggerId: 'l3p3-sock-1',
        points: [
          { x: 902, y: 560 },
          { x: 902, y: 602 },
          { x: 2510, y: 602 },
          { x: 2510, y: 460 },
        ],
      },
      {
        id: 'l3p3-cond-2',
        triggerId: 'l3p3-sock-2',
        points: [
          { x: 1552, y: 560 },
          { x: 1552, y: 584 },
          { x: 2496, y: 584 },
          { x: 2496, y: 454 },
        ],
      },
      {
        id: 'l3p3-cond-3',
        triggerId: 'l3p3-sock-3',
        points: [
          { x: 2184, y: 512 },
          { x: 2184, y: 444 },
          { x: 2496, y: 444 },
        ],
      },
    ];

    const shards = [
      { id: 'l3p3-s1', x: 222, y: 420, bob: 0.0 },
      { id: 'l3p3-s2', x: 696, y: 502, bob: 0.6 },
      { id: 'l3p3-s3', x: 804, y: 502, bob: 1.2 },
      { id: 'l3p3-s4', x: 1068, y: 454, bob: 1.8 },
      { id: 'l3p3-s5', x: 1322, y: 502, bob: 2.4 },
      { id: 'l3p3-s6', x: 1432, y: 502, bob: 3.0 },
      { id: 'l3p3-s7', x: 1690, y: 454, bob: 3.6 },
      { id: 'l3p3-s8', x: 1948, y: 502, bob: 4.2 },
      { id: 'l3p3-s9', x: 2064, y: 502, bob: 4.8 },
      // Secret golden relic revealed by bringing spare Blue (-) up to West Shelf!
      { id: 'l3p3-s10', x: 344, y: 332, bob: 5.5, isRelic: true, hidden: true, hiddenUntilSeal: 'l3p3-sock-secret' },
    ];

    const pots = [
      { id: 'l3p3-p1', x: 170, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l3p3-p2', x: 2248, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
    ];

    const checkpoints = [
      { id: 'l3p3-cp-1', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l3p3-cp-2', x: 966, y: 560, lit: false, glow: 0 },
      { id: 'l3p3-cp-3', x: 1590, y: 560, lit: false, glow: 0 },
      { id: 'l3p3-cp-4', x: 2226, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l3p3-tablet-1',
        x: 200,
        y: 560,
        tag: 'Workshop Log · III',
        title: 'Three Alternating Spans',
        body: 'Three deep chasms separate this hall from the East Sanctuary. Read the fixed anchor color on the opposite cliff before seating each socket — Red (+) faces Blue (−), and Blue (−) faces Red (+)!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l3p3-tablet-2',
        x: 1030,
        y: 560,
        tag: 'Bridge-Wright Note',
        title: 'Carry Across the Span',
        body: 'After seating the Blue (−) block to crystallize Bridge 2, come back for the spare Red (+) block and carry it right across the newly formed energy deck to unlock Bridge 3!',
        prompt: 'Read Note',
      },
    ];

    const glyphs = [
      { id: 'l3p3-g-1', x: 550, y: 422, kind: 'connect', label: '1 · BRIDGE (+ ↔ −)', keys: ['E'] },
      { id: 'l3p3-g-2', x: 1178, y: 422, kind: 'connect', label: '2 · BRIDGE (− ↔ +)', keys: ['E'] },
      { id: 'l3p3-g-3', x: 1802, y: 422, kind: 'connect', label: '3 · CARRY + ACROSS', keys: ['E'] },
    ];

    const sunbeams = [
      { x: 180, width: 138, skew: 112, alpha: 0.13 },
      { x: 750, width: 185, skew: 124, alpha: 0.14 },
      { x: 1380, width: 185, skew: 124, alpha: 0.14 },
      { x: 2000, width: 195, skew: 120, alpha: 0.15 },
      { x: 2470, width: 230, skew: 94, alpha: 0.24, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 472, y: 124, len: 160, color: '#8f4aa8' },
      { kind: 'banner', x: 1068, y: 124, len: 162, color: '#2b6da8' },
      { kind: 'banner', x: 1690, y: 124, len: 162, color: '#b53f34' },
      { kind: 'mosaic-panel', x: 1624, y: 248, w: 134, h: 98 },
      { kind: 'kiln-gate', x: 2510, y: 520 },
      { kind: 'amphora-cluster', x: 2408, y: 520 },
      { kind: 'amphora-cluster', x: 2610, y: 520 },
    ];

    const pillars = [320, 920, 1560, 2180, 2610];

    return {
      levelIndex: 3,
      phaseIndex: 3,
      hudSealMode: 'sockets',
      name: 'Level 3 · Phase 3',
      subtitle: 'Stable Bridge Formation',
      worldWidth: 2680,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2450, y: 360, w: 128, h: 162 },
      killY: 740,
      platforms,
      doors,
      bridgeSockets,
      polarityBridges,
      polarityBlocks,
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
