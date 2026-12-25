(function () {
  window.CH = window.CH || {};

  // Level 2 – Mirror Alignment Chambers
  // Phase 5 – Mirror Navigation (Easy–Medium)
  //
  // Travel between THREE distinct elevation platforms to align THREE adjustable mirrors
  // into one continuous zigzag sunlight relay across the grand hall!
  //
  // Exact verified optical path:
  //   Roof Oculus (450, 112) -> straight down d = (0, 1)
  //   1. West Sun-Tower Dais (y=420) — Mirror 1 (450, 352):
  //        - Rotate to 52.1°–57.1° -> fires DOWN-RIGHT into Sunken Courtyard Mirror 2!
  //        - Secret: Rotate left (-35.5°..-28.5°) -> hits West Relic Prism (168, 212)!
  //   2. Sunken Mirror Courtyard (y=584) — Mirror 2 (930, 516):
  //        - Rotate to -4.4°..-1.4° -> fires steeply UP-RIGHT onto Observatory Mirror 3!
  //   3. Elevated East Observatory (y=380, one-way sky deck!) — Mirror 3 (1470, 286):
  //        - Rotate to 171.3°–177.3° -> bounces DOWN-RIGHT straight into the
  //          Chamber Collector (1990, 412) -> charges conduits & unseals Exit Gate!
  window.CH.createLevel2Phase5 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l2p5-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // --- Platform 1: West Entry & Sun-Tower Dais ---
      { id: 'l2p5-floor-west', x: 36, y: 560, w: 584, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l2p5-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l2p5-tower-step', x: 266, y: 492, w: 92, h: 68, type: 'stone', surface: 'stone' },
      { id: 'l2p5-tower-dais', x: 344, y: 420, w: 224, h: 140, type: 'glazed', surface: 'stone' },
      // West Secret Alcove beneath Relic Prism
      { id: 'l2p5-west-rack', x: 120, y: 472, w: 112, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l2p5-west-alcove', x: 96, y: 378, w: 120, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // --- Platform 2: Sunken Mirror Courtyard (lower elevation!) ---
      { id: 'l2p5-courtyard', x: 620, y: 584, w: 1160, h: 276, type: 'clay', surface: 'clay' },
      // Comfy stepping racks down & back up to West Tower
      { id: 'l2p5-rack-w-down', x: 632, y: 502, w: 108, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 584 },
      // Glazed central plinth under Mirror 2
      { id: 'l2p5-m2-plinth', x: 856, y: 560, w: 148, h: 24, type: 'glazed', surface: 'stone' },

      // Carved sandstone baffles framing the zigzag light path
      { id: 'l2p5-baffle-west', x: 660, y: 120, w: 62, h: 224, type: 'obstacle', surface: 'stone' },
      { id: 'l2p5-baffle-mid', x: 1160, y: 424, w: 62, h: 160, type: 'obstacle', surface: 'stone' },

      // --- Platform 3: Climb up to Elevated East Observatory (one-way so beam passes right up!) ---
      { id: 'l2p5-rack-mid-1', x: 1044, y: 500, w: 104, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 584 },
      { id: 'l2p5-sway-beam', x: 1234, y: 446, w: 118, h: 20, type: 'sway', surface: 'wood', oneWay: true, baseY: 446, dip: 0, velY: 0, chainTopY: 122 },
      // High Observatory Catwalk directly under ceiling-mounted Mirror 3!
      { id: 'l2p5-observatory', x: 1368, y: 380, w: 236, h: 22, type: 'rack', surface: 'wood', oneWay: true, legsTo: 584 },
      // Descent rack east of Observatory
      { id: 'l2p5-rack-east', x: 1636, y: 472, w: 116, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 584 },

      // --- East Collector Chamber & Sealed Exit Gate ---
      { id: 'l2p5-floor-east', x: 1780, y: 560, w: 800, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l2p5-gate-dais', x: 2150, y: 520, w: 430, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l2p5-gate-lintel', x: 2180, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l2p5-wall-right', x: 2540, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l2p5-nav-door',
        x: 2187,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        triggerId: 'l2p5-collector',
      },
    ];

    // THREE adjustable mirrors perched across three different heights!
    const mirrors = [
      {
        id: 'l2p5-m1',
        label: 'Tower Mirror 1',
        x: 450,
        y: 352,
        pedestalBaseY: 420,
        radius: 42,
        angle: 0.24, // starts pointing high at baffle — tilt down-right to ~55°!
        minAngle: -0.95,
        maxAngle: 1.18,
        receivesSunlight: true,
        sourceX: 450,
        sourceY: 112,
        incomingDir: { x: 0.0, y: 1.0 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l2p5-m2',
        label: 'Courtyard Mirror 2',
        x: 930,
        y: 516,
        pedestalBaseY: 560,
        radius: 42,
        angle: 0.36, // starts pointing off-aim — tilt near level (~-3°) up toward Observatory!
        minAngle: -0.85,
        maxAngle: 0.85,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        wasLit: false,
        rotatedAmount: 0,
      },
      {
        id: 'l2p5-m3',
        label: 'Observatory Mirror 3',
        x: 1470,
        y: 286,
        ceilingMount: true,
        mountTopY: 120,
        radius: 42,
        angle: 2.8, // starts tilted slightly steep — rotate gently to ~174° to hit Collector!
        minAngle: 2.35, // ~135°
        maxAngle: 3.35, // ~192°
        fixed: false,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        wasLit: false,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l2p5-collector',
        x: 1990,
        y: 412,
        radius: 46,
        kind: 'collector',
        label: 'Navigation Collector',
        required: true,
        charge: 0,
        chargeTime: 1.35,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l2p5-nav-door',
      },
      {
        id: 'l2p5-secret-prism',
        x: 168,
        y: 212,
        radius: 26,
        kind: 'secret',
        label: 'Tower Relic Prism',
        required: false,
        charge: 0,
        chargeTime: 0.55,
        active: false,
        litThisFrame: false,
        revealsShardId: 'l2p5-s10',
      },
    ];

    const conduits = [
      {
        id: 'l2p5-cond-main',
        triggerId: 'l2p5-collector',
        points: [
          { x: 1990, y: 460 },
          { x: 1990, y: 500 },
          { x: 2150, y: 500 },
          { x: 2150, y: 444 },
          { x: 2390, y: 444 },
        ],
      },
      {
        id: 'l2p5-cond-top',
        triggerId: 'l2p5-collector',
        points: [
          { x: 1990, y: 364 },
          { x: 1990, y: 170 },
          { x: 2390, y: 170 },
          { x: 2390, y: 268 },
        ],
      },
    ];

    const shards = [
      { id: 'l2p5-s1', x: 204, y: 514, bob: 0.0 },
      { id: 'l2p5-s2', x: 312, y: 440, bob: 0.6 },
      { id: 'l2p5-s3', x: 526, y: 372, bob: 1.2 },
      { id: 'l2p5-s4', x: 778, y: 534, bob: 1.8 },
      { id: 'l2p5-s5', x: 1094, y: 452, bob: 2.4 },
      { id: 'l2p5-s6', x: 1294, y: 394, bob: 3.0 },
      { id: 'l2p5-s7', x: 1554, y: 326, bob: 3.6 },
      { id: 'l2p5-s8', x: 1694, y: 422, bob: 4.2 },
      { id: 'l2p5-s9', x: 1874, y: 514, bob: 4.8 },
      // Secret golden relic revealed by aiming Mirror 1 left onto the West Prism!
      { id: 'l2p5-s10', x: 156, y: 328, bob: 5.4, isRelic: true, hidden: true, hiddenUntilSeal: 'l2p5-secret-prism' },
    ];

    const pots = [
      { id: 'l2p5-p1', x: 210, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l2p5-p2', x: 1020, y: 584, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 584 },
      { id: 'l2p5-p3', x: 1840, y: 560, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
    ];

    const checkpoints = [
      { id: 'l2p5-cp-tower', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l2p5-cp-courtyard', x: 794, y: 584, lit: false, glow: 0 },
      { id: 'l2p5-cp-observatory', x: 1412, y: 380, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l2p5-tablet-1',
        x: 242,
        y: 560,
        tag: 'Chamber Log · V',
        title: 'The Three-Tier Relay',
        body: 'To keep one continuous sunbeam alive across this vast hall, travel between three separate elevations: the West Sun-Tower, the Sunken Courtyard, and the High Observatory. Align all three mirrors in sequence!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l2p5-tablet-2',
        x: 1546,
        y: 380,
        tag: 'Observatory Note',
        title: 'Final Deflection',
        body: 'From this lofty perch you can see the entire zigzag of light below. Tilt Mirror 3 gently until the final ray plunges cleanly into the Navigation Collector across the east hall.',
        prompt: 'Read Note',
      },
    ];

    const glyphs = [
      { id: 'l2p5-g-m1', x: 450, y: 264, kind: 'mirror', label: '1 · AIM DOWN → M2', keys: ['E', '→'] },
      { id: 'l2p5-g-m2', x: 930, y: 424, kind: 'mirror', label: '2 · AIM UP → M3', keys: ['E', '← / →'] },
      { id: 'l2p5-g-m3', x: 1470, y: 224, kind: 'mirror', label: '3 · AIM COLLECTOR', keys: ['E', '← / →'] },
      { id: 'l2p5-g-col', x: 1990, y: 320, kind: 'target', label: 'COLLECTOR', keys: [] },
    ];

    const sunbeams = [
      { x: 168, width: 112, skew: 100, alpha: 0.1 },
      { x: 2350, width: 220, skew: 94, alpha: 0.22, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 356, y: 124, len: 156, color: '#c4623c' },
      { kind: 'banner', x: 930, y: 124, len: 168, color: '#398aa1' },
      { kind: 'mosaic-panel', x: 1110, y: 236, w: 132, h: 98 },
      { kind: 'banner', x: 1690, y: 124, len: 162, color: '#c4623c' },
      { kind: 'kiln-gate', x: 2390, y: 520 },
      { kind: 'amphora-cluster', x: 2286, y: 520 },
      { kind: 'amphora-cluster', x: 2492, y: 520 },
    ];

    const pillars = [310, 740, 1280, 1780, 2150, 2520];

    return {
      levelIndex: 2,
      phaseIndex: 5,
      hudSealMode: 'mirrors',
      wideMirrorLook: true,
      name: 'Level 2 · Phase 5',
      subtitle: 'Mirror Navigation',
      worldWidth: 2580,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2330, y: 360, w: 128, h: 162 },
      killY: 840,
      oculusX: 450,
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
