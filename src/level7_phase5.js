(function () {
  window.CH = window.CH || {};

  // Level 7 – Advanced Heliostat Chambers (Hard)
  // Phase 5 – Cracked Heliostat Platform
  //
  // Glowing thermal cracks sever the direct ground route to the elevated
  // heliostat platform (x: 1000..1260, y=316).
  //   1. Leap the intro thermal crack (l7p5-tc-intro) and climb the West
  //      stepped ascent (y=560 -> 472 -> 384 -> 316) carrying the Blue (-) block.
  //   2. Lock Blue (-) into Socket 1 (628, 272) to bond with the Fixed Red (+)
  //      anchor (1006, 272) and crystallize a 320px sky-bridge over the wide
  //      thermal crack trench (l7p5-tc-wide).
  //   3. Cross to Elevated Mirror 1 (1130, 248 -> +38.2°) and bounce beneath
  //      hanging Obstacle 1 to East Terrace Mirror 2 (1520, 388 -> -1.5°) to
  //      ignite the Heliostat Collector (1920, 220) and unseal the gate!
  window.CH.createLevel7Phase5 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l7p5-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // West Chamber Floor (x: 36..680, y=560)
      { id: 'l7p5-west-floor', x: 36, y: 560, w: 644, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l7p5-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Stepped Ascent to West Sky Pier (max step-up <= 88px!)
      { id: 'l7p5-step-1', x: 160, y: 472, w: 112, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l7p5-step-2', x: 268, y: 384, w: 144, h: 20, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l7p5-west-sky-pier', x: 420, y: 316, w: 260, h: 26, type: 'glazed', surface: 'stone', oneWay: true },

      // Wide Thermal Crack Trench (x: 680..1000, y=636)
      { id: 'l7p5-trench-floor', x: 680, y: 636, w: 320, h: 224, type: 'stone', surface: 'stone' },

      // Elevated Heliostat Platform across the 320px sky chasm (x: 1000..1260, y=316)
      { id: 'l7p5-elevated-m1', x: 1000, y: 316, w: 260, h: 26, type: 'glazed', surface: 'stone', oneWay: true },

      // East Chamber Floor & Terrace for Mirror 2 (x: 1000..2496, y=560)
      { id: 'l7p5-east-floor', x: 1000, y: 560, w: 1496, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l7p5-east-step', x: 1300, y: 508, w: 92, h: 52, type: 'stone', surface: 'stone' },
      { id: 'l7p5-m2-terrace', x: 1404, y: 456, w: 236, h: 104, type: 'glazed', surface: 'stone' },

      // Hanging Stone Obstacle blocking direct M1 -> Collector ray
      { id: 'l7p5-obs-high', x: 1500, y: 80, w: 54, h: 176, type: 'obstacle', surface: 'stone' },

      // Ceremonial East Exit Dais & Sealed Gate Lintel
      { id: 'l7p5-gate-dais', x: 2100, y: 520, w: 396, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l7p5-gate-lintel', x: 2130, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l7p5-wall-right', x: 2456, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l7p5-cracked-door',
        x: 2137,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l7p5-collector'],
        requiresAllSockets: ['l7p5-sock-1'],
      },
    ];

    const thermalCracks = [
      { id: 'l7p5-tc-intro', x: 356, y: 560, w: 96, h: 16, state: 'active' },
      { id: 'l7p5-tc-wide', x: 686, y: 636, w: 308, h: 16, state: 'active' },
      { id: 'l7p5-tc-east', x: 1730, y: 560, w: 112, h: 16, state: 'active' },
    ];

    const polarityBlocks = [
      // Blue (-) block on Step 2 (y=384)
      { id: 'l7p5-b-blue', polarity: 'neg', x: 318, y: 340, w: 44, h: 44, homeX: 318, homeY: 340, minX: 272, maxX: 668, fixed: false },
      // Red (+) decoy on West Sky Pier
      { id: 'l7p5-b-decoy', polarity: 'pos', x: 472, y: 272, w: 44, h: 44, homeX: 472, homeY: 272, minX: 424, maxX: 668, fixed: false },
      // Fixed Red (+) anchor on Elevated Heliostat Platform
      { id: 'l7p5-b-anchor', polarity: 'pos', x: 1006, y: 272, w: 44, h: 44, homeX: 1006, homeY: 272, minX: 1006, maxX: 1006, fixed: true },
    ];

    const bridgeSockets = [
      {
        id: 'l7p5-sock-1',
        x: 628,
        y: 272,
        w: 44,
        h: 44,
        expectedPolarity: 'neg',
        anchorId: 'l7p5-b-anchor',
        bridgeId: 'l7p5-br-1',
        lockedBlockId: null,
        repelActive: false,
      },
    ];

    const polarityBridges = [
      {
        id: 'l7p5-br-1',
        x: 680,
        y: 316,
        w: 320,
        h: 20,
        fromPolarity: 'neg',
        toPolarity: 'pos',
        active: false,
        progress: 0,
      },
    ];

    const mirrors = [
      {
        id: 'l7p5-m1',
        label: 'Elevated Heliostat 1',
        x: 1130,
        y: 248,
        pedestalBaseY: 316,
        radius: 44,
        angle: 0.08, // aligns at ~+38.2°
        minAngle: -0.3,
        maxAngle: 1.3,
        receivesSunlight: true,
        sourceX: 1030,
        sourceY: 96,
        incomingDir: { x: 0.550, y: 0.835 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l7p5-m2',
        label: 'East Terrace Mirror 2',
        x: 1520,
        y: 388,
        pedestalBaseY: 456,
        radius: 46,
        angle: 0.34, // aligns at ~-1.5°
        minAngle: -0.8,
        maxAngle: 0.8,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l7p5-collector',
        x: 1920,
        y: 220,
        radius: 46,
        kind: 'collector',
        label: 'Cracked Platform Collector',
        stageLabel: 'CRACKED',
        required: true,
        charge: 0,
        chargeTime: 2.0,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l7p5-cracked-door',
      },
    ];

    const conduits = [
      { id: 'l7p5-cond-bridge', triggerId: 'l7p5-sock-1', points: [{ x: 1028, y: 272 }, { x: 1028, y: 128 }, { x: 2300, y: 128 }, { x: 2300, y: 268 }] },
      { id: 'l7p5-cond-col', triggerId: 'l7p5-collector', points: [{ x: 1920, y: 268 }, { x: 1920, y: 500 }, { x: 2100, y: 500 }, { x: 2100, y: 444 }, { x: 2300, y: 444 }] },
    ];

    const shards = [
      { id: 'l7p5-s1', x: 216, y: 422, bob: 0.0 },
      { id: 'l7p5-s2', x: 540, y: 268, bob: 0.6 },
      { id: 'l7p5-s3', x: 780, y: 268, bob: 1.2 },
      { id: 'l7p5-s4', x: 900, y: 268, bob: 1.8 },
      { id: 'l7p5-s5', x: 1130, y: 178, bob: 2.4 },
      { id: 'l7p5-s6', x: 1346, y: 454, bob: 3.0 },
      { id: 'l7p5-s7', x: 1520, y: 318, bob: 3.6 },
      { id: 'l7p5-s8', x: 1786, y: 492, bob: 4.2 },
      { id: 'l7p5-s9', x: 1960, y: 514, bob: 4.8 },
      { id: 'l7p5-s10', x: 2200, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l7p5-p1', x: 288, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l7p5-p2', x: 1200, y: 316, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 316 },
      { id: 'l7p5-p3', x: 2246, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l7p5-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l7p5-cp-mid', x: 1080, y: 560, lit: false, glow: 0 },
      { id: 'l7p5-cp-east', x: 2040, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l7p5-tablet-1',
        x: 244,
        y: 560,
        tag: 'Heliostat Log · VII-5',
        title: 'Cracked Heliostat Access',
        body: 'Thermal cracks sever the ground path to the Elevated Heliostat. Carry the Blue (-) block up the West steps and lock it into the Sky Pier socket to bridge the molten chasm!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l7p5-tablet-2',
        x: 1070,
        y: 316,
        tag: 'Elevated Relay',
        title: 'Under the Hanging Stone',
        body: 'Aim Mirror 1 (+38°) down-right beneath the hanging monolith into Mirror 2, then tilt Mirror 2 (-1.5°) into the Collector!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l7p5-g-sock', x: 650, y: 214, kind: 'bridge', label: 'BRIDGE OVER CRACK (- / +)', keys: ['E'] },
      { id: 'l7p5-g-m1', x: 1130, y: 146, kind: 'mirror', label: '1. DOWN TO M2 ↘', keys: ['E', 'A/D'] },
      { id: 'l7p5-g-m2', x: 1520, y: 290, kind: 'mirror', label: '2. TO COLLECTOR ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 1030, width: 132, skew: 42, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 560, y: 124, len: 158, color: '#ff6d3b' },
      { kind: 'mosaic-panel', x: 1740, y: 214, w: 142, h: 104 },
      { kind: 'banner', x: 1960, y: 124, len: 164, color: '#52a6f5' },
      { kind: 'kiln-gate', x: 2300, y: 520 },
      { kind: 'amphora-cluster', x: 2196, y: 520 },
      { kind: 'amphora-cluster', x: 2400, y: 520 },
    ];

    const pillars = [310, 1260, 1680, 2100, 2436];

    return {
      levelIndex: 7,
      phaseIndex: 5,
      sunTheme: 'evening',
      sunWindows: [{ x: 1030, y: 96, rx: 30, ry: 20 }],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 7 · Phase 5',
      subtitle: 'Cracked Heliostat Platform',
      worldWidth: 2496,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2240, y: 360, w: 128, h: 162 },
      killY: 820,
      platforms,
      doors,
      thermalCracks,
      polarityBlocks,
      bridgeSockets,
      polarityBridges,
      mirrors,
      receptors,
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
