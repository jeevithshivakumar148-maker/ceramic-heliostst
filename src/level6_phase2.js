(function () {
  window.CH = window.CH || {};

  // Level 6 – Dual Collector Challenge (Hard)
  // Phase 2 – First Collector Activation
  //
  // Carved sandstone obstacle monoliths interrupt direct sunlight across the
  // West Collector hall:
  //   - Obstacle A (x: 760..816, y: 100..402) blocks any direct M1 -> Collector 1 ray.
  //   - Obstacle B (x: 1320..1376, y: 380..560) forces the second bounce upward.
  //
  // Redirect sunlight from Skylight (400, 124) -> Mirror 1 (520, 444 -> +35.4°)
  // beneath Obstacle A -> Mirror 2 (1060, 456 -> -10.4°) over Obstacle B ->
  // Collector 1 (1640, 220) to unseal the First Collector Gate!
  window.CH.createLevel6Phase2 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l6p2-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Continuous main basalt gallery floor
      { id: 'l6p2-floor-main', x: 36, y: 560, w: 2220, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l6p2-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Mirror 1 Dais (x: 520)
      { id: 'l6p2-m1-step-l', x: 388, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l6p2-m1-dais', x: 446, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l6p2-m1-step-r', x: 594, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Stone Obstacle A (hanging monolith blocking direct M1 -> Collector 1; 158px headroom below!)
      { id: 'l6p2-obs-a', x: 760, y: 100, w: 56, h: 302, type: 'obstacle', surface: 'stone' },

      // Mirror 2 Dais (x: 1060, slightly lower at y=524 so M1->M2 slopes cleanly)
      { id: 'l6p2-m2-step-l', x: 940, y: 540, w: 52, h: 20, type: 'stone', surface: 'stone' },
      { id: 'l6p2-m2-dais', x: 992, y: 524, w: 136, h: 36, type: 'glazed', surface: 'stone' },
      { id: 'l6p2-m2-step-r', x: 1128, y: 540, w: 52, h: 20, type: 'stone', surface: 'stone' },

      // Stone Obstacle B (floor monolith; jumpable via stepped rack or high jump!)
      { id: 'l6p2-obs-b-step', x: 1244, y: 472, w: 72, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l6p2-obs-b', x: 1320, y: 380, w: 56, h: 180, type: 'obstacle', surface: 'stone' },
      { id: 'l6p2-obs-b-step-r', x: 1380, y: 472, w: 72, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // Ceremonial East Exit Dais & Sealed Gate Lintel
      { id: 'l6p2-gate-dais', x: 1840, y: 520, w: 416, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l6p2-gate-lintel', x: 1870, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l6p2-wall-right', x: 2216, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l6p2-col1-door',
        x: 1877,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l6p2-col-1'],
      },
    ];

    const mirrors = [
      {
        id: 'l6p2-m1',
        label: 'West Obstacle Mirror',
        x: 520,
        y: 444,
        pedestalBaseY: 512,
        radius: 44,
        angle: 0.12, // starts aimed into Obstacle A; aligns at ~+35.4°
        minAngle: -0.4,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 400,
        sourceY: 124,
        incomingDir: { x: 0.351, y: 0.936 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l6p2-m2',
        label: 'East Relay Mirror',
        x: 1060,
        y: 456,
        pedestalBaseY: 524,
        radius: 46,
        angle: 0.24, // starts aimed into Obstacle B; aligns at ~-10.4°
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
        id: 'l6p2-col-1',
        x: 1640,
        y: 220,
        radius: 44,
        kind: 'collector',
        label: 'First Collector',
        stageLabel: 'COLLECTOR 1',
        required: true,
        charge: 0,
        chargeTime: 2.0,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l6p2-col1-door',
      },
    ];

    const conduits = [
      {
        id: 'l6p2-cond-1',
        triggerId: 'l6p2-col-1',
        points: [
          { x: 1640, y: 268 },
          { x: 1640, y: 500 },
          { x: 1840, y: 500 },
          { x: 1840, y: 444 },
          { x: 2050, y: 444 },
        ],
      },
    ];

    const shards = [
      { id: 'l6p2-s1', x: 210, y: 514, bob: 0.0 },
      { id: 'l6p2-s2', x: 340, y: 514, bob: 0.6 },
      { id: 'l6p2-s3', x: 520, y: 374, bob: 1.2 },
      { id: 'l6p2-s4', x: 788, y: 462, bob: 1.8 },
      { id: 'l6p2-s5', x: 1060, y: 386, bob: 2.4 },
      { id: 'l6p2-s6', x: 1280, y: 422, bob: 3.0 },
      { id: 'l6p2-s7', x: 1348, y: 332, bob: 3.6 },
      { id: 'l6p2-s8', x: 1560, y: 514, bob: 4.2 },
      { id: 'l6p2-s9', x: 1760, y: 514, bob: 4.8 },
      { id: 'l6p2-s10', x: 1940, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l6p2-p1', x: 284, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l6p2-p2', x: 880, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l6p2-p3', x: 1986, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l6p2-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l6p2-cp-mid', x: 880, y: 560, lit: false, glow: 0 },
      { id: 'l6p2-cp-east', x: 1796, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l6p2-tablet-1',
        x: 244,
        y: 560,
        tag: 'Dual Collector Log · II',
        title: 'Bypassing the Monoliths',
        body: 'Carved sandstone monoliths block direct sunlight from reaching the First Collector. Aim Mirror 1 low beneath Obstacle A into Mirror 2!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l6p2-tablet-2',
        x: 1188,
        y: 560,
        tag: 'Relay Note',
        title: 'Over the Floor Pillar',
        body: 'Angle Mirror 2 upward (-10°) to clear Obstacle B and ignite Collector 1. Climb the wooden step-racks to cross the monolith!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l6p2-g-m1', x: 520, y: 340, kind: 'mirror', label: 'UNDER OBSTACLE A →', keys: ['E', 'A/D'] },
      { id: 'l6p2-g-m2', x: 1060, y: 350, kind: 'mirror', label: 'OVER OBSTACLE B ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 400, width: 140, skew: 44, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 320, y: 124, len: 158, color: '#3b8ad4' },
      { kind: 'mosaic-panel', x: 1480, y: 210, w: 138, h: 102 },
      { kind: 'banner', x: 1740, y: 124, len: 164, color: '#d4943b' },
      { kind: 'kiln-gate', x: 2050, y: 520 },
      { kind: 'amphora-cluster', x: 1948, y: 520 },
      { kind: 'amphora-cluster', x: 2152, y: 520 },
    ];

    const pillars = [310, 680, 1200, 1840, 2196];

    return {
      levelIndex: 6,
      phaseIndex: 2,
      sunTheme: 'default',
      sunWindows: [{ x: 400, y: 124, rx: 32, ry: 22 }],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 6 · Phase 2',
      subtitle: 'First Collector Activation',
      worldWidth: 2256,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 1990, y: 360, w: 128, h: 162 },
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
