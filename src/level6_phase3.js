(function () {
  window.CH = window.CH || {};

  // Level 6 – Dual Collector Challenge (Hard)
  // Phase 3 – Second Collector Activation
  //
  // Establishes two distinct sunlight paths across lower and elevated chambers:
  //   - Path 1 (Lower Wing): Skylight (360, 124) -> Mirror 1 (460, 492 -> +26.2°)
  //     -> First Collector (880, 320).
  //   - Path 2 (Elevated Skyway): Climb stepped terraces (y=560 -> 472 -> 384 -> 296)
  //     to reach the Elevated Mirror Platform (1120..1360, y=296). Aim Elevated
  //     Mirror 2 (1240, 228 -> +35.6°) down-right to East Terrace Mirror 3 (1640, 360
  //     -> -1.5°) to ignite Second Collector (2000, 220)!
  window.CH.createLevel6Phase3 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l6p3-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Continuous main basalt gallery floor
      { id: 'l6p3-floor-main', x: 36, y: 560, w: 2560, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l6p3-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Lower Mirror 1 Dais (x: 460)
      { id: 'l6p3-m1-dais', x: 396, y: 556, w: 128, h: 4, type: 'glazed', surface: 'stone' },

      // Center Overhead Divider separating Path 1 & Path 2 (180px headroom below!)
      { id: 'l6p3-divider', x: 1000, y: 100, w: 54, h: 280, type: 'wall', surface: 'stone' },

      // Ascent Steps to the Elevated Mirror Platform (max step-up = 88px!)
      { id: 'l6p3-step-1', x: 760, y: 472, w: 112, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l6p3-step-2', x: 916, y: 384, w: 118, h: 20, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l6p3-elevated-m2', x: 1120, y: 296, w: 240, h: 26, type: 'glazed', surface: 'stone', oneWay: true },

      // East Terrace holding Mirror 3 (y=428, step-up 80px via east-step)
      { id: 'l6p3-east-step', x: 1416, y: 492, w: 96, h: 68, type: 'stone', surface: 'stone' },
      { id: 'l6p3-m3-terrace', x: 1512, y: 428, w: 256, h: 132, type: 'glazed', surface: 'stone' },

      // Stone Obstacle Baffle between M2 & Collector 2 (blocks direct M2 -> Col 2, forces M3 bounce!)
      { id: 'l6p3-obs-high', x: 1614, y: 80, w: 52, h: 170, type: 'obstacle', surface: 'stone' },

      // Ceremonial East Exit Dais & Sealed Gate Lintel
      { id: 'l6p3-gate-dais', x: 2180, y: 520, w: 416, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l6p3-gate-lintel', x: 2210, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l6p3-wall-right', x: 2556, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l6p3-dual-door',
        x: 2217,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l6p3-col-1', 'l6p3-col-2'],
      },
    ];

    const mirrors = [
      {
        id: 'l6p3-m1',
        label: 'Lower Hall Mirror',
        x: 460,
        y: 492,
        pedestalBaseY: 556,
        radius: 44,
        angle: -0.04, // aligns at ~+26.2°
        minAngle: -0.5,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 360,
        sourceY: 124,
        incomingDir: { x: 0.262, y: 0.965 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l6p3-m2',
        label: 'Elevated Skyway Mirror',
        x: 1240,
        y: 228,
        pedestalBaseY: 296,
        radius: 44,
        angle: 0.08, // aligns at ~+35.6°
        minAngle: -0.3,
        maxAngle: 1.3,
        receivesSunlight: true,
        sourceX: 1140,
        sourceY: 96,
        incomingDir: { x: 0.604, y: 0.797 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l6p3-m3',
        label: 'East Terrace Mirror',
        x: 1640,
        y: 360,
        pedestalBaseY: 428,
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
        id: 'l6p3-col-1',
        x: 880,
        y: 320,
        radius: 44,
        kind: 'collector',
        label: 'First Collector',
        stageLabel: 'PATH 1',
        required: true,
        charge: 0,
        chargeTime: 1.8,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l6p3-dual-door',
      },
      {
        id: 'l6p3-col-2',
        x: 2000,
        y: 220,
        radius: 44,
        kind: 'collector',
        label: 'Second Collector',
        stageLabel: 'PATH 2',
        required: true,
        charge: 0,
        chargeTime: 1.8,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l6p3-dual-door',
      },
    ];

    const conduits = [
      {
        id: 'l6p3-cond-1',
        triggerId: 'l6p3-col-1',
        points: [
          { x: 880, y: 272 },
          { x: 880, y: 140 },
          { x: 2390, y: 140 },
          { x: 2390, y: 268 },
        ],
      },
      {
        id: 'l6p3-cond-2',
        triggerId: 'l6p3-col-2',
        points: [
          { x: 2000, y: 268 },
          { x: 2000, y: 500 },
          { x: 2180, y: 500 },
          { x: 2180, y: 444 },
          { x: 2390, y: 444 },
        ],
      },
    ];

    const shards = [
      { id: 'l6p3-s1', x: 210, y: 514, bob: 0.0 },
      { id: 'l6p3-s2', x: 460, y: 422, bob: 0.6 },
      { id: 'l6p3-s3', x: 816, y: 422, bob: 1.2 },
      { id: 'l6p3-s4', x: 974, y: 334, bob: 1.8 },
      { id: 'l6p3-s5', x: 1240, y: 158, bob: 2.4 },
      { id: 'l6p3-s6', x: 1464, y: 442, bob: 3.0 },
      { id: 'l6p3-s7', x: 1640, y: 290, bob: 3.6 },
      { id: 'l6p3-s8', x: 1880, y: 514, bob: 4.2 },
      { id: 'l6p3-s9', x: 2060, y: 514, bob: 4.8 },
      { id: 'l6p3-s10', x: 2280, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l6p3-p1', x: 288, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l6p3-p2', x: 1170, y: 296, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 296 },
      { id: 'l6p3-p3', x: 2326, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l6p3-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l6p3-cp-mid', x: 1080, y: 560, lit: false, glow: 0 },
      { id: 'l6p3-cp-east', x: 2120, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l6p3-tablet-1',
        x: 244,
        y: 560,
        tag: 'Dual Collector Log · III',
        title: 'Two Sunlight Paths',
        body: 'Ignite Collector 1 from the Lower Hall Mirror, then climb the stepped scaffolding to reach the Elevated Skyway Mirror and establish Path 2!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l6p3-tablet-2',
        x: 1320,
        y: 296,
        tag: 'Elevated Skyway',
        title: 'Relay to Terrace 3',
        body: 'The upper stone baffle blocks any direct shot to Collector 2. Bounce the skyway beam down-right to Mirror 3 on the East Terrace, then upward into Collector 2!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l6p3-g-m1', x: 460, y: 390, kind: 'mirror', label: 'PATH 1 · COLLECTOR 1 →', keys: ['E', 'A/D'] },
      { id: 'l6p3-g-m2', x: 1240, y: 126, kind: 'mirror', label: 'PATH 2 · DOWN TO M3 ↘', keys: ['E', 'A/D'] },
      { id: 'l6p3-g-m3', x: 1640, y: 266, kind: 'mirror', label: 'UP TO COLLECTOR 2 ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 360, width: 136, skew: 38, alpha: 0.1, warm: true },
      { x: 1140, width: 130, skew: 44, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 320, y: 124, len: 158, color: '#3b8ad4' },
      { kind: 'mosaic-panel', x: 640, y: 246, w: 138, h: 102 },
      { kind: 'banner', x: 1860, y: 124, len: 164, color: '#4cb58a' },
      { kind: 'kiln-gate', x: 2390, y: 520 },
      { kind: 'amphora-cluster', x: 2288, y: 520 },
      { kind: 'amphora-cluster', x: 2492, y: 520 },
    ];

    const pillars = [310, 620, 1027, 1400, 1860, 2180, 2536];

    return {
      levelIndex: 6,
      phaseIndex: 3,
      sunTheme: 'default',
      sunWindows: [
        { x: 360, y: 124, rx: 32, ry: 22 },
        { x: 1140, y: 96, rx: 30, ry: 20 },
      ],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 6 · Phase 3',
      subtitle: 'Second Collector Activation',
      worldWidth: 2596,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2330, y: 360, w: 128, h: 162 },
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
