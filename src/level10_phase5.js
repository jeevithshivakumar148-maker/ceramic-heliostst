(function () {
  window.CH = window.CH || {};

  // Level 10 – The Grand Sunlit Kiln (Final Level)
  // Phase 5 – The Ultimate Sunlight Assembly
  //
  // Restore all five mirrors, four collectors, two polarity bridges, and thermal
  // pathways to prepare the Grand Kiln for its final awakening:
  //   - HALL 1 (West): Time pulsing vent tc-1, cross u1 for Blue (-), build
  //     Bridge 1 (520..820), align M1 (+14.2°) -> Collector 1 (1140, 220).
  //   - HALL 2 (Center): Cross u2 over magma pit tc-2 for Red (+), build
  //     Bridge 2 (1820..2120), route M2 (+35.9°) under obs-1 -> M3 (-28.6°) ->
  //     Collector 2 (2580, 210).
  //   - HALL 3 (East): Align M4 (+13.5°) -> Collector 3 (3120, 210), climb to
  //     balcony M5 (+23.9°) -> Collector 4 (3440, 180) to unseal the Exit Gate!
  window.CH.createLevel10Phase5 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l10p5-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // HALL 1: West Pier (x: 36..520, y=500)
      { id: 'l10p5-h1-west', x: 36, y: 500, w: 484, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l10p5-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l10p5-u1', x: 244, y: 424, w: 96, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.3, respawnTime: 2.2 },
      { id: 'l10p5-loft-1', x: 364, y: 384, w: 122, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 1 (x: 520..820)
      { id: 'l10p5-pit-1', x: 520, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Hall 1 East + Hall 2 West (x: 820..1820, y=500)
      { id: 'l10p5-mid-pier', x: 820, y: 500, w: 1000, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l10p5-m1-dais', x: 856, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l10p5-lintel-1', x: 1250, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l10p5-u2', x: 1410, y: 424, w: 98, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.3, respawnTime: 2.2 },
      { id: 'l10p5-loft-2', x: 1536, y: 380, w: 144, h: 24, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 2 (x: 1820..2120)
      { id: 'l10p5-pit-2', x: 1820, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Hall 2 East + Hall 3 Sanctuary (x: 2120..3800, y=500)
      { id: 'l10p5-east-pier', x: 2120, y: 500, w: 1680, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l10p5-m2-dais', x: 2136, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l10p5-obs-1', x: 2300, y: 80, w: 54, h: 290, type: 'obstacle', surface: 'stone' },
      { id: 'l10p5-m3-dais', x: 2376, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l10p5-lintel-2', x: 2680, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },

      // Hall 3: Mirror 4 + Balcony Mirror 5
      { id: 'l10p5-m4-dais', x: 2836, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l10p5-step-5', x: 3040, y: 416, w: 92, h: 20, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l10p5-balcony', x: 3180, y: 332, w: 160, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Ceremonial Ultimate Exit Dais & Gate Lintel
      { id: 'l10p5-gate-dais', x: 3500, y: 460, w: 300, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l10p5-lintel-exit', x: 3530, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l10p5-wall-right', x: 3760, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l10p5-gate-1',
        x: 1257,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l10p5-col-1'],
        requiresAllSockets: ['l10p5-sock-1'],
      },
      {
        id: 'l10p5-gate-2',
        x: 2687,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l10p5-col-1', 'l10p5-col-2'],
        requiresAllSockets: ['l10p5-sock-1', 'l10p5-sock-2'],
      },
      {
        id: 'l10p5-gate-exit',
        x: 3537,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l10p5-col-1', 'l10p5-col-2', 'l10p5-col-3', 'l10p5-col-4'],
        requiresAllSockets: ['l10p5-sock-1', 'l10p5-sock-2'],
      },
    ];

    const thermalCracks = [
      { id: 'l10p5-tc-1', x: 174, y: 500, w: 92, h: 16, state: 'cool', cyclePeriod: 4.8, activeDuration: 1.9, warningDuration: 1.0, phaseOffset: 0.2 },
      { id: 'l10p5-tc-ch1', x: 526, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l10p5-tc-2', x: 1450, y: 500, w: 130, h: 16, state: 'active' },
      { id: 'l10p5-tc-ch2', x: 1826, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l10p5-tc-3', x: 2290, y: 500, w: 92, h: 16, state: 'cool', cyclePeriod: 4.6, activeDuration: 1.8, warningDuration: 0.9, phaseOffset: 1.0 },
    ];

    const polarityBlocks = [
      { id: 'l10p5-b-1', polarity: 'neg', x: 404, y: 340, w: 44, h: 44, homeX: 404, homeY: 340, minX: 290, maxX: 504, fixed: false },
      { id: 'l10p5-b-1-anchor', polarity: 'pos', x: 826, y: 456, w: 44, h: 44, homeX: 826, homeY: 456, minX: 826, maxX: 826, fixed: true },

      { id: 'l10p5-b-2', polarity: 'pos', x: 1588, y: 336, w: 44, h: 44, homeX: 1588, homeY: 336, minX: 1520, maxX: 1804, fixed: false },
      { id: 'l10p5-b-2-decoy', polarity: 'neg', x: 1640, y: 456, w: 44, h: 44, homeX: 1640, homeY: 456, minX: 1600, maxX: 1804, fixed: false },
      { id: 'l10p5-b-2-anchor', polarity: 'neg', x: 2126, y: 456, w: 44, h: 44, homeX: 2126, homeY: 456, minX: 2126, maxX: 2126, fixed: true },
    ];

    const bridgeSockets = [
      { id: 'l10p5-sock-1', x: 468, y: 456, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l10p5-b-1-anchor', bridgeId: 'l10p5-br-1', lockedBlockId: null, repelActive: false },
      { id: 'l10p5-sock-2', x: 1768, y: 456, w: 44, h: 44, expectedPolarity: 'pos', anchorId: 'l10p5-b-2-anchor', bridgeId: 'l10p5-br-2', lockedBlockId: null, repelActive: false },
    ];

    const polarityBridges = [
      { id: 'l10p5-br-1', x: 520, y: 500, w: 300, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
      { id: 'l10p5-br-2', x: 1820, y: 500, w: 300, h: 20, fromPolarity: 'pos', toPolarity: 'neg', active: false, progress: 0 },
    ];

    const mirrors = [
      {
        id: 'l10p5-m1',
        label: 'Assembly Mirror 1',
        x: 920,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: -0.10, // aligns at +14.2° (+0.2481 rad)
        minAngle: -0.5,
        maxAngle: 1.1,
        receivesSunlight: true,
        sourceX: 820,
        sourceY: 110,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l10p5-m2',
        label: 'Assembly Mirror 2',
        x: 2200,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: 0.14, // aligns at +35.9° (+0.6267 rad)
        minAngle: -0.4,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 2100,
        sourceY: 110,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l10p5-m3',
        label: 'Assembly Mirror 3',
        x: 2440,
        y: 428,
        pedestalBaseY: 496,
        radius: 46,
        angle: 0.12, // aligns at -28.6° (-0.5000 rad)
        minAngle: -0.9,
        maxAngle: 0.8,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
      {
        id: 'l10p5-m4',
        label: 'Assembly Mirror 4',
        x: 2900,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: -0.10, // aligns at +13.5° (+0.2363 rad)
        minAngle: -0.5,
        maxAngle: 1.1,
        receivesSunlight: true,
        sourceX: 2800,
        sourceY: 110,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l10p5-m5',
        label: 'Assembly Mirror 5 (Balcony)',
        x: 3260,
        y: 260,
        pedestalBaseY: 332,
        radius: 44,
        angle: -0.06, // aligns at +23.9° (+0.4176 rad)
        minAngle: -0.4,
        maxAngle: 1.1,
        receivesSunlight: true,
        sourceX: 3192,
        sourceY: 104,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l10p5-col-1',
        x: 1140,
        y: 220,
        radius: 42,
        kind: 'collector',
        label: 'Assembly Collector I',
        stageLabel: 'ULT I',
        required: true,
        charge: 0,
        chargeTime: 1.5,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l10p5-gate-1',
      },
      {
        id: 'l10p5-col-2',
        x: 2580,
        y: 210,
        radius: 42,
        kind: 'collector',
        label: 'Assembly Collector II',
        stageLabel: 'ULT II',
        required: true,
        charge: 0,
        chargeTime: 1.5,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l10p5-gate-2',
      },
      {
        id: 'l10p5-col-3',
        x: 3120,
        y: 210,
        radius: 42,
        kind: 'collector',
        label: 'Assembly Collector III',
        stageLabel: 'ULT III',
        required: true,
        charge: 0,
        chargeTime: 1.5,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l10p5-gate-exit',
      },
      {
        id: 'l10p5-col-4',
        x: 3440,
        y: 180,
        radius: 42,
        kind: 'collector',
        label: 'Assembly Collector IV',
        stageLabel: 'ULT IV',
        required: true,
        charge: 0,
        chargeTime: 1.5,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l10p5-gate-exit',
      },
    ];

    const conduits = [
      { id: 'l10p5-cond-1', triggerId: 'l10p5-col-1', points: [{ x: 1140, y: 174 }, { x: 1140, y: 110 }, { x: 3660, y: 110 }, { x: 3660, y: 220 }] },
      { id: 'l10p5-cond-2', triggerId: 'l10p5-col-2', points: [{ x: 2580, y: 164 }, { x: 2580, y: 132 }, { x: 3660, y: 132 }, { x: 3660, y: 260 }] },
      { id: 'l10p5-cond-3', triggerId: 'l10p5-col-3', points: [{ x: 3120, y: 164 }, { x: 3120, y: 152 }, { x: 3660, y: 152 }, { x: 3660, y: 300 }] },
      { id: 'l10p5-cond-4', triggerId: 'l10p5-col-4', points: [{ x: 3440, y: 226 }, { x: 3440, y: 460 }, { x: 3500, y: 460 }, { x: 3500, y: 420 }, { x: 3660, y: 420 }] },
    ];

    const shards = [
      { id: 'l10p5-s1', x: 292, y: 374, bob: 0.0 },
      { id: 'l10p5-s2', x: 670, y: 454, bob: 0.5 },
      { id: 'l10p5-s3', x: 920, y: 358, bob: 1.0 },
      { id: 'l10p5-s4', x: 1458, y: 374, bob: 1.5 },
      { id: 'l10p5-s5', x: 1608, y: 310, bob: 2.0 },
      { id: 'l10p5-s6', x: 1970, y: 454, bob: 2.5 },
      { id: 'l10p5-s7', x: 2440, y: 358, bob: 3.0 },
      { id: 'l10p5-s8', x: 2900, y: 358, bob: 3.5 },
      { id: 'l10p5-s9', x: 3260, y: 190, bob: 4.0 },
      { id: 'l10p5-s10', x: 3590, y: 412, bob: 4.5, isRelic: true },
    ];

    const pots = [
      { id: 'l10p5-p1', x: 146, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l10p5-p2', x: 1372, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l10p5-p3', x: 2776, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l10p5-p4', x: 3630, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l10p5-cp-1', x: 112, y: 500, lit: true, glow: 1 },
      { id: 'l10p5-cp-2', x: 1350, y: 500, lit: false, glow: 0 },
      { id: 'l10p5-cp-3', x: 2750, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l10p5-tablet-1',
        x: 334,
        y: 500,
        tag: 'Ultimate Assembly · X-5',
        title: 'Prepare the Grand Kiln',
        body: 'Restore all five mirrors, four collectors, two polarity bridges, and thermal pathways across the three assembly halls to prepare the Grand Sunlit Kiln!',
        prompt: 'Inspect Tablet',
      },
    ];

    const glyphs = [
      { id: 'l10p5-g-s1', x: 490, y: 394, kind: 'bridge', label: 'BRIDGE 1 (- / +)', keys: ['E'] },
      { id: 'l10p5-g-m1', x: 920, y: 326, kind: 'mirror', label: 'ULT I ↗', keys: ['E', 'A/D'] },
      { id: 'l10p5-g-s2', x: 1790, y: 394, kind: 'bridge', label: 'BRIDGE 2 (+ / -)', keys: ['E'] },
      { id: 'l10p5-g-m2', x: 2200, y: 326, kind: 'mirror', label: 'UNDER STONE →', keys: ['E', 'A/D'] },
      { id: 'l10p5-g-m3', x: 2440, y: 326, kind: 'mirror', label: 'ULT II ↗', keys: ['E', 'A/D'] },
      { id: 'l10p5-g-m4', x: 2900, y: 326, kind: 'mirror', label: 'ULT III ↗', keys: ['E', 'A/D'] },
      { id: 'l10p5-g-m5', x: 3260, y: 158, kind: 'mirror', label: 'ULT IV ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 820, width: 136, skew: 36, alpha: 0.11, warm: true },
      { x: 2100, width: 136, skew: 36, alpha: 0.11, warm: true },
      { x: 2800, width: 136, skew: 36, alpha: 0.11, warm: true },
      { x: 3192, width: 136, skew: 36, alpha: 0.11, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'banner', x: 670, y: 124, len: 158, color: '#52a6f5' },
      { kind: 'banner', x: 1970, y: 124, len: 164, color: '#ffd35c' },
      { kind: 'banner', x: 3340, y: 124, len: 164, color: '#fff0a8' },
      { kind: 'kiln-gate', x: 3660, y: 460 },
      { kind: 'amphora-cluster', x: 3590, y: 460 },
      { kind: 'amphora-cluster', x: 3730, y: 460 },
    ];

    const pillars = [210, 440, 1060, 1600, 2540, 2980, 3440, 3740];

    return {
      levelIndex: 10,
      phaseIndex: 5,
      sunTheme: 'noon',
      sunWindows: [
        { x: 820, y: 110, rx: 32, ry: 22 },
        { x: 2100, y: 110, rx: 32, ry: 22 },
        { x: 2800, y: 110, rx: 32, ry: 22 },
        { x: 3192, y: 104, rx: 32, ry: 22 },
      ],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 10 · Phase 5',
      subtitle: 'The Ultimate Sunlight Assembly',
      worldWidth: 3800,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 3600, y: 300, w: 128, h: 162 },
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
