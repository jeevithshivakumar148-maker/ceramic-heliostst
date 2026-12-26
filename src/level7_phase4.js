(function () {
  window.CH = window.CH || {};

  // Level 7 – Advanced Heliostat Chambers (Hard)
  // Phase 4 – Multiple Sunlight Routes
  //
  // Four adjustable heliostat mirrors must be coordinated to establish two
  // completely independent sunlight routes for separate collectors:
  //   - Route 1 (West): Skylight (340, 124) -> M1 (440, 444 -> +36.3°) beneath
  //     Obs 1 -> M2 (880, 444 -> -16.7°) -> Collector 1 (1160, 260).
  //   - Route 2 (East): Skylight (1420, 124) -> M3 (1520, 444 -> +36.3°) beneath
  //     Obs 2 -> M4 (1980, 444 -> -15.8°) -> Collector 2 (2280, 260).
  //
  // Both collectors feed twin conduits into the Twin Route Gate (2457, 348)!
  window.CH.createLevel7Phase4 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l7p4-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Continuous main gallery floor
      { id: 'l7p4-floor-main', x: 36, y: 560, w: 2800, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l7p4-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Mirror 1 Dais (x: 440)
      { id: 'l7p4-m1-step-l', x: 308, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l7p4-m1-dais', x: 366, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l7p4-m1-step-r', x: 514, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Route 1 Hanging Obstacle (x: 640..694, y: 80..400; 160px headroom below!)
      { id: 'l7p4-obs-1', x: 640, y: 80, w: 54, h: 320, type: 'obstacle', surface: 'stone' },

      // Mirror 2 Dais (x: 880)
      { id: 'l7p4-m2-step-l', x: 748, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l7p4-m2-dais', x: 806, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l7p4-m2-step-r', x: 954, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Center Wing Divider separating Route 1 & Route 2
      { id: 'l7p4-divider', x: 1280, y: 80, w: 54, h: 300, type: 'wall', surface: 'stone' },
      { id: 'l7p4-mid-rack', x: 1244, y: 472, w: 126, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // Mirror 3 Dais (x: 1520)
      { id: 'l7p4-m3-step-l', x: 1388, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l7p4-m3-dais', x: 1446, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l7p4-m3-step-r', x: 1594, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Route 2 Hanging Obstacle (x: 1740..1794, y: 80..400; 160px headroom below!)
      { id: 'l7p4-obs-2', x: 1740, y: 80, w: 54, h: 320, type: 'obstacle', surface: 'stone' },

      // Mirror 4 Dais (x: 1980)
      { id: 'l7p4-m4-step-l', x: 1848, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l7p4-m4-dais', x: 1906, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l7p4-m4-step-r', x: 2054, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Ceremonial East Exit Dais & Sealed Gate Lintel
      { id: 'l7p4-gate-dais', x: 2420, y: 520, w: 416, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l7p4-gate-lintel', x: 2450, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l7p4-wall-right', x: 2796, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l7p4-routes-door',
        x: 2457,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l7p4-col-1', 'l7p4-col-2'],
      },
    ];

    const mirrors = [
      {
        id: 'l7p4-m1',
        label: 'Route 1 · Mirror 1',
        x: 440,
        y: 444,
        pedestalBaseY: 512,
        radius: 44,
        angle: 0.14, // aligns at ~+36.3°
        minAngle: -0.4,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 340,
        sourceY: 124,
        incomingDir: { x: 0.298, y: 0.954 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l7p4-m2',
        label: 'Route 1 · Mirror 2',
        x: 880,
        y: 444,
        pedestalBaseY: 512,
        radius: 46,
        angle: 0.22, // aligns at ~-16.7°
        minAngle: -0.8,
        maxAngle: 0.8,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
      {
        id: 'l7p4-m3',
        label: 'Route 2 · Mirror 3',
        x: 1520,
        y: 444,
        pedestalBaseY: 512,
        radius: 44,
        angle: 0.14, // aligns at ~+36.3°
        minAngle: -0.4,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 1420,
        sourceY: 124,
        incomingDir: { x: 0.298, y: 0.954 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l7p4-m4',
        label: 'Route 2 · Mirror 4',
        x: 1980,
        y: 444,
        pedestalBaseY: 512,
        radius: 46,
        angle: 0.22, // aligns at ~-15.8°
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
        id: 'l7p4-col-1',
        x: 1160,
        y: 260,
        radius: 44,
        kind: 'collector',
        label: 'Route 1 Collector',
        stageLabel: 'ROUTE 1',
        required: true,
        charge: 0,
        chargeTime: 1.8,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l7p4-routes-door',
      },
      {
        id: 'l7p4-col-2',
        x: 2280,
        y: 260,
        radius: 44,
        kind: 'collector',
        label: 'Route 2 Collector',
        stageLabel: 'ROUTE 2',
        required: true,
        charge: 0,
        chargeTime: 1.8,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l7p4-routes-door',
      },
    ];

    const conduits = [
      {
        id: 'l7p4-cond-1',
        triggerId: 'l7p4-col-1',
        points: [
          { x: 1160, y: 212 },
          { x: 1160, y: 136 },
          { x: 2630, y: 136 },
          { x: 2630, y: 268 },
        ],
      },
      {
        id: 'l7p4-cond-2',
        triggerId: 'l7p4-col-2',
        points: [
          { x: 2280, y: 308 },
          { x: 2280, y: 500 },
          { x: 2420, y: 500 },
          { x: 2420, y: 444 },
          { x: 2630, y: 444 },
        ],
      },
    ];

    const shards = [
      { id: 'l7p4-s1', x: 210, y: 514, bob: 0.0 },
      { id: 'l7p4-s2', x: 440, y: 374, bob: 0.6 },
      { id: 'l7p4-s3', x: 667, y: 454, bob: 1.2 },
      { id: 'l7p4-s4', x: 880, y: 374, bob: 1.8 },
      { id: 'l7p4-s5', x: 1307, y: 422, bob: 2.4 },
      { id: 'l7p4-s6', x: 1520, y: 374, bob: 3.0 },
      { id: 'l7p4-s7', x: 1767, y: 454, bob: 3.6 },
      { id: 'l7p4-s8', x: 1980, y: 374, bob: 4.2 },
      { id: 'l7p4-s9', x: 2280, y: 514, bob: 4.8 },
      { id: 'l7p4-s10', x: 2520, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l7p4-p1', x: 288, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l7p4-p2', x: 1180, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l7p4-p3', x: 2566, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l7p4-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l7p4-cp-mid', x: 1200, y: 560, lit: false, glow: 0 },
      { id: 'l7p4-cp-east', x: 2360, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l7p4-tablet-1',
        x: 244,
        y: 560,
        tag: 'Heliostat Log · VII-4',
        title: 'Four Mirrors, Two Routes',
        body: 'Route 1 and Route 2 each require a two-mirror bounce beneath their hanging stone monolith. Align Mirror 1 (+36°) and Mirror 2 (-17°) first!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l7p4-tablet-2',
        x: 1344,
        y: 560,
        tag: 'East Route Note',
        title: 'Mirror 3 & Mirror 4',
        body: 'Now coordinate Mirror 3 (+36°) beneath Obstacle 2 into Mirror 4 (-16°) to ignite Collector 2 and unseal the Twin Route Gate!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l7p4-g-m1', x: 440, y: 340, kind: 'mirror', label: 'R1 · UNDER STONE →', keys: ['E', 'A/D'] },
      { id: 'l7p4-g-m2', x: 880, y: 340, kind: 'mirror', label: 'R1 · TO COLLECTOR 1 ↗', keys: ['E', 'A/D'] },
      { id: 'l7p4-g-m3', x: 1520, y: 340, kind: 'mirror', label: 'R2 · UNDER STONE →', keys: ['E', 'A/D'] },
      { id: 'l7p4-g-m4', x: 1980, y: 340, kind: 'mirror', label: 'R2 · TO COLLECTOR 2 ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 340, width: 136, skew: 36, alpha: 0.1, warm: true },
      { x: 1420, width: 136, skew: 36, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 320, y: 124, len: 158, color: '#52c4e8' },
      { kind: 'mosaic-panel', x: 980, y: 214, w: 142, h: 104 },
      { kind: 'banner', x: 2100, y: 124, len: 164, color: '#4cb58a' },
      { kind: 'kiln-gate', x: 2630, y: 520 },
      { kind: 'amphora-cluster', x: 2528, y: 520 },
      { kind: 'amphora-cluster', x: 2732, y: 520 },
    ];

    const pillars = [310, 1080, 1307, 2140, 2420, 2776];

    return {
      levelIndex: 7,
      phaseIndex: 4,
      sunTheme: 'default',
      sunWindows: [
        { x: 340, y: 124, rx: 32, ry: 22 },
        { x: 1420, y: 124, rx: 32, ry: 22 },
      ],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 7 · Phase 4',
      subtitle: 'Multiple Sunlight Routes',
      worldWidth: 2836,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2570, y: 360, w: 128, h: 162 },
      killY: 820,
      platforms,
      doors,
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
