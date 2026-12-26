(function () {
  window.CH = window.CH || {};

  // Level 9 – Master of Sun and Polarity (Expert)
  // Phase 5 – The Sunlight Balance
  //
  // Both sustained collectors must remain illuminated while the player builds
  // polarity bridges to reach elevated mirror platforms:
  //   1. West Pier (500y): Align Mirror 1 (+12.8°) to keep Collector A (460, 240)
  //      sustained, then retrieve Blue (-) from loft-1 -> Socket 1 (488, 456) to
  //      build Bridge 1 across Chasm 1 (540..840).
  //   2. Central Pier -> Elevated Mirror Platform (380y): Climb u1 -> loft-2 for
  //      Red (+), lock into Socket 2 (1308, 336) to build Elevated Bridge 2 across
  //      Chasm 2 (1360..1660).
  //   3. Elevated Mirror Platform (380y): Route Mirror 2 (+35.9°) beneath Stone
  //      Monolith l9p5-obs-1 to Mirror 3 (-15.1°) -> Collector B (2320, 180).
  //      Both sustained collectors + both bridges unseal the Balance Gate!
  window.CH.createLevel9Phase5 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l9p5-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // West Pier (x: 36..540, y=500)
      { id: 'l9p5-west', x: 36, y: 500, w: 504, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l9p5-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l9p5-m1-dais', x: 216, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l9p5-step-1', x: 100, y: 428, w: 86, h: 20, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l9p5-loft-1', x: 200, y: 360, w: 120, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 1 (x: 540..840)
      { id: 'l9p5-pit-1', x: 540, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Central Pier (Lower x: 840..1140 @ y=500, Upper x: 1140..1360 @ y=380)
      { id: 'l9p5-mid-low', x: 840, y: 500, w: 300, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l9p5-step-2', x: 1054, y: 438, w: 86, h: 62, type: 'masonry', surface: 'stone' },
      { id: 'l9p5-mid-hi', x: 1140, y: 380, w: 220, h: 480, type: 'stone', surface: 'stone' },
      { id: 'l9p5-u1', x: 966, y: 316, w: 94, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.4, respawnTime: 2.3 },
      { id: 'l9p5-loft-2', x: 1078, y: 268, w: 126, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 2 (x: 1360..1660)
      { id: 'l9p5-pit-2', x: 1360, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Elevated Mirror Platform (x: 1660..2260, y=380) & Exit Dais (x: 2260..2760, y=500)
      { id: 'l9p5-elev-plat', x: 1660, y: 380, w: 600, h: 480, type: 'stone', surface: 'stone' },
      { id: 'l9p5-m2-dais', x: 1736, y: 376, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l9p5-obs-1', x: 1924, y: 40, w: 54, h: 210, type: 'obstacle', surface: 'stone' },
      { id: 'l9p5-m3-dais', x: 2036, y: 376, w: 128, h: 4, type: 'glazed', surface: 'stone' },

      { id: 'l9p5-east-low', x: 2260, y: 500, w: 500, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l9p5-gate-dais', x: 2400, y: 460, w: 360, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l9p5-gate-lintel', x: 2430, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l9p5-wall-right', x: 2720, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l9p5-gate',
        x: 2437,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requireSustained: true,
        requiresAllIds: ['l9p5-col-a', 'l9p5-col-b'],
        requiresAllSockets: ['l9p5-sock-1', 'l9p5-sock-2'],
      },
    ];

    const thermalCracks = [
      { id: 'l9p5-tc-ch1', x: 546, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l9p5-tc-1', x: 920, y: 500, w: 96, h: 16, state: 'cool', cyclePeriod: 4.8, activeDuration: 1.8, warningDuration: 1.0, phaseOffset: 0.3 },
      { id: 'l9p5-tc-ch2', x: 1366, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l9p5-tc-2', x: 1906, y: 380, w: 92, h: 16, state: 'cool', cyclePeriod: 4.6, activeDuration: 1.8, warningDuration: 0.9, phaseOffset: 1.1 },
    ];

    const polarityBlocks = [
      // Bridge 1: Blue (-) on loft-1 + Red (+) anchor across Chasm 1
      { id: 'l9p5-b-1', polarity: 'neg', x: 238, y: 316, w: 44, h: 44, homeX: 238, homeY: 316, minX: 160, maxX: 524, fixed: false },
      { id: 'l9p5-b-1-anchor', polarity: 'pos', x: 846, y: 456, w: 44, h: 44, homeX: 846, homeY: 456, minX: 846, maxX: 846, fixed: true },

      // Bridge 2: Red (+) on loft-2 + Blue (-) anchor across Elevated Chasm 2
      { id: 'l9p5-b-2', polarity: 'pos', x: 1120, y: 224, w: 44, h: 44, homeX: 1120, homeY: 224, minX: 1060, maxX: 1344, fixed: false },
      { id: 'l9p5-b-2-anchor', polarity: 'neg', x: 1666, y: 336, w: 44, h: 44, homeX: 1666, homeY: 336, minX: 1666, maxX: 1666, fixed: true },
    ];

    const bridgeSockets = [
      { id: 'l9p5-sock-1', x: 488, y: 456, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l9p5-b-1-anchor', bridgeId: 'l9p5-br-1', lockedBlockId: null, repelActive: false },
      { id: 'l9p5-sock-2', x: 1308, y: 336, w: 44, h: 44, expectedPolarity: 'pos', anchorId: 'l9p5-b-2-anchor', bridgeId: 'l9p5-br-2', lockedBlockId: null, repelActive: false },
    ];

    const polarityBridges = [
      { id: 'l9p5-br-1', x: 540, y: 500, w: 300, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
      { id: 'l9p5-br-2', x: 1360, y: 380, w: 300, h: 20, fromPolarity: 'pos', toPolarity: 'neg', active: false, progress: 0 },
    ];

    const mirrors = [
      {
        id: 'l9p5-m1',
        label: 'West Mirror 1',
        x: 280,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: -0.14, // aligns at +12.8° (+0.2232 rad)
        minAngle: -0.5,
        maxAngle: 1.1,
        receivesSunlight: true,
        sourceX: 180,
        sourceY: 124,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l9p5-m2',
        label: 'Elevated Mirror 2',
        x: 1800,
        y: 308,
        pedestalBaseY: 376,
        radius: 44,
        angle: 0.14, // aligns at +35.9° (+0.6267 rad)
        minAngle: -0.4,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 1732,
        sourceY: 104,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l9p5-m3',
        label: 'Elevated Mirror 3',
        x: 2100,
        y: 308,
        pedestalBaseY: 376,
        radius: 46,
        angle: 0.18, // aligns at -15.1° (-0.2635 rad)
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
        id: 'l9p5-col-a',
        x: 460,
        y: 240,
        radius: 44,
        kind: 'collector',
        label: 'West Collector A',
        stageLabel: 'HOLD A',
        required: true,
        sustained: true,
        decayRate: 0.08,
        charge: 0,
        chargeTime: 1.5,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l9p5-gate',
      },
      {
        id: 'l9p5-col-b',
        x: 2320,
        y: 180,
        radius: 44,
        kind: 'collector',
        label: 'Elevated Collector B',
        stageLabel: 'HOLD B',
        required: true,
        sustained: true,
        decayRate: 0.08,
        charge: 0,
        chargeTime: 1.5,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l9p5-gate',
      },
    ];

    const conduits = [
      { id: 'l9p5-cond-a', triggerId: 'l9p5-col-a', points: [{ x: 460, y: 192 }, { x: 460, y: 120 }, { x: 2600, y: 120 }, { x: 2600, y: 260 }] },
      { id: 'l9p5-cond-b', triggerId: 'l9p5-col-b', points: [{ x: 2320, y: 228 }, { x: 2320, y: 460 }, { x: 2400, y: 460 }, { x: 2400, y: 420 }, { x: 2600, y: 420 }] },
    ];

    const shards = [
      { id: 'l9p5-s1', x: 260, y: 280, bob: 0.0 },
      { id: 'l9p5-s2', x: 690, y: 454, bob: 0.6 },
      { id: 'l9p5-s3', x: 1012, y: 266, bob: 1.2 },
      { id: 'l9p5-s4', x: 1140, y: 190, bob: 1.8 },
      { id: 'l9p5-s5', x: 1510, y: 334, bob: 2.4 },
      { id: 'l9p5-s6', x: 1800, y: 238, bob: 3.0 },
      { id: 'l9p5-s7', x: 2100, y: 238, bob: 3.6 },
      { id: 'l9p5-s8', x: 2520, y: 412, bob: 4.2, isRelic: true },
    ];

    const pots = [
      { id: 'l9p5-p1', x: 146, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l9p5-p2', x: 896, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l9p5-p3', x: 2566, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l9p5-cp-1', x: 112, y: 500, lit: true, glow: 1 },
      { id: 'l9p5-cp-2', x: 890, y: 500, lit: false, glow: 0 },
      { id: 'l9p5-cp-3', x: 1712, y: 380, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l9p5-tablet-1',
        x: 374,
        y: 500,
        tag: 'Balance Trial · IX-5',
        title: 'Sustain While Bridging',
        body: 'Collector A must stay illuminated while you cross Bridge 1 and build Elevated Bridge 2! Align Mirror 1 (+12.8°) first, then carry Blue (-) from the loft.',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l9p5-tablet-2',
        x: 1216,
        y: 380,
        tag: 'Elevated Platform',
        title: 'Bridge 2 & Dual Mirror Relay',
        body: 'Lock Red (+) into Socket 2 to bridge across to the Elevated Mirror Platform, then aim Mirror 2 (+35.9°) beneath the stone monolith to Mirror 3 (-15.1°)!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l9p5-g-m1', x: 280, y: 326, kind: 'mirror', label: 'HOLD COL A ↗', keys: ['E', 'A/D'] },
      { id: 'l9p5-g-s1', x: 510, y: 394, kind: 'bridge', label: 'BRIDGE 1 (- / +)', keys: ['E'] },
      { id: 'l9p5-g-s2', x: 1330, y: 274, kind: 'bridge', label: 'ELEV BRIDGE (+ / -)', keys: ['E'] },
      { id: 'l9p5-g-m2', x: 1800, y: 206, kind: 'mirror', label: 'UNDER STONE →', keys: ['E', 'A/D'] },
      { id: 'l9p5-g-m3', x: 2100, y: 206, kind: 'mirror', label: 'HOLD COL B ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 180, width: 136, skew: 36, alpha: 0.11, warm: true },
      { x: 1732, width: 136, skew: 36, alpha: 0.11, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'banner', x: 690, y: 124, len: 158, color: '#52a6f5' },
      { kind: 'banner', x: 1510, y: 124, len: 158, color: '#f5c44e' },
      { kind: 'mosaic-panel', x: 1920, y: 280, w: 110, h: 80 },
      { kind: 'kiln-gate', x: 2600, y: 460 },
      { kind: 'amphora-cluster', x: 2520, y: 460 },
      { kind: 'amphora-cluster', x: 2686, y: 460 },
    ];

    const pillars = [190, 440, 960, 1260, 1870, 2360, 2700];

    return {
      levelIndex: 9,
      phaseIndex: 5,
      sunTheme: 'afternoon',
      sunWindows: [
        { x: 180, y: 124, rx: 32, ry: 22 },
        { x: 1732, y: 104, rx: 32, ry: 22 },
      ],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 9 · Phase 5',
      subtitle: 'The Sunlight Balance',
      worldWidth: 2760,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 2540, y: 300, w: 128, h: 162 },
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
