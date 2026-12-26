(function () {
  window.CH = window.CH || {};

  // Level 9 – Master of Sun and Polarity (Expert · Grand Finale)
  // Phase 6 – The Master Kiln Trial
  //
  // All major mechanics converge: 5 mirrors, 3 collectors, 2 polarity bridges,
  // and thermal navigation across three trial wings:
  //   - WING 1 (West): Time pulsing vent tc-1, cross unstable slab u1 for Blue (-),
  //     lock Socket 1 (468, 456) to bridge Chasm 1 (520..820), then align M1 (+16.6°)
  //     -> Collector 1 (1160, 220), unsealing Gate 1 (1267, 288).
  //   - WING 2 (Center): Cross u2 over thermal pit tc-2 for Red (+), lock Socket 2
  //     (1768, 456) to bridge Chasm 2 (1820..2120), then route M2 (+35.9°) under
  //     Monolith obs-1 -> M3 (-27.7°) -> Collector 2 (2600, 210), unsealing Gate 2.
  //   - WING 3 (East): Route M4 (+19.5°) -> elevated M5 (+189.2° on balcony) ->
  //     Collector 3 (3280, 410), unsealing the Grand Master Kiln Gate (3397, 288)!
  window.CH.createLevel9Phase6 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l9p6-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // WING 1: West Pier (x: 36..520, y=500)
      { id: 'l9p6-w1-west', x: 36, y: 500, w: 484, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l9p6-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l9p6-u1', x: 244, y: 424, w: 96, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.3, respawnTime: 2.3 },
      { id: 'l9p6-loft-1', x: 364, y: 384, w: 122, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 1 (x: 520..820)
      { id: 'l9p6-pit-1', x: 520, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Wing 1 East + Wing 2 West (x: 820..1820, y=500)
      { id: 'l9p6-mid-pier', x: 820, y: 500, w: 1000, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l9p6-m1-dais', x: 836, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l9p6-lintel-1', x: 1260, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },

      // WING 2: Central Thermal Crossing -> Loft 2
      { id: 'l9p6-u2', x: 1410, y: 424, w: 98, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.3, respawnTime: 2.3 },
      { id: 'l9p6-loft-2', x: 1536, y: 380, w: 144, h: 24, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 2 (x: 1820..2120)
      { id: 'l9p6-pit-2', x: 1820, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Wing 2 East + Wing 3 (x: 2120..3720, y=500)
      { id: 'l9p6-east-pier', x: 2120, y: 500, w: 1600, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l9p6-m2-dais', x: 2136, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l9p6-obs-1', x: 2310, y: 80, w: 54, h: 290, type: 'obstacle', surface: 'stone' },
      { id: 'l9p6-m3-dais', x: 2386, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l9p6-lintel-2', x: 2700, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },

      // Wing 3: Mirror 4 + Elevated Balcony for Mirror 5 + Collector 3
      { id: 'l9p6-m4-dais', x: 2836, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l9p6-step-5', x: 2980, y: 416, w: 92, h: 20, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l9p6-balcony', x: 3080, y: 332, w: 160, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Ceremonial Grand Exit Dais & Gate Lintel
      { id: 'l9p6-gate-dais', x: 3360, y: 460, w: 360, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l9p6-lintel-exit', x: 3390, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l9p6-wall-right', x: 3680, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l9p6-gate-1',
        x: 1267,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l9p6-col-1'],
        requiresAllSockets: ['l9p6-sock-1'],
      },
      {
        id: 'l9p6-gate-2',
        x: 2707,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l9p6-col-1', 'l9p6-col-2'],
        requiresAllSockets: ['l9p6-sock-1', 'l9p6-sock-2'],
      },
      {
        id: 'l9p6-gate-exit',
        x: 3397,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l9p6-col-1', 'l9p6-col-2', 'l9p6-col-3'],
        requiresAllSockets: ['l9p6-sock-1', 'l9p6-sock-2'],
      },
    ];

    const thermalCracks = [
      { id: 'l9p6-tc-1', x: 174, y: 500, w: 92, h: 16, state: 'cool', cyclePeriod: 4.8, activeDuration: 1.9, warningDuration: 1.0, phaseOffset: 0.2 },
      { id: 'l9p6-tc-ch1', x: 526, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l9p6-tc-2', x: 1450, y: 500, w: 130, h: 16, state: 'active' },
      { id: 'l9p6-tc-ch2', x: 1826, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l9p6-tc-3', x: 2290, y: 500, w: 92, h: 16, state: 'cool', cyclePeriod: 4.6, activeDuration: 1.8, warningDuration: 0.9, phaseOffset: 1.0 },
    ];

    const polarityBlocks = [
      // Bridge 1: Blue (-) on loft-1 + Red (+) anchor across Chasm 1
      { id: 'l9p6-b-1', polarity: 'neg', x: 404, y: 340, w: 44, h: 44, homeX: 404, homeY: 340, minX: 290, maxX: 504, fixed: false },
      { id: 'l9p6-b-1-anchor', polarity: 'pos', x: 826, y: 456, w: 44, h: 44, homeX: 826, homeY: 456, minX: 826, maxX: 826, fixed: true },

      // Bridge 2: Red (+) on loft-2 + Blue (-) decoy + Blue (-) anchor across Chasm 2
      { id: 'l9p6-b-2', polarity: 'pos', x: 1588, y: 336, w: 44, h: 44, homeX: 1588, homeY: 336, minX: 1520, maxX: 1804, fixed: false },
      { id: 'l9p6-b-2-decoy', polarity: 'neg', x: 1640, y: 456, w: 44, h: 44, homeX: 1640, homeY: 456, minX: 1600, maxX: 1804, fixed: false },
      { id: 'l9p6-b-2-anchor', polarity: 'neg', x: 2126, y: 456, w: 44, h: 44, homeX: 2126, homeY: 456, minX: 2126, maxX: 2126, fixed: true },
    ];

    const bridgeSockets = [
      { id: 'l9p6-sock-1', x: 468, y: 456, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l9p6-b-1-anchor', bridgeId: 'l9p6-br-1', lockedBlockId: null, repelActive: false },
      { id: 'l9p6-sock-2', x: 1768, y: 456, w: 44, h: 44, expectedPolarity: 'pos', anchorId: 'l9p6-b-2-anchor', bridgeId: 'l9p6-br-2', lockedBlockId: null, repelActive: false },
    ];

    const polarityBridges = [
      { id: 'l9p6-br-1', x: 520, y: 500, w: 300, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
      { id: 'l9p6-br-2', x: 1820, y: 500, w: 300, h: 20, fromPolarity: 'pos', toPolarity: 'neg', active: false, progress: 0 },
    ];

    const mirrors = [
      {
        id: 'l9p6-m1',
        label: 'Trial Mirror 1',
        x: 900,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: -0.10, // aligns at +16.6° (+0.2894 rad)
        minAngle: -0.5,
        maxAngle: 1.1,
        receivesSunlight: true,
        sourceX: 800,
        sourceY: 124,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l9p6-m2',
        label: 'Trial Mirror 2',
        x: 2200,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: 0.14, // aligns at +35.9° (+0.6267 rad)
        minAngle: -0.4,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 2100,
        sourceY: 124,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l9p6-m3',
        label: 'Trial Mirror 3',
        x: 2450,
        y: 428,
        pedestalBaseY: 496,
        radius: 46,
        angle: 0.12, // aligns at -27.7° (-0.4841 rad)
        minAngle: -0.9,
        maxAngle: 0.8,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
      {
        id: 'l9p6-m4',
        label: 'Trial Mirror 4',
        x: 2900,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: -0.06, // aligns at +19.5° (+0.3399 rad)
        minAngle: -0.5,
        maxAngle: 1.1,
        receivesSunlight: true,
        sourceX: 2800,
        sourceY: 124,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l9p6-m5',
        label: 'Trial Mirror 5 (Balcony)',
        x: 3160,
        y: 260,
        pedestalBaseY: 332,
        radius: 46,
        angle: 2.75, // aligns at +189.2° (+3.3028 rad)
        minAngle: 2.4,
        maxAngle: 4.0,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l9p6-col-1',
        x: 1160,
        y: 220,
        radius: 44,
        kind: 'collector',
        label: 'Trial Collector I',
        stageLabel: 'TRIAL I',
        required: true,
        charge: 0,
        chargeTime: 1.6,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l9p6-gate-1',
      },
      {
        id: 'l9p6-col-2',
        x: 2600,
        y: 210,
        radius: 44,
        kind: 'collector',
        label: 'Trial Collector II',
        stageLabel: 'TRIAL II',
        required: true,
        charge: 0,
        chargeTime: 1.6,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l9p6-gate-2',
      },
      {
        id: 'l9p6-col-3',
        x: 3280,
        y: 410,
        radius: 44,
        kind: 'collector',
        label: 'Master Trial Collector III',
        stageLabel: 'TRIAL III',
        required: true,
        charge: 0,
        chargeTime: 1.6,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l9p6-gate-exit',
      },
    ];

    const conduits = [
      { id: 'l9p6-cond-1', triggerId: 'l9p6-col-1', points: [{ x: 1160, y: 172 }, { x: 1160, y: 120 }, { x: 3560, y: 120 }, { x: 3560, y: 240 }] },
      { id: 'l9p6-cond-2', triggerId: 'l9p6-col-2', points: [{ x: 2600, y: 162 }, { x: 2600, y: 146 }, { x: 3560, y: 146 }, { x: 3560, y: 290 }] },
      { id: 'l9p6-cond-3', triggerId: 'l9p6-col-3', points: [{ x: 3280, y: 458 }, { x: 3360, y: 458 }, { x: 3360, y: 420 }, { x: 3560, y: 420 }] },
    ];

    const shards = [
      { id: 'l9p6-s1', x: 292, y: 374, bob: 0.0 },
      { id: 'l9p6-s2', x: 670, y: 454, bob: 0.5 },
      { id: 'l9p6-s3', x: 900, y: 358, bob: 1.0 },
      { id: 'l9p6-s4', x: 1458, y: 374, bob: 1.5 },
      { id: 'l9p6-s5', x: 1608, y: 310, bob: 2.0 },
      { id: 'l9p6-s6', x: 1970, y: 454, bob: 2.5 },
      { id: 'l9p6-s7', x: 2450, y: 358, bob: 3.0 },
      { id: 'l9p6-s8', x: 2900, y: 358, bob: 3.5 },
      { id: 'l9p6-s9', x: 3160, y: 190, bob: 4.0 },
      { id: 'l9p6-s10', x: 3456, y: 412, bob: 4.5, isRelic: true },
    ];

    const pots = [
      { id: 'l9p6-p1', x: 146, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l9p6-p2', x: 1372, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l9p6-p3', x: 2776, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l9p6-p4', x: 3500, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l9p6-cp-1', x: 112, y: 500, lit: true, glow: 1 },
      { id: 'l9p6-cp-2', x: 1350, y: 500, lit: false, glow: 0 },
      { id: 'l9p6-cp-3', x: 2750, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l9p6-tablet-1',
        x: 334,
        y: 500,
        tag: 'Master Trial · IX-6',
        title: 'Five Mirrors, Three Collectors, Two Bridges',
        body: 'Everything you mastered converges here: build Bridge 1 (Blue -) and ignite Trial I (+16.6°) to open Wing 2!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l9p6-tablet-2',
        x: 1696,
        y: 500,
        tag: 'Wing 2 Relay',
        title: 'Bridge 2 & Monolith Relay',
        body: 'Build Bridge 2 (Red +), then aim Mirror 2 (+35.9°) beneath the stone monolith to Mirror 3 (-27.7°) to ignite Trial II!',
        prompt: 'Read Tip',
      },
      {
        id: 'l9p6-tablet-3',
        x: 2990,
        y: 500,
        tag: 'Wing 3 Finale',
        title: 'The Balcony Reflection',
        body: 'Aim Mirror 4 (+19.5°) up to the balcony Mirror 5 (+189°) to strike Trial III and unseal the Grand Master Kiln Gate!',
        prompt: 'Read Final Tip',
      },
    ];

    const glyphs = [
      { id: 'l9p6-g-s1', x: 490, y: 394, kind: 'bridge', label: 'BRIDGE 1 (- / +)', keys: ['E'] },
      { id: 'l9p6-g-m1', x: 900, y: 326, kind: 'mirror', label: 'TRIAL I ↗', keys: ['E', 'A/D'] },
      { id: 'l9p6-g-s2', x: 1790, y: 394, kind: 'bridge', label: 'BRIDGE 2 (+ / -)', keys: ['E'] },
      { id: 'l9p6-g-m2', x: 2200, y: 326, kind: 'mirror', label: 'UNDER STONE →', keys: ['E', 'A/D'] },
      { id: 'l9p6-g-m3', x: 2450, y: 326, kind: 'mirror', label: 'TRIAL II ↗', keys: ['E', 'A/D'] },
      { id: 'l9p6-g-m4', x: 2900, y: 326, kind: 'mirror', label: 'AIM UP ↗ M5', keys: ['E', 'A/D'] },
      { id: 'l9p6-g-m5', x: 3160, y: 158, kind: 'mirror', label: 'TRIAL III ↘', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 800, width: 136, skew: 36, alpha: 0.11, warm: true },
      { x: 2100, width: 136, skew: 36, alpha: 0.11, warm: true },
      { x: 2800, width: 136, skew: 36, alpha: 0.11, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'banner', x: 670, y: 124, len: 158, color: '#52a6f5' },
      { kind: 'mosaic-panel', x: 1020, y: 214, w: 132, h: 96 },
      { kind: 'banner', x: 1970, y: 124, len: 164, color: '#b87cf5' },
      { kind: 'banner', x: 3240, y: 124, len: 164, color: '#ffe08a' },
      { kind: 'kiln-gate', x: 3560, y: 460 },
      { kind: 'amphora-cluster', x: 3456, y: 460 },
      { kind: 'amphora-cluster', x: 3646, y: 460 },
    ];

    const pillars = [210, 440, 1060, 1600, 2540, 2980, 3360, 3660];

    return {
      levelIndex: 9,
      phaseIndex: 6,
      sunTheme: 'evening',
      sunWindows: [
        { x: 800, y: 124, rx: 32, ry: 22 },
        { x: 2100, y: 124, rx: 32, ry: 22 },
        { x: 2800, y: 124, rx: 32, ry: 22 },
      ],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 9 · Phase 6',
      subtitle: 'The Master Kiln Trial',
      worldWidth: 3720,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 3500, y: 300, w: 128, h: 162 },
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
