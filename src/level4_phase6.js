(function () {
  window.CH = window.CH || {};

  // Level 4 – Moving Sun Chambers (Finale)
  // Phase 6 – The Full-Day Challenge (Medium)
  //
  // A complete Dawn -> Noon -> Dusk solar arc sweeps overhead (period: 36s).
  // Standing at the central Master Heliostat (1140, 444), the player must
  // maintain sunlight connections across all three daily stages:
  //   1. DAWN (u: 0.00..0.36) -> Morning Collector (580, 290)
  //   2. NOON (u: 0.32..0.70) -> Midday Collector (1560, 210)
  //   3. DUSK (u: 0.66..1.00) -> Evening Collector (1740, 330)
  //
  // Once all three stage collectors are restored (3 / 3), all three conduits
  // ignite the Grand Solar Gate to complete Level 4!
  window.CH.createLevel4Phase6 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l4p6-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Continuous grand sanctuary floor
      { id: 'l4p6-floor-main', x: 36, y: 560, w: 2340, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l4p6-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // West Observation Scaffolding beneath Morning Collector
      { id: 'l4p6-west-rack', x: 340, y: 472, w: 126, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l4p6-west-ledge', x: 492, y: 396, w: 176, h: 20, type: 'masonry', surface: 'stone', oneWay: true },

      // Central Master Heliostat Dais (x: 1140)
      { id: 'l4p6-m1-step-l', x: 1008, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l4p6-m1-dais', x: 1066, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l4p6-m1-step-r', x: 1214, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // East Scaffolding beneath Midday & Evening Collectors
      { id: 'l4p6-east-rack', x: 1460, y: 472, w: 140, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // Ceremonial East Exit Dais & Sealed Grand Gate Lintel
      { id: 'l4p6-gate-dais', x: 1940, y: 520, w: 436, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l4p6-gate-lintel', x: 1970, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l4p6-wall-right', x: 2336, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l4p6-solar-door',
        x: 1977,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l4p6-col-morning', 'l4p6-col-midday', 'l4p6-col-evening'],
      },
    ];

    // Full-day celestial arc: East (Dawn) -> Zenith (Noon) -> West (Dusk)
    const movingSun = {
      mirrorId: 'l4p6-m1',
      centerX: 1140,
      centerY: 444,
      radiusX: 520,
      radiusY: 290,
      startAngle: -0.50,
      endAngle: -2.64,
      period: 36,
      syncWindow: true,
    };

    const mirrors = [
      {
        id: 'l4p6-m1',
        label: 'Master Solar Heliostat',
        x: 1140,
        y: 444,
        pedestalBaseY: 512,
        radius: 46,
        angle: -0.02, // starts aimed near Morning Collector at Dawn
        minAngle: -1.15,
        maxAngle: 1.25,
        receivesSunlight: true,
        sourceX: 1596,
        sourceY: 305,
        incomingDir: { x: -0.953, y: 0.303 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l4p6-col-morning',
        x: 580,
        y: 290,
        radius: 44,
        kind: 'collector',
        label: 'Morning Collector',
        stageLabel: 'DAWN',
        minSunU: 0.0,
        maxSunU: 0.36,
        required: true,
        charge: 0,
        chargeTime: 1.8,
        decayRate: 0.18,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l4p6-solar-door',
      },
      {
        id: 'l4p6-col-midday',
        x: 1560,
        y: 210,
        radius: 44,
        kind: 'collector',
        label: 'Midday Collector',
        stageLabel: 'NOON',
        minSunU: 0.32,
        maxSunU: 0.70,
        required: true,
        charge: 0,
        chargeTime: 1.8,
        decayRate: 0.18,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l4p6-solar-door',
      },
      {
        id: 'l4p6-col-evening',
        x: 1740,
        y: 330,
        radius: 44,
        kind: 'collector',
        label: 'Evening Collector',
        stageLabel: 'DUSK',
        minSunU: 0.66,
        maxSunU: 1.0,
        required: true,
        charge: 0,
        chargeTime: 1.8,
        decayRate: 0.18,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l4p6-solar-door',
      },
    ];

    const conduits = [
      {
        id: 'l4p6-cond-morning',
        triggerId: 'l4p6-col-morning',
        points: [
          { x: 580, y: 242 },
          { x: 580, y: 118 },
          { x: 2150, y: 118 },
          { x: 2150, y: 268 },
        ],
      },
      {
        id: 'l4p6-cond-midday',
        triggerId: 'l4p6-col-midday',
        points: [
          { x: 1560, y: 162 },
          { x: 1560, y: 146 },
          { x: 2150, y: 146 },
          { x: 2150, y: 268 },
        ],
      },
      {
        id: 'l4p6-cond-evening',
        triggerId: 'l4p6-col-evening',
        points: [
          { x: 1740, y: 378 },
          { x: 1740, y: 500 },
          { x: 1940, y: 500 },
          { x: 1940, y: 444 },
          { x: 2150, y: 444 },
        ],
      },
    ];

    const shards = [
      { id: 'l4p6-s1', x: 220, y: 514, bob: 0.0 },
      { id: 'l4p6-s2', x: 404, y: 420, bob: 0.6 },
      { id: 'l4p6-s3', x: 580, y: 344, bob: 1.2 },
      { id: 'l4p6-s4', x: 820, y: 514, bob: 1.8 },
      { id: 'l4p6-s5', x: 1140, y: 374, bob: 2.4 },
      { id: 'l4p6-s6', x: 1360, y: 514, bob: 3.0 },
      { id: 'l4p6-s7', x: 1530, y: 420, bob: 3.6 },
      { id: 'l4p6-s8', x: 1740, y: 514, bob: 4.2 },
      { id: 'l4p6-s9', x: 1880, y: 514, bob: 4.8 },
      { id: 'l4p6-s10', x: 2040, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l4p6-p1', x: 288, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l4p6-p2', x: 1396, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l4p6-p3', x: 2086, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l4p6-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l4p6-cp-mid', x: 960, y: 560, lit: false, glow: 0 },
      { id: 'l4p6-cp-east', x: 1880, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l4p6-tablet-1',
        x: 244,
        y: 560,
        tag: 'Grand Solar Log · Finale',
        title: 'Three Stages of the Day',
        body: 'The sky cycles continuously through Dawn, Noon, and Dusk. Each collector only charges during its matching stage: DAWN on the West, NOON high on the East, and DUSK lower on the East!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l4p6-tablet-2',
        x: 1316,
        y: 560,
        tag: 'Master Heliostat',
        title: 'Restore the Solar System',
        body: 'Stay at the Master Heliostat and smoothly follow the sun across the day. Each stage collector locks active once charged to 100% — ignite all three to unseal the Grand Solar Gate!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l4p6-g-m1', x: 1140, y: 340, kind: 'mirror', label: 'DAWN ← · → NOON / DUSK', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 1140, width: 176, skew: 0, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 400, y: 124, len: 162, color: '#e28848' },
      { kind: 'mosaic-panel', x: 840, y: 244, w: 146, h: 108 },
      { kind: 'banner', x: 1840, y: 124, len: 166, color: '#c44b3c' },
      { kind: 'kiln-gate', x: 2150, y: 520 },
      { kind: 'amphora-cluster', x: 2048, y: 520 },
      { kind: 'amphora-cluster', x: 2252, y: 520 },
    ];

    const pillars = [310, 740, 1420, 1940, 2316];

    return {
      levelIndex: 4,
      phaseIndex: 6,
      sunTheme: 'moving',
      sunWindows: [{ x: 1596, y: 305, rx: 24, ry: 24 }],
      movingSun,
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 4 · Phase 6',
      subtitle: 'The Full-Day Challenge',
      worldWidth: 2376,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2090, y: 360, w: 128, h: 162 },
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
