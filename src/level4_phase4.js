(function () {
  window.CH = window.CH || {};

  // Level 4 – Moving Sun Chambers
  // Phase 4 – Multiple Sun Paths (Medium)
  //
  // Two separate chambers — West Route and East Route — each receive a live
  // synchronized moving sun aperture gliding across its own celestial arc
  // (period: 34s, Dawn -> Noon -> Dusk).
  //
  // A carved stone divider baffle (x: 1210..1264, y: 120..376) separates the two
  // sunlight routes overhead while leaving a clean ground archway underneath.
  // The player must track and charge BOTH collectors (West Collector at 1080, 290
  // and East Collector at 2120, 292) via their respective mirrors to unseal
  // the Dual Sun Gate!
  window.CH.createLevel4Phase4 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l4p4-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Continuous main gallery floor
      { id: 'l4p4-floor-main', x: 36, y: 560, w: 2660, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l4p4-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Optional West Observation Scaffolding
      { id: 'l4p4-west-rack', x: 260, y: 472, w: 124, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // West Route Heliostat Dais (x: 620)
      { id: 'l4p4-m1-step-l', x: 488, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l4p4-m1-dais', x: 546, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l4p4-m1-step-r', x: 694, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Overhead Stone Baffle separating West and East sunlight routes (walkable arch below!)
      { id: 'l4p4-route-divider', x: 1210, y: 120, w: 54, h: 256, type: 'wall', surface: 'stone' },

      // Mid-hall optional scaffolding
      { id: 'l4p4-mid-rack', x: 1180, y: 472, w: 116, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // East Route Heliostat Dais (x: 1620)
      { id: 'l4p4-m2-step-l', x: 1488, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l4p4-m2-dais', x: 1546, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l4p4-m2-step-r', x: 1694, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Ceremonial East Exit Dais & Sealed Gate Lintel
      { id: 'l4p4-gate-dais', x: 2280, y: 520, w: 416, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l4p4-gate-lintel', x: 2310, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l4p4-wall-right', x: 2656, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l4p4-dual-door',
        x: 2317,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l4p4-col-west', 'l4p4-col-east'],
      },
    ];

    // Two synchronized moving sun paths on separate celestial arcs
    const movingSun = {
      period: 34,
      syncWindow: true,
      paths: [
        {
          mirrorId: 'l4p4-m1',
          windowIndex: 0,
          centerX: 620,
          centerY: 444,
          radiusX: 340,
          radiusY: 220,
          startAngle: -0.68,
          endAngle: -2.28,
          arcColor: 'rgba(247, 217, 150, 0.36)',
        },
        {
          mirrorId: 'l4p4-m2',
          windowIndex: 1,
          centerX: 1620,
          centerY: 444,
          radiusX: 360,
          radiusY: 230,
          startAngle: -0.58,
          endAngle: -2.22,
          arcColor: 'rgba(130, 212, 240, 0.36)',
        },
      ],
    };

    const mirrors = [
      {
        id: 'l4p4-m1',
        label: 'West Route Mirror',
        x: 620,
        y: 444,
        pedestalBaseY: 512,
        radius: 44,
        angle: 0.55,
        minAngle: -0.4,
        maxAngle: 1.4,
        receivesSunlight: true,
        sourceX: 884,
        sourceY: 306,
        incomingDir: { x: -0.887, y: 0.461 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l4p4-m2',
        label: 'East Route Mirror',
        x: 1620,
        y: 444,
        pedestalBaseY: 512,
        radius: 44,
        angle: 0.65,
        minAngle: -0.4,
        maxAngle: 1.4,
        receivesSunlight: true,
        sourceX: 1921,
        sourceY: 318,
        incomingDir: { x: -0.922, y: 0.386 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l4p4-col-west',
        x: 1080,
        y: 290,
        radius: 44,
        kind: 'collector',
        label: 'West Route Collector',
        required: true,
        charge: 0,
        chargeTime: 2.0,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l4p4-dual-door',
      },
      {
        id: 'l4p4-col-east',
        x: 2120,
        y: 292,
        radius: 44,
        kind: 'collector',
        label: 'East Route Collector',
        required: true,
        charge: 0,
        chargeTime: 2.0,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l4p4-dual-door',
      },
    ];

    const conduits = [
      {
        id: 'l4p4-cond-west',
        triggerId: 'l4p4-col-west',
        points: [
          { x: 1080, y: 242 },
          { x: 1080, y: 152 },
          { x: 2490, y: 152 },
          { x: 2490, y: 268 },
        ],
      },
      {
        id: 'l4p4-cond-east',
        triggerId: 'l4p4-col-east',
        points: [
          { x: 2120, y: 340 },
          { x: 2120, y: 500 },
          { x: 2280, y: 500 },
          { x: 2280, y: 444 },
          { x: 2490, y: 444 },
        ],
      },
    ];

    const shards = [
      { id: 'l4p4-s1', x: 196, y: 514, bob: 0.0 },
      { id: 'l4p4-s2', x: 322, y: 422, bob: 0.6 },
      { id: 'l4p4-s3', x: 620, y: 374, bob: 1.2 },
      { id: 'l4p4-s4', x: 890, y: 514, bob: 1.8 },
      { id: 'l4p4-s5', x: 1238, y: 422, bob: 2.4 },
      { id: 'l4p4-s6', x: 1410, y: 514, bob: 3.0 },
      { id: 'l4p4-s7', x: 1620, y: 374, bob: 3.6 },
      { id: 'l4p4-s8', x: 1920, y: 514, bob: 4.2 },
      { id: 'l4p4-s9', x: 2196, y: 514, bob: 4.8 },
      { id: 'l4p4-s10', x: 2380, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l4p4-p1', x: 226, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l4p4-p2', x: 1344, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l4p4-p3', x: 2426, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l4p4-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l4p4-cp-mid', x: 1120, y: 560, lit: false, glow: 0 },
      { id: 'l4p4-cp-east', x: 2236, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l4p4-tablet-1',
        x: 244,
        y: 560,
        tag: 'Solar Log · Twin Arcs',
        title: 'Two Changing Routes',
        body: 'Two celestial apertures glide in unison across separate chambers divided by the center baffle. Track the West Mirror to ignite the West Collector, then cross beneath the arch to align the East Mirror!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l4p4-tablet-2',
        x: 1396,
        y: 560,
        tag: 'East Chamber Note',
        title: 'Synchronized Sky',
        body: 'Both sun apertures drift at the same cadence from Dawn to Dusk. Once each collector hits 100%, it locks active permanently — ignite both to open the Dual Sun Gate.',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l4p4-g-m1', x: 620, y: 340, kind: 'mirror', label: 'ROUTE 1 · WEST SUN →', keys: ['E', 'A/D'] },
      { id: 'l4p4-g-m2', x: 1620, y: 340, kind: 'mirror', label: 'ROUTE 2 · EAST SUN →', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 600, width: 150, skew: 64, alpha: 0.09, warm: true },
      { x: 1600, width: 150, skew: 64, alpha: 0.09, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 380, y: 124, len: 158, color: '#d48a42' },
      { kind: 'mosaic-panel', x: 860, y: 256, w: 138, h: 102 },
      { kind: 'banner', x: 1860, y: 124, len: 162, color: '#398f92' },
      { kind: 'kiln-gate', x: 2490, y: 520 },
      { kind: 'amphora-cluster', x: 2388, y: 520 },
      { kind: 'amphora-cluster', x: 2592, y: 520 },
    ];

    const pillars = [310, 820, 1236, 1440, 1920, 2280, 2636];

    return {
      levelIndex: 4,
      phaseIndex: 4,
      sunTheme: 'moving',
      sunWindows: [
        { x: 884, y: 306, rx: 24, ry: 24 },
        { x: 1921, y: 318, rx: 24, ry: 24 },
      ],
      movingSun,
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 4 · Phase 4',
      subtitle: 'Multiple Sun Paths',
      worldWidth: 2696,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2430, y: 360, w: 128, h: 162 },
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
