(function () {
  window.CH = window.CH || {};

  // Level 4 – Moving Sun Chambers
  // Phase 3 – Moving Collector Beam (Medium)
  //
  // A fixed upper skylight shaft illuminates the bronze Tracking Heliostat at (1040, 444),
  // while the Solar Collector glides continuously up and down a carved vertical bronze rail
  // at x = 1480 (y: 176 -> 464, period: 13s).
  //
  // The player must smoothly sweep the mirror (+22.3° to +39.3°) to keep the moving
  // collector illuminated until its activation meter reaches 100%, locking the collector
  // active and unsealing the Rail Gate!
  window.CH.createLevel4Phase3 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l4p3-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Continuous main chamber floor
      { id: 'l4p3-floor-main', x: 36, y: 560, w: 2220, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l4p3-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Optional West Gallery Scaffolding
      { id: 'l4p3-west-rack', x: 320, y: 472, w: 126, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l4p3-west-ledge', x: 472, y: 392, w: 152, h: 20, type: 'masonry', surface: 'stone', oneWay: true },

      // Glazed Heliostat Tracking Dais
      { id: 'l4p3-m1-step-l', x: 908, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l4p3-m1-dais', x: 966, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l4p3-m1-step-r', x: 1114, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Optional energy balcony unlocked by sweeping down to the Floor Sun-Dial
      { id: 'l4p3-sun-bridge', x: 1580, y: 466, w: 176, h: 20, type: 'sunbridge', surface: 'wood', oneWay: true, triggerId: 'l4p3-dial', active: false },

      // Ceremonial East Exit Dais & Sealed Gate Lintel
      { id: 'l4p3-gate-dais', x: 1840, y: 520, w: 416, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l4p3-gate-lintel', x: 1870, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l4p3-wall-right', x: 2216, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l4p3-rail-door',
        x: 1877,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        triggerId: 'l4p3-collector',
      },
    ];

    const mirrors = [
      {
        id: 'l4p3-m1',
        label: 'Tracking Heliostat',
        x: 1040,
        y: 444,
        pedestalBaseY: 512,
        radius: 44,
        angle: 0.55, // ~+31.5° — grazes the collector at mid-travel, inviting smooth tracking!
        minAngle: 0.12,
        maxAngle: 1.05,
        receivesSunlight: true,
        sourceX: 960,
        sourceY: 124,
        incomingDir: { x: 0.243, y: 0.970 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
    ];

    // Gliding Moving Collector mounted on a vertical bronze carriage rail
    const receptors = [
      {
        id: 'l4p3-collector',
        x: 1480,
        y: 176,
        radius: 42,
        kind: 'collector',
        label: 'Moving Collector',
        required: true,
        charge: 0,
        chargeTime: 4.0,
        decayRate: 0.20,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l4p3-rail-door',
        motion: {
          startX: 1480,
          startY: 176,
          endX: 1480,
          endY: 464,
          period: 13,
          phaseOffset: 0,
          stopWhenActive: true,
        },
      },
      {
        id: 'l4p3-dial',
        x: 1320,
        y: 504,
        radius: 26,
        kind: 'dial',
        label: 'Anchor Sun-Dial',
        required: false,
        charge: 0,
        chargeTime: 0.6,
        active: false,
        litThisFrame: false,
      },
    ];

    const conduits = [
      {
        id: 'l4p3-cond-top',
        triggerId: 'l4p3-collector',
        points: [
          { x: 1480, y: 152 },
          { x: 1480, y: 128 },
          { x: 2050, y: 128 },
          { x: 2050, y: 268 },
        ],
      },
      {
        id: 'l4p3-cond-low',
        triggerId: 'l4p3-collector',
        points: [
          { x: 1480, y: 488 },
          { x: 1480, y: 514 },
          { x: 1840, y: 514 },
          { x: 1840, y: 444 },
          { x: 2050, y: 444 },
        ],
      },
    ];

    const shards = [
      { id: 'l4p3-s1', x: 220, y: 514, bob: 0.0 },
      { id: 'l4p3-s2', x: 382, y: 420, bob: 0.6 },
      { id: 'l4p3-s3', x: 548, y: 340, bob: 1.2 },
      { id: 'l4p3-s4', x: 742, y: 514, bob: 1.8 },
      { id: 'l4p3-s5', x: 878, y: 494, bob: 2.4 },
      { id: 'l4p3-s6', x: 1040, y: 374, bob: 3.0 },
      { id: 'l4p3-s7', x: 1244, y: 514, bob: 3.6 },
      { id: 'l4p3-s8', x: 1668, y: 414, bob: 4.2 },
      { id: 'l4p3-s9', x: 1762, y: 514, bob: 4.8 },
      { id: 'l4p3-s10', x: 1940, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l4p3-p1', x: 288, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l4p3-p2', x: 1618, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l4p3-p3', x: 1986, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l4p3-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l4p3-cp-mid', x: 852, y: 560, lit: false, glow: 0 },
      { id: 'l4p3-cp-east', x: 1796, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l4p3-tablet-1',
        x: 244,
        y: 560,
        tag: 'Rail Log · Chamber III',
        title: 'The Wandering Collector',
        body: 'Unlike the fixed receivers before it, this solar turbine rides a vertical bronze rail. Hold E on the heliostat mirror (or drag its dish) and sweep smoothly with the carriage to keep it glowing!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l4p3-tablet-2',
        x: 1196,
        y: 560,
        tag: 'Tracking Tip',
        title: 'Hold Until Full',
        body: 'The collector needs 4 full seconds of tracked light to reach 100%, and gently cools if your beam slips away. Once charged, its carriage locks in place and unseals the Rail Gate!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l4p3-g-m1', x: 1040, y: 340, kind: 'mirror', label: 'FOLLOW THE COLLECTOR →', keys: ['E', 'A/D'] },
      { id: 'l4p3-g-dial', x: 1320, y: 454, kind: 'target', label: 'OPTIONAL BRIDGE', keys: [] },
    ];

    const sunbeams = [
      { x: 960, width: 140, skew: 42, alpha: 0.11, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 356, y: 124, len: 162, color: '#398f92' },
      { kind: 'mosaic-panel', x: 700, y: 256, w: 138, h: 102 },
      { kind: 'banner', x: 1680, y: 124, len: 166, color: '#c4833b' },
      { kind: 'kiln-gate', x: 2050, y: 520 },
      { kind: 'amphora-cluster', x: 1948, y: 520 },
      { kind: 'amphora-cluster', x: 2152, y: 520 },
    ];

    const pillars = [310, 660, 1480, 1840, 2196];

    return {
      levelIndex: 4,
      phaseIndex: 3,
      sunTheme: 'morning',
      sunWindows: [{ x: 960, y: 124, rx: 32, ry: 22 }],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 4 · Phase 3',
      subtitle: 'Moving Collector Beam',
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
