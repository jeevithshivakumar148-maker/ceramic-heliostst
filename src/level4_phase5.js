(function () {
  window.CH = window.CH || {};

  // Level 4 – Moving Sun Chambers
  // Phase 5 – Sunlight Platform Route (Medium)
  //
  // The player climbs elevated stone terraces to reach and adjust three
  // bronze heliostat mirrors in sequence:
  //   1. High West Terrace Mirror (440, 232, platform y=300) — catches the
  //      slowly drifting overhead sunbeam and aims it down-right to Mirror 2.
  //   2. Mid Valley Terrace Mirror (980, 404, platform y=472) — threads the
  //      beam beneath the central upper stone baffle (1230..1282, y: 80..380).
  //   3. East Terrace Mirror (1540, 428, platform y=496) — bounces the ray
  //      up-right over the east pillar to ignite the Skyline Collector (2040, 240)!
  window.CH.createLevel4Phase5 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l4p5-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Continuous main gallery floor
      { id: 'l4p5-floor-main', x: 36, y: 560, w: 2540, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l4p5-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // West Ascent Terraces leading up to Mirror 1 (max step-up <= 88px)
      { id: 'l4p5-west-step1', x: 148, y: 476, w: 112, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l4p5-west-step2', x: 236, y: 388, w: 118, h: 20, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l4p5-m1-terrace', x: 336, y: 300, w: 214, h: 26, type: 'glazed', surface: 'stone', oneWay: true },

      // Elevated Mid-Sky Catwalk (optional shortcut & shard route)
      { id: 'l4p5-sky-catwalk', x: 640, y: 356, w: 164, h: 20, type: 'masonry', surface: 'stone', oneWay: true },

      // Mid Valley Terrace (Mirror 2)
      { id: 'l4p5-m2-step-l', x: 804, y: 516, w: 72, h: 44, type: 'stone', surface: 'stone' },
      { id: 'l4p5-m2-terrace', x: 876, y: 472, w: 208, h: 88, type: 'glazed', surface: 'stone' },
      { id: 'l4p5-m2-step-r', x: 1084, y: 516, w: 72, h: 44, type: 'stone', surface: 'stone' },

      // Central Upper Stone Baffle (forces beam low through Mirror 2 -> Mirror 3; 180px headroom below!)
      { id: 'l4p5-center-baffle', x: 1230, y: 80, w: 52, h: 300, type: 'wall', surface: 'stone' },

      // East Terrace (Mirror 3)
      { id: 'l4p5-m3-terrace', x: 1420, y: 496, w: 240, h: 64, type: 'glazed', surface: 'stone' },

      // East Lower Stone Pillar (blocks low stray rays; beam passes cleanly above!)
      { id: 'l4p5-east-pillar', x: 1770, y: 410, w: 52, h: 150, type: 'wall', surface: 'stone' },

      // Ceremonial East Exit Dais & Sealed Gate Lintel
      { id: 'l4p5-gate-dais', x: 2180, y: 520, w: 396, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l4p5-gate-lintel', x: 2210, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l4p5-wall-right', x: 2536, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l4p5-sky-door',
        x: 2217,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        triggerId: 'l4p5-collector',
      },
    ];

    // Gentle overhead moving sun feeding the West Terrace Mirror
    const movingSun = {
      mirrorId: 'l4p5-m1',
      centerX: 440,
      centerY: 232,
      radiusX: 150,
      radiusY: 140,
      startAngle: -1.05,
      endAngle: -1.52,
      period: 42,
      syncWindow: true,
    };

    const mirrors = [
      {
        id: 'l4p5-m1',
        label: 'West Terrace Mirror',
        x: 440,
        y: 232,
        pedestalBaseY: 300,
        radius: 44,
        angle: 0.78, // starts offset so player climbs to tune it toward +62°
        minAngle: -0.2,
        maxAngle: 1.45,
        receivesSunlight: true,
        sourceX: 515,
        sourceY: 111,
        incomingDir: { x: -0.531, y: 0.847 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l4p5-m2',
        label: 'Mid Valley Mirror',
        x: 980,
        y: 404,
        pedestalBaseY: 472,
        radius: 48,
        angle: -0.22, // starts tilted away; aligns at ~+10°
        minAngle: -0.9,
        maxAngle: 0.9,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
      {
        id: 'l4p5-m3',
        label: 'East Terrace Mirror',
        x: 1540,
        y: 428,
        pedestalBaseY: 496,
        radius: 48,
        angle: 0.32, // starts tilted down; aligns at ~-9°
        minAngle: -0.9,
        maxAngle: 0.9,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l4p5-collector',
        x: 2040,
        y: 240,
        radius: 46,
        kind: 'collector',
        label: 'Skyline Collector',
        required: true,
        charge: 0,
        chargeTime: 1.8,
        decayRate: 0.16,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l4p5-sky-door',
      },
    ];

    const conduits = [
      {
        id: 'l4p5-cond-top',
        triggerId: 'l4p5-collector',
        points: [
          { x: 2040, y: 192 },
          { x: 2040, y: 144 },
          { x: 2388, y: 144 },
          { x: 2388, y: 268 },
        ],
      },
      {
        id: 'l4p5-cond-low',
        triggerId: 'l4p5-collector',
        points: [
          { x: 2040, y: 288 },
          { x: 2040, y: 500 },
          { x: 2180, y: 500 },
          { x: 2180, y: 444 },
          { x: 2388, y: 444 },
        ],
      },
    ];

    const shards = [
      { id: 'l4p5-s1', x: 204, y: 426, bob: 0.0 },
      { id: 'l4p5-s2', x: 294, y: 338, bob: 0.6 },
      { id: 'l4p5-s3', x: 440, y: 164, bob: 1.2 },
      { id: 'l4p5-s4', x: 722, y: 306, bob: 1.8 },
      { id: 'l4p5-s5', x: 980, y: 334, bob: 2.4 },
      { id: 'l4p5-s6', x: 1256, y: 514, bob: 3.0 },
      { id: 'l4p5-s7', x: 1540, y: 358, bob: 3.6 },
      { id: 'l4p5-s8', x: 1796, y: 360, bob: 4.2 },
      { id: 'l4p5-s9', x: 2040, y: 514, bob: 4.8 },
      { id: 'l4p5-s10', x: 2280, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l4p5-p1', x: 112, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l4p5-p2', x: 1344, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l4p5-p3', x: 2326, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l4p5-cp-west', x: 124, y: 560, lit: true, glow: 1 },
      { id: 'l4p5-cp-mid', x: 760, y: 560, lit: false, glow: 0 },
      { id: 'l4p5-cp-east', x: 1920, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l4p5-tablet-1',
        x: 340,
        y: 560,
        tag: 'Terrace Log · Route V',
        title: 'Three-Terrace Relay',
        body: 'Climb the West wooden steps to reach the upper Heliostat Terrace. Aim its slowly drifting beam down to the Mid Valley Mirror, then travel across to thread the ray under the center baffle to the East Terrace Mirror!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l4p5-tablet-2',
        x: 1368,
        y: 560,
        tag: 'Elevation Note',
        title: 'Over the East Pillar',
        body: 'From the East Terrace Mirror, bounce the sunlight upward over the stone pillar into the Skyline Collector. If the West beam drifts slightly as the sun moves, retune Mirror 1 to lock the chain!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l4p5-g-m1', x: 440, y: 134, kind: 'mirror', label: '1. AIM DOWN TO MID →', keys: ['E', 'A/D'] },
      { id: 'l4p5-g-m2', x: 980, y: 312, kind: 'mirror', label: '2. UNDER BAFFLE →', keys: ['E', 'A/D'] },
      { id: 'l4p5-g-m3', x: 1540, y: 334, kind: 'mirror', label: '3. UP TO COLLECTOR ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 460, width: 150, skew: 46, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 640, y: 124, len: 158, color: '#398f92' },
      { kind: 'mosaic-panel', x: 1440, y: 210, w: 138, h: 102 },
      { kind: 'banner', x: 1900, y: 124, len: 162, color: '#d48a42' },
      { kind: 'kiln-gate', x: 2388, y: 520 },
      { kind: 'amphora-cluster', x: 2286, y: 520 },
      { kind: 'amphora-cluster', x: 2490, y: 520 },
    ];

    const pillars = [310, 620, 1180, 1680, 2180, 2516];

    return {
      levelIndex: 4,
      phaseIndex: 5,
      sunTheme: 'moving',
      sunWindows: [{ x: 515, y: 111, rx: 24, ry: 24 }],
      movingSun,
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 4 · Phase 5',
      subtitle: 'Sunlight Platform Route',
      worldWidth: 2576,
      worldHeight: 860,
      spawn: { x: 96, y: 512 },
      goal: { x: 2328, y: 360, w: 128, h: 162 },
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
