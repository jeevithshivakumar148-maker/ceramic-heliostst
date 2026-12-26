(function () {
  window.CH = window.CH || {};

  // Level 5 – Thermal Crack Passage (Medium–Hard)
  // Phase 5 – The Heated Mirror Chamber
  //
  // Combines thermal hazards, polarity bridge construction, and a two-mirror
  // sunlight relay:
  //   1. Navigate West thermal cracks & unstable slab to retrieve the Blue (-) block.
  //   2. Lock Blue (-) into Socket 1 (868, 456) to bridge the 300px Wide Crack.
  //   3. Cross into the Heated Mirror Chamber, leap the central thermal crack,
  //      and align Mirror 1 (1380, 428 -> +35.9°) under the stone baffle to
  //      Mirror 2 (1780, 428 -> -12.5°), charging the Chamber Collector (2140, 260)!
  window.CH.createLevel5Phase5 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l5p5-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // West Chamber Cliff (x: 36..920, y: 500)
      { id: 'l5p5-west-cliff', x: 36, y: 500, w: 884, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l5p5-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // West Terrace holding the Blue (-) block (safe stone step + optional unstable shortcut!)
      { id: 'l5p5-west-step', x: 164, y: 464, w: 82, h: 36, type: 'stone', surface: 'stone' },
      { id: 'l5p5-west-terrace', x: 246, y: 428, w: 190, h: 72, type: 'glazed', surface: 'stone' },
      { id: 'l5p5-west-unstable', x: 520, y: 402, w: 122, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.3, respawnTime: 2.5 },

      // Sunken molten floor beneath the Wide Thermal Gap (x: 920..1220)
      { id: 'l5p5-wide-pit', x: 920, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // East Heated Mirror Chamber (x: 1220..2680, y: 500)
      { id: 'l5p5-east-cliff', x: 1220, y: 500, w: 1460, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l5p5-m1-dais', x: 1320, y: 496, w: 120, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l5p5-m2-dais', x: 1720, y: 496, w: 120, h: 4, type: 'glazed', surface: 'stone' },

      // Hanging Stone Baffle blocking direct M1 -> Collector path (104px headroom below!)
      { id: 'l5p5-baffle', x: 1554, y: 80, w: 52, h: 316, type: 'wall', surface: 'stone' },

      // Ceremonial East Exit Dais & Sealed Gate Lintel
      { id: 'l5p5-gate-dais', x: 2280, y: 460, w: 400, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l5p5-gate-lintel', x: 2310, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l5p5-wall-right', x: 2640, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l5p5-heated-door',
        x: 2317,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l5p5-collector'],
        requiresAllSockets: ['l5p5-sock-1'],
      },
    ];

    const thermalCracks = [
      { id: 'l5p5-tc-west', x: 492, y: 500, w: 94, h: 16, state: 'active' },
      { id: 'l5p5-tc-wide', x: 926, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l5p5-tc-east', x: 1530, y: 500, w: 100, h: 16, state: 'active' },
    ];

    const polarityBlocks = [
      { id: 'l5p5-b-blue', polarity: 'neg', x: 318, y: 384, w: 44, h: 44, homeX: 318, homeY: 384, minX: 46, maxX: 904, fixed: false },
      { id: 'l5p5-b-decoy', polarity: 'pos', x: 676, y: 456, w: 44, h: 44, homeX: 676, homeY: 456, minX: 596, maxX: 904, fixed: false },
      { id: 'l5p5-b-anchor', polarity: 'pos', x: 1226, y: 456, w: 44, h: 44, homeX: 1226, homeY: 456, minX: 1226, maxX: 1226, fixed: true },
    ];

    const bridgeSockets = [
      { id: 'l5p5-sock-1', x: 868, y: 456, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l5p5-b-anchor', bridgeId: 'l5p5-br-1', lockedBlockId: null, repelActive: false },
    ];

    const polarityBridges = [
      { id: 'l5p5-br-1', x: 920, y: 500, w: 300, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
    ];

    const mirrors = [
      {
        id: 'l5p5-m1',
        label: 'Heated West Mirror',
        x: 1380,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: 0.25, // starts tilted away; aligns at ~+35.9°
        minAngle: -0.4,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 1280,
        sourceY: 124,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l5p5-m2',
        label: 'Heated East Mirror',
        x: 1780,
        y: 428,
        pedestalBaseY: 496,
        radius: 46,
        angle: 0.24, // starts tilted low; aligns at ~-12.5°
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
        id: 'l5p5-collector',
        x: 2140,
        y: 260,
        radius: 46,
        kind: 'collector',
        label: 'Heated Chamber Collector',
        required: true,
        charge: 0,
        chargeTime: 2.0,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l5p5-heated-door',
      },
    ];

    const conduits = [
      { id: 'l5p5-cond-bridge', triggerId: 'l5p5-sock-1', points: [{ x: 1248, y: 456 }, { x: 1248, y: 152 }, { x: 2480, y: 152 }, { x: 2480, y: 260 }] },
      { id: 'l5p5-cond-col', triggerId: 'l5p5-collector', points: [{ x: 2140, y: 308 }, { x: 2140, y: 460 }, { x: 2280, y: 460 }, { x: 2280, y: 420 }, { x: 2480, y: 420 }] },
    ];

    const shards = [
      { id: 'l5p5-s1', x: 204, y: 416, bob: 0.0 },
      { id: 'l5p5-s2', x: 396, y: 378, bob: 0.6 },
      { id: 'l5p5-s3', x: 580, y: 354, bob: 1.2 },
      { id: 'l5p5-s4', x: 800, y: 454, bob: 1.8 },
      { id: 'l5p5-s5', x: 1070, y: 454, bob: 2.4 },
      { id: 'l5p5-s6', x: 1380, y: 358, bob: 3.0 },
      { id: 'l5p5-s7', x: 1580, y: 438, bob: 3.6 },
      { id: 'l5p5-s8', x: 1780, y: 358, bob: 4.2 },
      { id: 'l5p5-s9', x: 2140, y: 454, bob: 4.8 },
      { id: 'l5p5-s10', x: 2376, y: 412, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l5p5-p1', x: 146, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l5p5-p2', x: 1960, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l5p5-p3', x: 2422, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l5p5-cp-west', x: 110, y: 500, lit: true, glow: 1 },
      { id: 'l5p5-cp-mid', x: 1292, y: 500, lit: false, glow: 0 },
      { id: 'l5p5-cp-east', x: 2220, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l5p5-tablet-1',
        x: 284,
        y: 428,
        tag: 'Chamber Log · Hybrid',
        title: 'Bridge, Then Reflect',
        body: 'Carry this Blue (-) block across the intro thermal crack to bridge the 300-pace chasm, then align both heated-chamber mirrors under the stone baffle to ignite the collector!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l5p5-tablet-2',
        x: 1464,
        y: 500,
        tag: 'Relay Note',
        title: 'Beneath the Baffle',
        body: 'Aim Mirror 1 low across the thermal crack into Mirror 2, then angle Mirror 2 upward to energize the Heated Chamber Collector!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l5p5-g-sock', x: 890, y: 394, kind: 'bridge', label: 'BUILD CHASM BRIDGE', keys: ['E'] },
      { id: 'l5p5-g-m1', x: 1380, y: 326, kind: 'mirror', label: 'AIM UNDER BAFFLE →', keys: ['E', 'A/D'] },
      { id: 'l5p5-g-m2', x: 1780, y: 326, kind: 'mirror', label: 'UP TO COLLECTOR ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 1280, width: 140, skew: 40, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'banner', x: 480, y: 124, len: 156, color: '#428cd4' },
      { kind: 'mosaic-panel', x: 1960, y: 210, w: 138, h: 102 },
      { kind: 'banner', x: 2200, y: 124, len: 164, color: '#d4522a' },
      { kind: 'kiln-gate', x: 2480, y: 460 },
      { kind: 'amphora-cluster', x: 2376, y: 460 },
      { kind: 'amphora-cluster', x: 2570, y: 460 },
    ];

    const pillars = [310, 760, 1460, 1920, 2280, 2620];

    return {
      levelIndex: 5,
      phaseIndex: 5,
      sunTheme: 'evening',
      sunWindows: [{ x: 1280, y: 124, rx: 32, ry: 22 }],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 5 · Phase 5',
      subtitle: 'The Heated Mirror Chamber',
      worldWidth: 2680,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 2420, y: 300, w: 128, h: 162 },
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
