(function () {
  window.CH = window.CH || {};

  // Level 10 – The Grand Sunlit Kiln (Final Level)
  // Phase 3 – The Final Bridge System
  //
  // Construct a 3-bridge polarity network to access the Central Platform and
  // Elevated Heliostat Assembly:
  //   1. Bridge 1 (500y, 520..820): Blue (-) from loft-1 -> Socket 1 (468, 456)
  //      to reach the Central Platform (820..1620).
  //   2. Bridge 2 (380y, 1620..1920): Red (+) from loft-2 -> Socket 2 (1568, 336)
  //      to reach the Elevated Heliostat Assembly (1920..2360).
  //   3. Heliostat Assembly: Align Central Mirror 1 (+35.9°) -> Elevated Mirror 2
  //      (-16.0°) -> Assembly Collector (2240, 170).
  //   4. Bridge 3 (380y, 2360..2660): Blue (-) from loft-3 -> Socket 3 (2308, 336)
  //      to reach the Grand Exit Dais and unseal the Bridge Gate!
  window.CH.createLevel10Phase3 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l10p3-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // West Approach (x: 36..520, y=500)
      { id: 'l10p3-west', x: 36, y: 500, w: 484, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l10p3-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l10p3-step-1', x: 180, y: 432, w: 90, h: 20, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l10p3-loft-1', x: 294, y: 384, w: 132, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 1 (x: 520..820)
      { id: 'l10p3-pit-1', x: 520, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Central Platform (Lower x: 820..1040 @ y=500, Elevated x: 1040..1620 @ y=380)
      { id: 'l10p3-central-low', x: 820, y: 500, w: 220, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l10p3-step-2', x: 960, y: 438, w: 80, h: 62, type: 'masonry', surface: 'stone' },
      { id: 'l10p3-central-hi', x: 1040, y: 380, w: 580, h: 480, type: 'stone', surface: 'stone' },
      { id: 'l10p3-m1-dais', x: 1176, y: 376, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l10p3-u1', x: 1340, y: 316, w: 94, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.4, respawnTime: 2.2 },
      { id: 'l10p3-loft-2', x: 1446, y: 276, w: 124, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 2 (x: 1620..1920)
      { id: 'l10p3-pit-2', x: 1620, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Elevated Heliostat Assembly (x: 1920..2360, y=380)
      { id: 'l10p3-assembly', x: 1920, y: 380, w: 440, h: 480, type: 'stone', surface: 'stone' },
      { id: 'l10p3-m2-dais', x: 1956, y: 376, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l10p3-loft-3', x: 2120, y: 296, w: 132, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // Chasm 3 (x: 2360..2660)
      { id: 'l10p3-pit-3', x: 2360, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // East Sanctuary & Grand Exit Dais (x: 2660..3020, y=380 / dais y=340)
      { id: 'l10p3-east', x: 2660, y: 380, w: 360, h: 480, type: 'stone', surface: 'stone' },
      { id: 'l10p3-gate-dais', x: 2740, y: 340, w: 280, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l10p3-gate-lintel', x: 2770, y: -120, w: 56, h: 288, type: 'wall', surface: 'stone' },
      { id: 'l10p3-wall-right', x: 2980, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l10p3-gate',
        x: 2777,
        y: 168,
        w: 42,
        h: 172,
        closedY: 168,
        openY: 2,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l10p3-col-1'],
        requiresAllSockets: ['l10p3-sock-1', 'l10p3-sock-2', 'l10p3-sock-3'],
      },
    ];

    const thermalCracks = [
      { id: 'l10p3-tc-ch1', x: 526, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l10p3-tc-1', x: 874, y: 500, w: 72, h: 16, state: 'cool', cyclePeriod: 4.8, activeDuration: 1.8, warningDuration: 1.0, phaseOffset: 0.2 },
      { id: 'l10p3-tc-ch2', x: 1626, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l10p3-tc-ch3', x: 2366, y: 636, w: 288, h: 16, state: 'active' },
    ];

    const polarityBlocks = [
      // Bridge 1: Blue (-) on loft-1 + Red (+) anchor
      { id: 'l10p3-b-1', polarity: 'neg', x: 336, y: 340, w: 44, h: 44, homeX: 336, homeY: 340, minX: 250, maxX: 504, fixed: false },
      { id: 'l10p3-b-1-anchor', polarity: 'pos', x: 826, y: 456, w: 44, h: 44, homeX: 826, homeY: 456, minX: 826, maxX: 826, fixed: true },

      // Bridge 2: Red (+) on loft-2 + Blue (-) anchor
      { id: 'l10p3-b-2', polarity: 'pos', x: 1486, y: 232, w: 44, h: 44, homeX: 1486, homeY: 232, minX: 1420, maxX: 1604, fixed: false },
      { id: 'l10p3-b-2-anchor', polarity: 'neg', x: 1926, y: 336, w: 44, h: 44, homeX: 1926, homeY: 336, minX: 1926, maxX: 1926, fixed: true },

      // Bridge 3: Blue (-) on loft-3 + Red (+) anchor
      { id: 'l10p3-b-3', polarity: 'neg', x: 2164, y: 252, w: 44, h: 44, homeX: 2164, homeY: 252, minX: 2100, maxX: 2344, fixed: false },
      { id: 'l10p3-b-3-anchor', polarity: 'pos', x: 2666, y: 336, w: 44, h: 44, homeX: 2666, homeY: 336, minX: 2666, maxX: 2666, fixed: true },
    ];

    const bridgeSockets = [
      { id: 'l10p3-sock-1', x: 468, y: 456, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l10p3-b-1-anchor', bridgeId: 'l10p3-br-1', lockedBlockId: null, repelActive: false },
      { id: 'l10p3-sock-2', x: 1568, y: 336, w: 44, h: 44, expectedPolarity: 'pos', anchorId: 'l10p3-b-2-anchor', bridgeId: 'l10p3-br-2', lockedBlockId: null, repelActive: false },
      { id: 'l10p3-sock-3', x: 2308, y: 336, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l10p3-b-3-anchor', bridgeId: 'l10p3-br-3', lockedBlockId: null, repelActive: false },
    ];

    const polarityBridges = [
      { id: 'l10p3-br-1', x: 520, y: 500, w: 300, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
      { id: 'l10p3-br-2', x: 1620, y: 380, w: 300, h: 20, fromPolarity: 'pos', toPolarity: 'neg', active: false, progress: 0 },
      { id: 'l10p3-br-3', x: 2360, y: 380, w: 300, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
    ];

    const mirrors = [
      {
        id: 'l10p3-m1',
        label: 'Central Mirror 1',
        x: 1240,
        y: 308,
        pedestalBaseY: 376,
        radius: 44,
        angle: 0.14, // aligns at +35.9° (+0.6267 rad)
        minAngle: -0.4,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 1172,
        sourceY: 104,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l10p3-m2',
        label: 'Elevated Heliostat Mirror',
        x: 2020,
        y: 308,
        pedestalBaseY: 376,
        radius: 46,
        angle: 0.20, // aligns at -16.0° (-0.2801 rad)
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
        id: 'l10p3-col-1',
        x: 2240,
        y: 170,
        radius: 44,
        kind: 'collector',
        label: 'Heliostat Assembly Collector',
        stageLabel: 'ASSEMBLY',
        required: true,
        charge: 0,
        chargeTime: 1.6,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l10p3-gate',
      },
    ];

    const conduits = [
      { id: 'l10p3-cond-1', triggerId: 'l10p3-col-1', points: [{ x: 2240, y: 122 }, { x: 2240, y: 88 }, { x: 2900, y: 88 }, { x: 2900, y: 200 }] },
    ];

    const shards = [
      { id: 'l10p3-s1', x: 225, y: 382, bob: 0.0 },
      { id: 'l10p3-s2', x: 670, y: 454, bob: 0.6 },
      { id: 'l10p3-s3', x: 1240, y: 238, bob: 1.2 },
      { id: 'l10p3-s4', x: 1387, y: 266, bob: 1.8 },
      { id: 'l10p3-s5', x: 1770, y: 334, bob: 2.4 },
      { id: 'l10p3-s6', x: 2020, y: 238, bob: 3.0 },
      { id: 'l10p3-s7', x: 2510, y: 334, bob: 3.6 },
      { id: 'l10p3-s8', x: 2826, y: 292, bob: 4.2, isRelic: true },
    ];

    const pots = [
      { id: 'l10p3-p1', x: 146, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l10p3-p2', x: 1094, y: 380, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 380 },
      { id: 'l10p3-p3', x: 2870, y: 340, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 340 },
    ];

    const checkpoints = [
      { id: 'l10p3-cp-1', x: 112, y: 500, lit: true, glow: 1 },
      { id: 'l10p3-cp-2', x: 1084, y: 380, lit: false, glow: 0 },
      { id: 'l10p3-cp-3', x: 1968, y: 380, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l10p3-tablet-1',
        x: 274,
        y: 500,
        tag: 'Final Bridge System · X-3',
        title: 'To the Elevated Heliostat Assembly',
        body: 'Construct all three polarity bridges across the chasms and align the Central & Elevated Mirrors (+35.9° -> -16.0°) to awaken the Heliostat Assembly!',
        prompt: 'Inspect Tablet',
      },
    ];

    const glyphs = [
      { id: 'l10p3-g-s1', x: 490, y: 394, kind: 'bridge', label: 'BRIDGE 1 (- / +)', keys: ['E'] },
      { id: 'l10p3-g-m1', x: 1240, y: 206, kind: 'mirror', label: 'ACROSS CHASM →', keys: ['E', 'A/D'] },
      { id: 'l10p3-g-s2', x: 1590, y: 274, kind: 'bridge', label: 'BRIDGE 2 (+ / -)', keys: ['E'] },
      { id: 'l10p3-g-m2', x: 2020, y: 206, kind: 'mirror', label: 'IGNITE ASSEMBLY ↗', keys: ['E', 'A/D'] },
      { id: 'l10p3-g-s3', x: 2330, y: 274, kind: 'bridge', label: 'BRIDGE 3 (- / +)', keys: ['E'] },
    ];

    const sunbeams = [
      { x: 1172, width: 136, skew: 36, alpha: 0.11, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'banner', x: 670, y: 124, len: 158, color: '#52a6f5' },
      { kind: 'banner', x: 1770, y: 124, len: 158, color: '#ffd35c' },
      { kind: 'banner', x: 2510, y: 124, len: 158, color: '#42c99e' },
      { kind: 'kiln-gate', x: 2900, y: 340 },
      { kind: 'amphora-cluster', x: 2826, y: 340 },
      { kind: 'amphora-cluster', x: 2956, y: 340 },
    ];

    const pillars = [380, 920, 1400, 2100, 2720, 2960];

    return {
      levelIndex: 10,
      phaseIndex: 3,
      sunTheme: 'noon',
      sunWindows: [
        { x: 1172, y: 104, rx: 32, ry: 22 },
      ],
      hudSealMode: 'bridges',
      wideMirrorLook: true,
      name: 'Level 10 · Phase 3',
      subtitle: 'The Final Bridge System',
      worldWidth: 3020,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 2840, y: 180, w: 128, h: 162 },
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
