(function () {
  window.CH = window.CH || {};

  // Level 7 – Advanced Heliostat Chambers (Finale)
  // Phase 6 – The Heliostat Master Test (Hard)
  //
  // Combines all four core mechanics into the final Master Test:
  //   1. Thermal Navigation: Time the pulsing thermal crack (l7p6-tc-cycle-1)
  //      and cross two unstable ceramic slabs (l7p6-u1, l7p6-u2) over Trench 1.
  //   2. Polarity Bridge: Carry the Red (+) block on Central Pier into Socket 1
  //      (1148, 456) to bond with the Fixed Blue (-) anchor (1506, 456) and span
  //      the 300px Wide Thermal Chasm (l7p6-br-1).
  //   3. Changing Sunlight + Multiple Mirrors: In the East Master Hall, set
  //      Relay Mirror 2 (2220, 428 -> -12.6°) toward the Master Collector (2620, 240),
  //      then track the gliding celestial sun on Mirror 1 (1700, 428 -> +71.4°..+27.0°)
  //      beneath hanging Obstacle 1 to charge the Master Collector to 100% and
  //      unseal the Grand Master Gate!
  window.CH.createLevel7Phase6 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l7p6-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // West Entry Pier (x: 36..360, y=500)
      { id: 'l7p6-west-pier', x: 36, y: 500, w: 324, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l7p6-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Trench 1 Unstable Crossing (x: 360..660, y=636)
      { id: 'l7p6-trench-1', x: 360, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },
      { id: 'l7p6-u1', x: 406, y: 464, w: 96, h: 22, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.25, respawnTime: 2.4 },
      { id: 'l7p6-u2', x: 540, y: 464, w: 96, h: 22, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.25, respawnTime: 2.4 },

      // Central Polarity Pier (x: 660..1200, y=500)
      { id: 'l7p6-center-pier', x: 660, y: 500, w: 540, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l7p6-center-terrace', x: 780, y: 432, w: 160, h: 68, type: 'glazed', surface: 'stone' },

      // Wide Thermal Chasm Floor (x: 1200..1500)
      { id: 'l7p6-chasm-floor', x: 1200, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // East Master Heliostat Hall (x: 1500..3080, y=500)
      { id: 'l7p6-east-floor', x: 1500, y: 500, w: 1580, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l7p6-m1-dais', x: 1640, y: 496, w: 120, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l7p6-m2-dais', x: 2160, y: 496, w: 120, h: 4, type: 'glazed', surface: 'stone' },

      // Hanging Stone Obstacle blocking direct M1 -> Collector ray (104px headroom below!)
      { id: 'l7p6-obs-1', x: 1960, y: 80, w: 54, h: 316, type: 'obstacle', surface: 'stone' },

      // Ceremonial Master Exit Dais & Sealed Grand Gate Lintel
      { id: 'l7p6-gate-dais', x: 2740, y: 460, w: 340, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l7p6-gate-lintel', x: 2770, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l7p6-wall-right', x: 3040, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l7p6-master-door',
        x: 2777,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l7p6-collector'],
        requiresAllSockets: ['l7p6-sock-1'],
      },
    ];

    const thermalCracks = [
      { id: 'l7p6-tc-cycle-1', x: 210, y: 500, w: 94, h: 16, state: 'cool', cyclePeriod: 5.0, activeDuration: 2.1, warningDuration: 1.0, phaseOffset: 0.4 },
      { id: 'l7p6-tc-trench-1', x: 366, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l7p6-tc-chasm', x: 1206, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l7p6-tc-east', x: 1936, y: 500, w: 102, h: 16, state: 'active' },
    ];

    const polarityBlocks = [
      { id: 'l7p6-b-red', polarity: 'pos', x: 838, y: 388, w: 44, h: 44, homeX: 838, homeY: 388, minX: 680, maxX: 1184, fixed: false },
      { id: 'l7p6-b-decoy', polarity: 'neg', x: 990, y: 456, w: 44, h: 44, homeX: 990, homeY: 456, minX: 680, maxX: 1184, fixed: false },
      { id: 'l7p6-b-anchor', polarity: 'neg', x: 1506, y: 456, w: 44, h: 44, homeX: 1506, homeY: 456, minX: 1506, maxX: 1506, fixed: true },
    ];

    const bridgeSockets = [
      { id: 'l7p6-sock-1', x: 1148, y: 456, w: 44, h: 44, expectedPolarity: 'pos', anchorId: 'l7p6-b-anchor', bridgeId: 'l7p6-br-1', lockedBlockId: null, repelActive: false },
    ];

    const polarityBridges = [
      { id: 'l7p6-br-1', x: 1200, y: 500, w: 300, h: 20, fromPolarity: 'pos', toPolarity: 'neg', active: false, progress: 0 },
    ];

    const movingSun = {
      mirrorId: 'l7p6-m1',
      centerX: 1700,
      centerY: 428,
      radiusX: 220,
      radiusY: 220,
      startAngle: -0.65,
      endAngle: -2.20,
      period: 32,
      syncWindow: true,
    };

    const mirrors = [
      {
        id: 'l7p6-m1',
        label: 'Master Tracking Mirror 1',
        x: 1700,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: 0.85, // tracks +71.4° -> +27.0°
        minAngle: -0.1,
        maxAngle: 1.4,
        receivesSunlight: true,
        sourceX: 1875,
        sourceY: 295,
        incomingDir: { x: -0.796, y: 0.605 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l7p6-m2',
        label: 'Master Relay Mirror 2',
        x: 2220,
        y: 428,
        pedestalBaseY: 496,
        radius: 48,
        angle: 0.14, // aligns at ~-12.6°
        minAngle: -0.7,
        maxAngle: 0.7,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l7p6-collector',
        x: 2620,
        y: 240,
        radius: 46,
        kind: 'collector',
        label: 'Master Heliostat Collector',
        stageLabel: 'MASTER',
        required: true,
        charge: 0,
        chargeTime: 2.6,
        decayRate: 0.22,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l7p6-master-door',
      },
    ];

    const conduits = [
      { id: 'l7p6-cond-bridge', triggerId: 'l7p6-sock-1', points: [{ x: 1528, y: 456 }, { x: 1528, y: 128 }, { x: 2930, y: 128 }, { x: 2930, y: 260 }] },
      { id: 'l7p6-cond-col', triggerId: 'l7p6-collector', points: [{ x: 2620, y: 288 }, { x: 2620, y: 460 }, { x: 2740, y: 460 }, { x: 2740, y: 420 }, { x: 2930, y: 420 }] },
    ];

    const shards = [
      { id: 'l7p6-s1', x: 256, y: 448, bob: 0.0 },
      { id: 'l7p6-s2', x: 454, y: 414, bob: 0.6 },
      { id: 'l7p6-s3', x: 588, y: 414, bob: 1.2 },
      { id: 'l7p6-s4', x: 860, y: 336, bob: 1.8 },
      { id: 'l7p6-s5', x: 1350, y: 454, bob: 2.4 },
      { id: 'l7p6-s6', x: 1700, y: 358, bob: 3.0 },
      { id: 'l7p6-s7', x: 1987, y: 438, bob: 3.6 },
      { id: 'l7p6-s8', x: 2220, y: 358, bob: 4.2 },
      { id: 'l7p6-s9', x: 2620, y: 454, bob: 4.8 },
      { id: 'l7p6-s10', x: 2836, y: 412, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l7p6-p1', x: 172, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l7p6-p2', x: 1580, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l7p6-p3', x: 2882, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l7p6-cp-west', x: 142, y: 500, lit: true, glow: 1 },
      { id: 'l7p6-cp-center', x: 716, y: 500, lit: false, glow: 0 },
      { id: 'l7p6-cp-east', x: 1560, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l7p6-tablet-1',
        x: 184,
        y: 500,
        tag: 'Master Test · VII-6',
        title: 'Thermal & Polarity Trial',
        body: 'Time the pulsing thermal vent, sprint across the unstable slabs, and lock the Red (+) block into the chasm socket to reach the Master Heliostat Hall!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l7p6-tablet-2',
        x: 1606,
        y: 500,
        tag: 'Master Heliostat',
        title: 'Track & Relay',
        body: 'Set Relay Mirror 2 (-12.6°) toward the Master Collector first, then track the moving sun on Mirror 1 (+71° down to +27°) beneath the stone monolith until it hits 100%!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l7p6-g-sock', x: 1170, y: 394, kind: 'bridge', label: 'LOCK RED (+) TO BRIDGE', keys: ['E'] },
      { id: 'l7p6-g-m1', x: 1700, y: 326, kind: 'mirror', label: 'TRACK SUN TO M2 →', keys: ['E', 'A/D'] },
      { id: 'l7p6-g-m2', x: 2220, y: 326, kind: 'mirror', label: 'TO MASTER COLLECTOR ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 1700, width: 156, skew: 36, alpha: 0.09, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'banner', x: 320, y: 124, len: 158, color: '#ff6d3b' },
      { kind: 'mosaic-panel', x: 840, y: 214, w: 142, h: 104 },
      { kind: 'banner', x: 2440, y: 124, len: 166, color: '#f5c44e' },
      { kind: 'kiln-gate', x: 2930, y: 460 },
      { kind: 'amphora-cluster', x: 2826, y: 460 },
      { kind: 'amphora-cluster', x: 3010, y: 460 },
    ];

    const pillars = [310, 740, 1340, 1840, 2400, 2740, 3020];

    return {
      levelIndex: 7,
      phaseIndex: 6,
      sunTheme: 'moving',
      sunWindows: [{ x: 1875, y: 295, rx: 24, ry: 24 }],
      movingSun,
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 7 · Phase 6',
      subtitle: 'The Heliostat Master Test',
      worldWidth: 3080,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 2870, y: 300, w: 128, h: 162 },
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
