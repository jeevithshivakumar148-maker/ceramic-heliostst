(function () {
  window.CH = window.CH || {};

  // Level 3 – Polarity Bridge Workshop
  // Phase 2 – Negative Block Discovery (Medium)
  //
  // Introduces Blue Negative (-) polarity blocks! The player must match THREE
  // Blue (-) blocks with corresponding Fixed Red (+) counterparts across the hall
  // (while navigating - vs - repulsion and ignoring Red (+) decoys):
  //   1. Socket 1 (West Bridge Edge, x=630, y=512, expects neg) -> matches Fixed Red (+)
  //      anchor (984, 512) across the chasm to build Bridge 1 (306px wide)!
  //      (Putting the West Cliff's Red (+) decoy in Socket 1 sparks and repels!)
  //   2. Socket 2 (Elevated Drying Deck, x=1280, y=414, expects neg) -> matches Fixed Red (+)
  //      anchor (1342, 414) on the cedar deck (y=462)!
  //   3. Socket 3 (Gate Pairing Pad, x=1810, y=512, expects neg) -> matches Fixed Red (+)
  //      anchor (1874, 512) beside the Workshop Gate!
  //   All three required sockets power blue-to-gold conduits converging on the Exit Gate.
  //
  //   Bonus Secret:
  //      Carry the West Cliff's spare Red (+) decoy up onto the West Upper Shelf (y=382)
  //      beside the Fixed Blue (-) anchor to reveal a golden Sun-Glaze Relic Shard!
  window.CH.createLevel3Phase2 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l3p2-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // West Cliff (entry, Blue + Red decoy blocks, Socket 1 bridge edge)
      { id: 'l3p2-cliff-west', x: 36, y: 560, w: 654, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l3p2-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Optional West Secret Shelf pairing spare Red (+) with Fixed Blue (-) anchor!
      { id: 'l3p2-west-rack', x: 164, y: 468, w: 122, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l3p2-west-shelf', x: 320, y: 382, w: 224, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // Central & East Workshop Floor
      { id: 'l3p2-floor-main', x: 970, y: 560, w: 1470, h: 300, type: 'stone', surface: 'stone' },

      // Elevated cedar drying deck holding Socket 2 + Fixed Red (+) mate
      { id: 'l3p2-shelf-step', x: 1054, y: 500, w: 96, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l3p2-shelf-mid', x: 1170, y: 462, w: 232, h: 22, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // Glazed push-track inlay leading to Gate Socket 3
      { id: 'l3p2-track-inlay', x: 1420, y: 554, w: 446, h: 8, type: 'glazed', surface: 'stone' },

      // Raised Ceremonial Gate Dais & Sealed Workshop Exit Gate
      { id: 'l3p2-gate-dais', x: 1960, y: 520, w: 480, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l3p2-gate-lintel', x: 1986, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l3p2-wall-right', x: 2400, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    // Heavy stone-and-bronze gate opening ONLY when all 3 Negative (-) sockets match their Red (+) mates!
    const doors = [
      {
        id: 'l3p2-workshop-door',
        x: 1993,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllSockets: ['l3p2-sock-1', 'l3p2-sock-2', 'l3p2-sock-3'],
      },
    ];

    // Three designated Negative (-) sockets (+1 optional positive secret shelf socket)
    const bridgeSockets = [
      {
        id: 'l3p2-sock-1',
        x: 630,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'neg',
        anchorId: 'l3p2-anchor-r1',
        bridgeId: 'l3p2-bridge-1',
        lockedBlockId: null,
        repelActive: false,
      },
      {
        id: 'l3p2-sock-2',
        x: 1280,
        y: 414,
        w: 48,
        h: 48,
        expectedPolarity: 'neg',
        anchorId: 'l3p2-anchor-r2',
        lockedBlockId: null,
        repelActive: false,
      },
      {
        id: 'l3p2-sock-3',
        x: 1810,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'neg',
        anchorId: 'l3p2-anchor-r3',
        lockedBlockId: null,
        repelActive: false,
      },
      {
        id: 'l3p2-sock-secret',
        x: 416,
        y: 334,
        w: 48,
        h: 48,
        expectedPolarity: 'pos',
        anchorId: 'l3p2-secret-b',
        optional: true,
        revealsShardId: 'l3p2-s10',
        lockedBlockId: null,
        repelActive: false,
      },
    ];

    // Crystallized polarity bridge spanning West Chasm once Negative Socket 1 locks!
    const polarityBridges = [
      {
        id: 'l3p2-bridge-1',
        x: 678,
        y: 556,
        w: 306,
        h: 22,
        fromPolarity: 'neg',
        toPolarity: 'pos',
        active: false,
        progress: 0,
        label: 'Negative Discovery Bridge',
      },
    ];

    const polarityBlocks = [
      // --- West Cliff ---
      // Far chasm Fixed Red (+) anchor
      {
        id: 'l3p2-anchor-r1',
        x: 984,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: true,
        minX: 984,
        maxX: 984,
        vx: 0,
      },
      // Loose Blue (-) #1 (correct match for Socket 1!)
      {
        id: 'l3p2-b1',
        x: 274,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: false,
        homeX: 274,
        homeY: 512,
        minX: 140,
        maxX: 638,
        vx: 0,
      },
      // Loose Red (+) decoy (repels Socket 1, unlocks Secret Upper Shelf!)
      {
        id: 'l3p2-r-decoy-w',
        x: 414,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: false,
        homeX: 414,
        homeY: 512,
        minX: 140,
        maxX: 638,
        vx: 0,
      },
      // Secret Upper Shelf Fixed Blue (-) anchor
      {
        id: 'l3p2-secret-b',
        x: 480,
        y: 334,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: true,
        minX: 480,
        maxX: 480,
        vx: 0,
      },

      // --- Main Workshop Floor ---
      // Two loose Blue (-) blocks (watch them repel each other when shoved close!)
      {
        id: 'l3p2-b2',
        x: 1126,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: false,
        homeX: 1126,
        homeY: 512,
        minX: 1044,
        maxX: 1818,
        vx: 0,
      },
      {
        id: 'l3p2-b3',
        x: 1384,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: false,
        homeX: 1384,
        homeY: 512,
        minX: 1044,
        maxX: 1818,
        vx: 0,
      },
      // Loose Red (+) floor decoy (repels both Sockets 2 & 3!)
      {
        id: 'l3p2-r-decoy-m',
        x: 1580,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: false,
        homeX: 1580,
        homeY: 512,
        minX: 1044,
        maxX: 1818,
        vx: 0,
      },
      // Elevated Drying Deck Fixed Red (+) mate for Socket 2
      {
        id: 'l3p2-anchor-r2',
        x: 1344,
        y: 414,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: true,
        minX: 1344,
        maxX: 1344,
        vx: 0,
      },
      // Gate Fixed Red (+) mate for Socket 3
      {
        id: 'l3p2-anchor-r3',
        x: 1874,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: true,
        minX: 1874,
        maxX: 1874,
        vx: 0,
      },
    ];

    const conduits = [
      {
        id: 'l3p2-cond-1',
        triggerId: 'l3p2-sock-1',
        points: [
          { x: 984, y: 560 },
          { x: 984, y: 594 },
          { x: 2210, y: 594 },
          { x: 2210, y: 460 },
        ],
      },
      {
        id: 'l3p2-cond-2',
        triggerId: 'l3p2-sock-2',
        points: [
          { x: 1368, y: 414 },
          { x: 1368, y: 204 },
          { x: 2210, y: 204 },
          { x: 2210, y: 270 },
        ],
      },
      {
        id: 'l3p2-cond-3',
        triggerId: 'l3p2-sock-3',
        points: [
          { x: 1898, y: 512 },
          { x: 1898, y: 454 },
          { x: 2210, y: 454 },
        ],
      },
    ];

    const shards = [
      { id: 'l3p2-s1', x: 222, y: 420, bob: 0.0 },
      { id: 'l3p2-s2', x: 528, y: 500, bob: 0.6 },
      { id: 'l3p2-s3', x: 778, y: 502, bob: 1.2 },
      { id: 'l3p2-s4', x: 886, y: 502, bob: 1.8 },
      { id: 'l3p2-s5', x: 1102, y: 446, bob: 2.4 },
      { id: 'l3p2-s6', x: 1230, y: 404, bob: 3.0 },
      { id: 'l3p2-s7', x: 1500, y: 508, bob: 3.6 },
      { id: 'l3p2-s8', x: 1690, y: 508, bob: 4.2 },
      { id: 'l3p2-s9', x: 1938, y: 508, bob: 4.8 },
      // Secret golden relic revealed by matching spare Red (+) block on West Upper Shelf!
      { id: 'l3p2-s10', x: 358, y: 332, bob: 5.5, isRelic: true, hidden: true, hiddenUntilSeal: 'l3p2-sock-secret' },
    ];

    const pots = [
      { id: 'l3p2-p1', x: 170, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l3p2-p2', x: 2074, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l3p2-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l3p2-cp-mid', x: 1036, y: 560, lit: false, glow: 0 },
      { id: 'l3p2-cp-east', x: 1936, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l3p2-tablet-1',
        x: 204,
        y: 560,
        tag: 'Workshop Log · II',
        title: 'Negative Polarity Blocks',
        body: 'Blue Negative (−) blocks carry the opposite ceramic charge. Across the workshop, Fixed Red (+) anchors wait for their matching Blue (−) mates. Push a Red (+) decoy into a Negative socket and watch it spark and repel!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l3p2-tablet-2',
        x: 1084,
        y: 560,
        tag: 'Apprentice Tip',
        title: 'Carry Over Decoys',
        body: 'Just like Red blocks, two Blue (−) blocks repel each other on contact. Press E to lift each Blue (−) block cleanly past the Red decoy — place one beside the Red anchor on the upper deck, and the other at the gate!',
        prompt: 'Read Note',
      },
    ];

    const glyphs = [
      { id: 'l3p2-g-1', x: 630, y: 422, kind: 'connect', label: '1 · MATCH − TO +', keys: ['E / →'] },
      { id: 'l3p2-g-2', x: 1304, y: 342, kind: 'connect', label: '2 · LIFT − TO DECK', keys: ['E'] },
      { id: 'l3p2-g-3', x: 1810, y: 422, kind: 'connect', label: '3 · PAIR − AT GATE', keys: ['E / →'] },
    ];

    const sunbeams = [
      { x: 180, width: 140, skew: 112, alpha: 0.13 },
      { x: 820, width: 190, skew: 124, alpha: 0.15 },
      { x: 1480, width: 190, skew: 124, alpha: 0.13 },
      { x: 2170, width: 230, skew: 94, alpha: 0.24, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 472, y: 124, len: 160, color: '#2b6da8' },
      { kind: 'banner', x: 1262, y: 124, len: 164, color: '#2b6da8' },
      { kind: 'mosaic-panel', x: 1520, y: 244, w: 138, h: 100 },
      { kind: 'banner', x: 1860, y: 124, len: 160, color: '#b53f34' },
      { kind: 'kiln-gate', x: 2210, y: 520 },
      { kind: 'amphora-cluster', x: 2108, y: 520 },
      { kind: 'amphora-cluster', x: 2314, y: 520 },
    ];

    const pillars = [320, 640, 1020, 1490, 1960, 2360];

    return {
      levelIndex: 3,
      phaseIndex: 2,
      hudSealMode: 'sockets',
      name: 'Level 3 · Phase 2',
      subtitle: 'Negative Block Discovery',
      worldWidth: 2440,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2150, y: 360, w: 128, h: 162 },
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
