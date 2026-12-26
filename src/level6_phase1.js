(function () {
  window.CH = window.CH || {};

  // Level 6 – Dual Collector Challenge (Hard)
  // Phase 1 – Two Collector Discovery
  //
  // Introduces twin independent solar collectors (ALPHA and BETA) separated
  // by an overhead sanctuary divider (x: 1120..1174, y: 100..360):
  //   - Alpha Wing: Skylight (500, 124) -> Mirror 1 (580, 444 -> +25.0°) -> Alpha Collector (960, 260)
  //   - Beta Wing:  Skylight (1320, 124) -> Mirror 2 (1400, 444 -> +26.9°) -> Beta Collector (1780, 290)
  //
  // Both collectors track charge independently and power twin conduits into
  // the Dual Sanctuary Gate (1997, 348)!
  window.CH.createLevel6Phase1 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l6p1-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Continuous main basalt gallery floor
      { id: 'l6p1-floor-main', x: 36, y: 560, w: 2340, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l6p1-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Alpha Mirror Dais (x: 580)
      { id: 'l6p1-m1-step-l', x: 448, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l6p1-m1-dais', x: 506, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l6p1-m1-step-r', x: 654, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Overhead Divider between Alpha and Beta wings (200px headroom below!)
      { id: 'l6p1-wing-divider', x: 1120, y: 100, w: 54, h: 260, type: 'wall', surface: 'stone' },
      { id: 'l6p1-mid-rack', x: 1084, y: 472, w: 126, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // Beta Mirror Dais (x: 1400)
      { id: 'l6p1-m2-step-l', x: 1268, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l6p1-m2-dais', x: 1326, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l6p1-m2-step-r', x: 1474, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Ceremonial East Exit Dais & Sealed Gate Lintel
      { id: 'l6p1-gate-dais', x: 1960, y: 520, w: 416, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l6p1-gate-lintel', x: 1990, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l6p1-wall-right', x: 2336, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l6p1-dual-door',
        x: 1997,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l6p1-col-alpha', 'l6p1-col-beta'],
      },
    ];

    const mirrors = [
      {
        id: 'l6p1-m1',
        label: 'Alpha Wing Mirror',
        x: 580,
        y: 444,
        pedestalBaseY: 512,
        radius: 44,
        angle: -0.05, // starts tilted left; aligns at ~+25.0°
        minAngle: -0.6,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 500,
        sourceY: 124,
        incomingDir: { x: 0.243, y: 0.970 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l6p1-m2',
        label: 'Beta Wing Mirror',
        x: 1400,
        y: 444,
        pedestalBaseY: 512,
        radius: 44,
        angle: -0.05, // starts tilted left; aligns at ~+26.9°
        minAngle: -0.6,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 1320,
        sourceY: 124,
        incomingDir: { x: 0.243, y: 0.970 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l6p1-col-alpha',
        x: 960,
        y: 260,
        radius: 44,
        kind: 'collector',
        label: 'Alpha Collector',
        stageLabel: 'ALPHA',
        required: true,
        charge: 0,
        chargeTime: 2.0,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l6p1-dual-door',
      },
      {
        id: 'l6p1-col-beta',
        x: 1780,
        y: 290,
        radius: 44,
        kind: 'collector',
        label: 'Beta Collector',
        stageLabel: 'BETA',
        required: true,
        charge: 0,
        chargeTime: 2.0,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l6p1-dual-door',
      },
    ];

    const conduits = [
      {
        id: 'l6p1-cond-alpha',
        triggerId: 'l6p1-col-alpha',
        points: [
          { x: 960, y: 212 },
          { x: 960, y: 144 },
          { x: 2170, y: 144 },
          { x: 2170, y: 268 },
        ],
      },
      {
        id: 'l6p1-cond-beta',
        triggerId: 'l6p1-col-beta',
        points: [
          { x: 1780, y: 338 },
          { x: 1780, y: 500 },
          { x: 1960, y: 500 },
          { x: 1960, y: 444 },
          { x: 2170, y: 444 },
        ],
      },
    ];

    const shards = [
      { id: 'l6p1-s1', x: 210, y: 514, bob: 0.0 },
      { id: 'l6p1-s2', x: 360, y: 514, bob: 0.6 },
      { id: 'l6p1-s3', x: 580, y: 374, bob: 1.2 },
      { id: 'l6p1-s4', x: 820, y: 514, bob: 1.8 },
      { id: 'l6p1-s5', x: 1147, y: 422, bob: 2.4 },
      { id: 'l6p1-s6', x: 1400, y: 374, bob: 3.0 },
      { id: 'l6p1-s7', x: 1640, y: 514, bob: 3.6 },
      { id: 'l6p1-s8', x: 1840, y: 514, bob: 4.2 },
      { id: 'l6p1-s9', x: 1916, y: 514, bob: 4.8 },
      { id: 'l6p1-s10', x: 2060, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l6p1-p1', x: 288, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l6p1-p2', x: 1020, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l6p1-p3', x: 2106, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l6p1-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l6p1-cp-mid', x: 1020, y: 560, lit: false, glow: 0 },
      { id: 'l6p1-cp-east', x: 1900, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l6p1-tablet-1',
        x: 244,
        y: 560,
        tag: 'Dual Collector Log · I',
        title: 'Two Independent Systems',
        body: 'This chamber houses two separate solar collectors — ALPHA and BETA. Each has its own skylight and mirror. Track the HUD counter (0 / 2) as you energize each wing!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l6p1-tablet-2',
        x: 1228,
        y: 560,
        tag: 'Beta Wing Note',
        title: 'Twin Conduits',
        body: 'Once Alpha locks active, align the Beta Mirror to charge the second collector. Both golden conduits must reach the Dual Gate to unseal the exit!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l6p1-g-m1', x: 580, y: 340, kind: 'mirror', label: 'IGNITE ALPHA COLLECTOR →', keys: ['E', 'A/D'] },
      { id: 'l6p1-g-m2', x: 1400, y: 340, kind: 'mirror', label: 'IGNITE BETA COLLECTOR →', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 500, width: 136, skew: 36, alpha: 0.1, warm: true },
      { x: 1320, width: 136, skew: 36, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 360, y: 124, len: 158, color: '#3b8ad4' },
      { kind: 'mosaic-panel', x: 760, y: 246, w: 138, h: 102 },
      { kind: 'banner', x: 1620, y: 124, len: 164, color: '#d4943b' },
      { kind: 'kiln-gate', x: 2170, y: 520 },
      { kind: 'amphora-cluster', x: 2066, y: 520 },
      { kind: 'amphora-cluster', x: 2270, y: 520 },
    ];

    const pillars = [310, 740, 1147, 1580, 1960, 2316];

    return {
      levelIndex: 6,
      phaseIndex: 1,
      sunTheme: 'default',
      sunWindows: [
        { x: 500, y: 124, rx: 32, ry: 22 },
        { x: 1320, y: 124, rx: 32, ry: 22 },
      ],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 6 · Phase 1',
      subtitle: 'Two Collector Discovery',
      worldWidth: 2376,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2110, y: 360, w: 128, h: 162 },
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
