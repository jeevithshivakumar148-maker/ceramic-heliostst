(function () {
  window.CH = window.CH || {};

  // Level 10 – The Grand Sunlit Kiln (Final Level)
  // Phase 2 – The Golden Collector Network
  //
  // Four sunlight collectors positioned around the Grand Kiln must be activated
  // through four separate mirror reflection paths:
  //   - Path 1 (West Floor): Sun Window 1 -> M1 (+16.6°) -> Collector I (580, 220)
  //   - Path 2 (West Balcony): Sun Window 2 -> M2 (+49.8°) -> M3 (-9.8°) -> Collector II (1340, 210)
  //   - Path 3 (East Monolith): Sun Window 3 -> M4 (+35.9°) under obs-1 -> M5 (-25.9°) -> Collector III (2140, 200)
  //   - Path 4 (East Balcony): Sun Window 4 -> M6 (+24.8°) -> Collector IV (2580, 190)
  window.CH.createLevel10Phase2 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l10p2-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Grand Collector Hall Floor (x: 36..2980, y=500)
      { id: 'l10p2-floor', x: 36, y: 500, w: 2944, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l10p2-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Mirror Floor Daises
      { id: 'l10p2-m1-dais', x: 256, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l10p2-m3-dais', x: 1076, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l10p2-m4-dais', x: 1576, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l10p2-m5-dais', x: 1896, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },

      // West Balcony for Mirror 2 (x: 780..940, y=352)
      { id: 'l10p2-step-2', x: 676, y: 426, w: 92, h: 20, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l10p2-balcony-2', x: 780, y: 352, w: 160, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Grand Stone Monolith blocking direct Path 3 shortcut
      { id: 'l10p2-obs-1', x: 1790, y: 80, w: 54, h: 290, type: 'obstacle', surface: 'stone' },

      // East Balcony for Mirror 6 (x: 2280..2440, y=352)
      { id: 'l10p2-step-6', x: 2176, y: 426, w: 92, h: 20, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l10p2-balcony-6', x: 2280, y: 352, w: 160, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Ceremonial East Exit Dais & Gate Lintel
      { id: 'l10p2-gate-dais', x: 2620, y: 460, w: 360, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l10p2-gate-lintel', x: 2650, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l10p2-wall-right', x: 2940, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l10p2-gate',
        x: 2657,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l10p2-col-1', 'l10p2-col-2', 'l10p2-col-3', 'l10p2-col-4'],
      },
    ];

    const thermalCracks = [
      { id: 'l10p2-tc-1', x: 520, y: 500, w: 96, h: 16, state: 'cool', cyclePeriod: 5.0, activeDuration: 1.8, warningDuration: 1.0, phaseOffset: 0.2 },
      { id: 'l10p2-tc-2', x: 1410, y: 500, w: 96, h: 16, state: 'cool', cyclePeriod: 4.8, activeDuration: 1.8, warningDuration: 1.0, phaseOffset: 1.1 },
    ];

    const mirrors = [
      {
        id: 'l10p2-m1',
        label: 'Path 1 Mirror (West Floor)',
        x: 320,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: -0.10, // aligns at +16.6° (+0.2894 rad)
        minAngle: -0.5,
        maxAngle: 1.1,
        receivesSunlight: true,
        sourceX: 220,
        sourceY: 120,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l10p2-m2',
        label: 'Path 2 Mirror (West Balcony)',
        x: 860,
        y: 280,
        pedestalBaseY: 352,
        radius: 44,
        angle: 0.20, // aligns at +49.8° (+0.8699 rad)
        minAngle: -0.2,
        maxAngle: 1.4,
        receivesSunlight: true,
        sourceX: 792,
        sourceY: 104,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l10p2-m3',
        label: 'Path 2 Relay Mirror',
        x: 1140,
        y: 428,
        pedestalBaseY: 496,
        radius: 46,
        angle: 0.24, // aligns at -9.8° (-0.1711 rad)
        minAngle: -0.8,
        maxAngle: 0.8,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
      {
        id: 'l10p2-m4',
        label: 'Path 3 Mirror (East Floor)',
        x: 1640,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: 0.14, // aligns at +35.9° (+0.6267 rad)
        minAngle: -0.4,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 1540,
        sourceY: 120,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l10p2-m5',
        label: 'Path 3 Relay Mirror',
        x: 1960,
        y: 428,
        pedestalBaseY: 496,
        radius: 46,
        angle: 0.16, // aligns at -25.9° (-0.4513 rad)
        minAngle: -0.9,
        maxAngle: 0.8,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
      {
        id: 'l10p2-m6',
        label: 'Path 4 Mirror (East Balcony)',
        x: 2360,
        y: 280,
        pedestalBaseY: 352,
        radius: 44,
        angle: -0.06, // aligns at +24.8° (+0.4326 rad)
        minAngle: -0.4,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 2292,
        sourceY: 104,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l10p2-col-1',
        x: 580,
        y: 220,
        radius: 42,
        kind: 'collector',
        label: 'Golden Collector I',
        stageLabel: 'GOLD I',
        required: true,
        charge: 0,
        chargeTime: 1.6,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l10p2-gate',
      },
      {
        id: 'l10p2-col-2',
        x: 1340,
        y: 210,
        radius: 42,
        kind: 'collector',
        label: 'Golden Collector II',
        stageLabel: 'GOLD II',
        required: true,
        charge: 0,
        chargeTime: 1.6,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l10p2-gate',
      },
      {
        id: 'l10p2-col-3',
        x: 2140,
        y: 200,
        radius: 42,
        kind: 'collector',
        label: 'Golden Collector III',
        stageLabel: 'GOLD III',
        required: true,
        charge: 0,
        chargeTime: 1.6,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l10p2-gate',
      },
      {
        id: 'l10p2-col-4',
        x: 2580,
        y: 190,
        radius: 42,
        kind: 'collector',
        label: 'Golden Collector IV',
        stageLabel: 'GOLD IV',
        required: true,
        charge: 0,
        chargeTime: 1.6,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l10p2-gate',
      },
    ];

    const conduits = [
      { id: 'l10p2-cond-1', triggerId: 'l10p2-col-1', points: [{ x: 580, y: 174 }, { x: 580, y: 112 }, { x: 2800, y: 112 }, { x: 2800, y: 240 }] },
      { id: 'l10p2-cond-2', triggerId: 'l10p2-col-2', points: [{ x: 1340, y: 164 }, { x: 1340, y: 132 }, { x: 2800, y: 132 }, { x: 2800, y: 280 }] },
      { id: 'l10p2-cond-3', triggerId: 'l10p2-col-3', points: [{ x: 2140, y: 154 }, { x: 2140, y: 152 }, { x: 2800, y: 152 }, { x: 2800, y: 320 }] },
      { id: 'l10p2-cond-4', triggerId: 'l10p2-col-4', points: [{ x: 2580, y: 236 }, { x: 2580, y: 460 }, { x: 2620, y: 460 }, { x: 2620, y: 420 }, { x: 2800, y: 420 }] },
    ];

    const shards = [
      { id: 'l10p2-s1', x: 320, y: 358, bob: 0.0 },
      { id: 'l10p2-s2', x: 722, y: 378, bob: 0.5 },
      { id: 'l10p2-s3', x: 860, y: 210, bob: 1.0 },
      { id: 'l10p2-s4', x: 1140, y: 358, bob: 1.5 },
      { id: 'l10p2-s5', x: 1640, y: 358, bob: 2.0 },
      { id: 'l10p2-s6', x: 1960, y: 358, bob: 2.5 },
      { id: 'l10p2-s7', x: 2222, y: 378, bob: 3.0 },
      { id: 'l10p2-s8', x: 2360, y: 210, bob: 3.5 },
      { id: 'l10p2-s9', x: 2580, y: 454, bob: 4.0 },
      { id: 'l10p2-s10', x: 2716, y: 412, bob: 4.5, isRelic: true },
    ];

    const pots = [
      { id: 'l10p2-p1', x: 148, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l10p2-p2', x: 1250, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l10p2-p3', x: 2760, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l10p2-cp-1', x: 112, y: 500, lit: true, glow: 1 },
      { id: 'l10p2-cp-2', x: 1320, y: 500, lit: false, glow: 0 },
      { id: 'l10p2-cp-3', x: 2100, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l10p2-tablet-1',
        x: 204,
        y: 500,
        tag: 'Golden Network · X-2',
        title: 'Four Separate Sunlight Paths',
        body: 'Four Golden Collectors surround the Grand Kiln. Route Path 1 (+16.6°) to GOLD I, Path 2 (+50° -> -10°) to GOLD II, Path 3 (+36° -> -26°) to GOLD III, and Path 4 (+25°) to GOLD IV!',
        prompt: 'Inspect Tablet',
      },
    ];

    const glyphs = [
      { id: 'l10p2-g-m1', x: 320, y: 326, kind: 'mirror', label: 'GOLD I ↗', keys: ['E', 'A/D'] },
      { id: 'l10p2-g-m2', x: 860, y: 178, kind: 'mirror', label: 'DOWN ↘ M3', keys: ['E', 'A/D'] },
      { id: 'l10p2-g-m3', x: 1140, y: 326, kind: 'mirror', label: 'GOLD II ↗', keys: ['E', 'A/D'] },
      { id: 'l10p2-g-m4', x: 1640, y: 326, kind: 'mirror', label: 'UNDER STONE →', keys: ['E', 'A/D'] },
      { id: 'l10p2-g-m5', x: 1960, y: 326, kind: 'mirror', label: 'GOLD III ↗', keys: ['E', 'A/D'] },
      { id: 'l10p2-g-m6', x: 2360, y: 178, kind: 'mirror', label: 'GOLD IV ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 220, width: 136, skew: 36, alpha: 0.11, warm: true },
      { x: 792, width: 136, skew: 36, alpha: 0.11, warm: true },
      { x: 1540, width: 136, skew: 36, alpha: 0.11, warm: true },
      { x: 2292, width: 136, skew: 36, alpha: 0.11, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'mosaic-panel', x: 450, y: 214, w: 132, h: 96 },
      { kind: 'banner', x: 1020, y: 124, len: 164, color: '#ffd35c' },
      { kind: 'banner', x: 1817, y: 260, len: 124, color: '#fff0a8' },
      { kind: 'kiln-gate', x: 2800, y: 460 },
      { kind: 'amphora-cluster', x: 2716, y: 460 },
      { kind: 'amphora-cluster', x: 2886, y: 460 },
    ];

    const pillars = [420, 990, 1480, 2060, 2500, 2920];

    return {
      levelIndex: 10,
      phaseIndex: 2,
      sunTheme: 'noon',
      sunWindows: [
        { x: 220, y: 120, rx: 32, ry: 22 },
        { x: 792, y: 104, rx: 32, ry: 22 },
        { x: 1540, y: 120, rx: 32, ry: 22 },
        { x: 2292, y: 104, rx: 32, ry: 22 },
      ],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 10 · Phase 2',
      subtitle: 'The Golden Collector Network',
      worldWidth: 2980,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 2740, y: 300, w: 128, h: 162 },
      killY: 820,
      platforms,
      doors,
      thermalCracks,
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
