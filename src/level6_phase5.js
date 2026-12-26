(function () {
  window.CH = window.CH || {};

  // Level 6 – Dual Collector Challenge (Hard)
  // Phase 5 – Dual Collector Bridge
  //
  // Combines lower-hall optics, high-altitude polarity bridge construction, and
  // an elevated mirror relay:
  //   1. Align Lower Mirror 1 (500, 444 -> +24.5°) to ignite Collector 1 (920, 260).
  //   2. Climb the stepped ascent (y=560 -> 472 -> 384 -> 316) carrying the Blue (-)
  //      polarity block from y=384 onto West Sky Pier (740..980, y=316).
  //   3. Lock Blue (-) into Socket 1 (928, 272) to bond with the Fixed Red (+)
  //      anchor (1286, 272) and crystallize a 300px Sky Bridge (x: 980..1280).
  //   4. Cross to Elevated Mirror 2 (1400, 248 -> +36.6°) -> East Terrace Mirror 3
  //      (1780, 360 -> -2.4°) to ignite Collector 2 (2140, 220) and unseal the gate!
  window.CH.createLevel6Phase5 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l6p5-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Continuous main gallery floor
      { id: 'l6p5-floor-main', x: 36, y: 560, w: 2660, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l6p5-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Lower Mirror 1 Dais (x: 500)
      { id: 'l6p5-m1-step-l', x: 368, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l6p5-m1-dais', x: 426, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l6p5-m1-step-r', x: 574, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Stepped Ascent to the West Sky Pier (max step-up <= 88px!)
      { id: 'l6p5-sky-step-1', x: 360, y: 472, w: 112, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l6p5-sky-step-2', x: 536, y: 384, w: 170, h: 20, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l6p5-west-sky-pier', x: 740, y: 316, w: 240, h: 26, type: 'glazed', surface: 'stone', oneWay: true },

      // Elevated Mirror Pier on far side of 300px Sky Chasm (x: 1280..1520, y=316)
      { id: 'l6p5-elevated-m2', x: 1280, y: 316, w: 240, h: 26, type: 'glazed', surface: 'stone', oneWay: true },

      // East Terrace holding Mirror 3 (y=428)
      { id: 'l6p5-east-step', x: 1556, y: 492, w: 96, h: 68, type: 'stone', surface: 'stone' },
      { id: 'l6p5-m3-terrace', x: 1652, y: 428, w: 256, h: 132, type: 'glazed', surface: 'stone' },

      // Hanging Stone Obstacle blocking direct M2 -> Collector 2
      { id: 'l6p5-obs-high', x: 1754, y: 80, w: 52, h: 160, type: 'obstacle', surface: 'stone' },

      // Ceremonial East Exit Dais & Sealed Gate Lintel
      { id: 'l6p5-gate-dais', x: 2320, y: 520, w: 376, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l6p5-gate-lintel', x: 2350, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l6p5-wall-right', x: 2656, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l6p5-dual-door',
        x: 2357,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l6p5-col-1', 'l6p5-col-2'],
        requiresAllSockets: ['l6p5-sock-1'],
      },
    ];

    const polarityBlocks = [
      // Blue (-) block on Step 2 terrace (y=384)
      { id: 'l6p5-b-blue', polarity: 'neg', x: 604, y: 340, w: 44, h: 44, homeX: 604, homeY: 340, minX: 540, maxX: 970, fixed: false },
      // Red (+) decoy on West Sky Pier
      { id: 'l6p5-b-decoy', polarity: 'pos', x: 786, y: 272, w: 44, h: 44, homeX: 786, homeY: 272, minX: 744, maxX: 970, fixed: false },
      // Fixed Red (+) anchor on Elevated Mirror Pier
      { id: 'l6p5-b-anchor', polarity: 'pos', x: 1286, y: 272, w: 44, h: 44, homeX: 1286, homeY: 272, minX: 1286, maxX: 1286, fixed: true },
    ];

    const bridgeSockets = [
      { id: 'l6p5-sock-1', x: 928, y: 272, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l6p5-b-anchor', bridgeId: 'l6p5-br-1', lockedBlockId: null, repelActive: false },
    ];

    const polarityBridges = [
      { id: 'l6p5-br-1', x: 980, y: 316, w: 300, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
    ];

    const mirrors = [
      {
        id: 'l6p5-m1',
        label: 'Lower Hall Mirror',
        x: 500,
        y: 444,
        pedestalBaseY: 512,
        radius: 44,
        angle: -0.05, // aligns at ~+24.5°
        minAngle: -0.5,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 400,
        sourceY: 124,
        incomingDir: { x: 0.298, y: 0.954 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l6p5-m2',
        label: 'Elevated Bridge Mirror',
        x: 1400,
        y: 248,
        pedestalBaseY: 316,
        radius: 44,
        angle: 0.08, // aligns at ~+36.6°
        minAngle: -0.3,
        maxAngle: 1.3,
        receivesSunlight: true,
        sourceX: 1300,
        sourceY: 96,
        incomingDir: { x: 0.550, y: 0.835 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l6p5-m3',
        label: 'East Terrace Mirror',
        x: 1780,
        y: 360,
        pedestalBaseY: 428,
        radius: 46,
        angle: 0.34, // aligns at ~-2.4°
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
        id: 'l6p5-col-1',
        x: 920,
        y: 260,
        radius: 42,
        kind: 'collector',
        label: 'First Collector',
        stageLabel: 'COL 1',
        required: true,
        charge: 0,
        chargeTime: 1.8,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l6p5-dual-door',
      },
      {
        id: 'l6p5-col-2',
        x: 2140,
        y: 220,
        radius: 44,
        kind: 'collector',
        label: 'Second Collector',
        stageLabel: 'COL 2',
        required: true,
        charge: 0,
        chargeTime: 1.8,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l6p5-dual-door',
      },
    ];

    const conduits = [
      {
        id: 'l6p5-cond-1',
        triggerId: 'l6p5-col-1',
        points: [
          { x: 920, y: 214 },
          { x: 920, y: 132 },
          { x: 2510, y: 132 },
          { x: 2510, y: 268 },
        ],
      },
      {
        id: 'l6p5-cond-2',
        triggerId: 'l6p5-col-2',
        points: [
          { x: 2140, y: 268 },
          { x: 2140, y: 500 },
          { x: 2320, y: 500 },
          { x: 2320, y: 444 },
          { x: 2510, y: 444 },
        ],
      },
    ];

    const shards = [
      { id: 'l6p5-s1', x: 210, y: 514, bob: 0.0 },
      { id: 'l6p5-s2', x: 416, y: 422, bob: 0.6 },
      { id: 'l6p5-s3', x: 500, y: 374, bob: 1.2 },
      { id: 'l6p5-s4', x: 860, y: 268, bob: 1.8 },
      { id: 'l6p5-s5', x: 1130, y: 268, bob: 2.4 },
      { id: 'l6p5-s6', x: 1400, y: 178, bob: 3.0 },
      { id: 'l6p5-s7', x: 1604, y: 442, bob: 3.6 },
      { id: 'l6p5-s8', x: 1780, y: 290, bob: 4.2 },
      { id: 'l6p5-s9', x: 2140, y: 514, bob: 4.8 },
      { id: 'l6p5-s10', x: 2420, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l6p5-p1', x: 288, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l6p5-p2', x: 1480, y: 316, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 316 },
      { id: 'l6p5-p3', x: 2466, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l6p5-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l6p5-cp-mid', x: 1220, y: 560, lit: false, glow: 0 },
      { id: 'l6p5-cp-east', x: 2240, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l6p5-tablet-1',
        x: 244,
        y: 560,
        tag: 'Dual Collector Log · V',
        title: 'Bridge to the Skyway',
        body: 'Activate Collector 1 from the lower hall, then climb the stepped ascent carrying the Blue (-) block to build a sky-bridge across to the Elevated Mirror Pier!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l6p5-tablet-2',
        x: 1340,
        y: 316,
        tag: 'Elevated Relay',
        title: 'Second Collector Route',
        body: 'Bounce the skyway beam down-right from Mirror 2 to Mirror 3 beneath the hanging stone obstacle, then upward into Collector 2!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l6p5-g-m1', x: 500, y: 340, kind: 'mirror', label: '1. IGNITE COL 1 →', keys: ['E', 'A/D'] },
      { id: 'l6p5-g-sock', x: 950, y: 214, kind: 'bridge', label: 'BUILD SKY BRIDGE (- / +)', keys: ['E'] },
      { id: 'l6p5-g-m2', x: 1400, y: 146, kind: 'mirror', label: '2. DOWN TO M3 ↘', keys: ['E', 'A/D'] },
      { id: 'l6p5-g-m3', x: 1780, y: 266, kind: 'mirror', label: '3. UP TO COL 2 ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 400, width: 136, skew: 34, alpha: 0.1, warm: true },
      { x: 1300, width: 130, skew: 44, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 320, y: 124, len: 158, color: '#3b8ad4' },
      { kind: 'mosaic-panel', x: 1080, y: 400, w: 138, h: 102 },
      { kind: 'banner', x: 2000, y: 124, len: 164, color: '#3ec7b0' },
      { kind: 'kiln-gate', x: 2510, y: 520 },
      { kind: 'amphora-cluster', x: 2408, y: 520 },
      { kind: 'amphora-cluster', x: 2612, y: 520 },
    ];

    const pillars = [310, 680, 1220, 1540, 2000, 2320, 2636];

    return {
      levelIndex: 6,
      phaseIndex: 5,
      sunTheme: 'default',
      sunWindows: [
        { x: 400, y: 124, rx: 32, ry: 22 },
        { x: 1300, y: 96, rx: 30, ry: 20 },
      ],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 6 · Phase 5',
      subtitle: 'Dual Collector Bridge',
      worldWidth: 2696,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2450, y: 360, w: 128, h: 162 },
      killY: 820,
      platforms,
      doors,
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
