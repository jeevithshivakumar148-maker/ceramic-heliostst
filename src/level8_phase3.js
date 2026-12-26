(function () {
  window.CH = window.CH || {};

  // Level 8 – The Cracked Kiln Network (Very Hard)
  // Phase 3 – The Moving Collector
  //
  // A two-mirror relay must feed a Moving Collector gliding along a diagonal
  // bronze rail (1480, 168 -> 1560, 420, period: 12s):
  //   1. Climb the West stepped ascent (y=560 -> 484 -> 404 -> 328) to reach
  //      Upper Terrace Mirror 1 (460, 260 -> +38.1°), aiming down-right beneath
  //      hanging Obstacle 1 to Tracking Mirror 2 (1040, 444).
  //   2. Cross the thermal crack & unstable slab to Tracking Mirror 2 and
  //      continuously sweep its angle (-7.3° to +7.4°) to keep the moving
  //      collector illuminated until its meter reaches 100%, locking the
  //      carriage and unsealing the Network Rail Gate!
  window.CH.createLevel8Phase3 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l8p3-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Continuous main basalt gallery floor
      { id: 'l8p3-floor-main', x: 36, y: 560, w: 2220, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l8p3-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // West Stepped Ascent to Mirror 1 Terrace (max step-up <= 80px!)
      { id: 'l8p3-step-1', x: 148, y: 484, w: 110, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l8p3-step-2', x: 256, y: 404, w: 112, h: 20, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l8p3-m1-terrace', x: 360, y: 328, w: 200, h: 24, type: 'glazed', surface: 'stone', oneWay: true },

      // Hanging Stone Obstacle blocking direct M1 -> Moving Collector (240px headroom below!)
      { id: 'l8p3-obs-1', x: 740, y: 80, w: 54, h: 240, type: 'obstacle', surface: 'stone' },

      // Unstable Stepping Slab over Mid Thermal Crack (x: 680..860)
      { id: 'l8p3-u1', x: 718, y: 488, w: 104, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.25, respawnTime: 2.4 },

      // Tracking Mirror 2 Dais (x: 1040)
      { id: 'l8p3-m2-step-l', x: 908, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l8p3-m2-dais', x: 966, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l8p3-m2-step-r', x: 1114, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Ceremonial East Exit Dais & Sealed Gate Lintel
      { id: 'l8p3-gate-dais', x: 1840, y: 520, w: 416, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l8p3-gate-lintel', x: 1870, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l8p3-wall-right', x: 2216, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l8p3-rail-door',
        x: 1877,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l8p3-collector'],
      },
    ];

    const thermalCracks = [
      { id: 'l8p3-tc-1', x: 684, y: 560, w: 172, h: 16, state: 'active' },
      { id: 'l8p3-tc-2', x: 1620, y: 560, w: 100, h: 16, state: 'active' },
    ];

    const mirrors = [
      {
        id: 'l8p3-m1',
        label: 'Upper Relay Mirror 1',
        x: 460,
        y: 260,
        pedestalBaseY: 328,
        radius: 44,
        angle: 0.18, // aligns at ~+38.1°
        minAngle: -0.2,
        maxAngle: 1.25,
        receivesSunlight: true,
        sourceX: 360,
        sourceY: 96,
        incomingDir: { x: 0.521, y: 0.854 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l8p3-m2',
        label: 'Tracking Rail Mirror 2',
        x: 1040,
        y: 444,
        pedestalBaseY: 512,
        radius: 48,
        angle: 0.0, // tracks -7.3° to +7.4° as collector glides diagonally
        minAngle: -0.7,
        maxAngle: 0.7,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l8p3-collector',
        x: 1480,
        y: 168,
        radius: 42,
        kind: 'collector',
        label: 'Diagonal Moving Collector',
        stageLabel: 'TRACK 100%',
        required: true,
        charge: 0,
        chargeTime: 3.8,
        decayRate: 0.20,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l8p3-rail-door',
        motion: {
          startX: 1480,
          startY: 168,
          endX: 1560,
          endY: 420,
          period: 12,
          phaseOffset: 0,
          stopWhenActive: true,
        },
      },
    ];

    const conduits = [
      {
        id: 'l8p3-cond-top',
        triggerId: 'l8p3-collector',
        points: [
          { x: 1480, y: 144 },
          { x: 1480, y: 124 },
          { x: 2050, y: 124 },
          { x: 2050, y: 268 },
        ],
      },
      {
        id: 'l8p3-cond-low',
        triggerId: 'l8p3-collector',
        points: [
          { x: 1560, y: 444 },
          { x: 1560, y: 500 },
          { x: 1840, y: 500 },
          { x: 1840, y: 444 },
          { x: 2050, y: 444 },
        ],
      },
    ];

    const shards = [
      { id: 'l8p3-s1', x: 204, y: 434, bob: 0.0 },
      { id: 'l8p3-s2', x: 312, y: 354, bob: 0.6 },
      { id: 'l8p3-s3', x: 460, y: 190, bob: 1.2 },
      { id: 'l8p3-s4', x: 770, y: 438, bob: 1.8 },
      { id: 'l8p3-s5', x: 1040, y: 374, bob: 2.4 },
      { id: 'l8p3-s6', x: 1280, y: 514, bob: 3.0 },
      { id: 'l8p3-s7', x: 1480, y: 294, bob: 3.6 },
      { id: 'l8p3-s8', x: 1670, y: 492, bob: 4.2 },
      { id: 'l8p3-s9', x: 1780, y: 514, bob: 4.8 },
      { id: 'l8p3-s10', x: 1940, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l8p3-p1', x: 288, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l8p3-p2', x: 1260, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l8p3-p3', x: 1986, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l8p3-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l8p3-cp-mid', x: 886, y: 560, lit: false, glow: 0 },
      { id: 'l8p3-cp-east', x: 1796, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l8p3-tablet-1',
        x: 244,
        y: 560,
        tag: 'Network Log · VIII-3',
        title: 'Diagonal Collector Rail',
        body: 'Climb to Mirror 1 (+38°) to feed Tracking Mirror 2 beneath the hanging monolith, then cross the unstable slab over the thermal crack!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l8p3-tablet-2',
        x: 1188,
        y: 560,
        tag: 'Tracking Tip',
        title: 'Follow the Carriage',
        body: 'The collector glides diagonally along its bronze track. Sweep Mirror 2 smoothly between -7° and +7° until the meter hits 100%!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l8p3-g-m1', x: 460, y: 162, kind: 'mirror', label: '1. AIM DOWN TO M2 ↘', keys: ['E', 'A/D'] },
      { id: 'l8p3-g-m2', x: 1040, y: 340, kind: 'mirror', label: '2. TRACK MOVING COLLECTOR →', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 360, width: 132, skew: 42, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 560, y: 124, len: 158, color: '#3bc4be' },
      { kind: 'mosaic-panel', x: 1220, y: 214, w: 142, h: 104 },
      { kind: 'banner', x: 1700, y: 124, len: 164, color: '#f09448' },
      { kind: 'kiln-gate', x: 2050, y: 520 },
      { kind: 'amphora-cluster', x: 1948, y: 520 },
      { kind: 'amphora-cluster', x: 2152, y: 520 },
    ];

    const pillars = [310, 620, 1220, 1840, 2196];

    return {
      levelIndex: 8,
      phaseIndex: 3,
      sunTheme: 'evening',
      sunWindows: [{ x: 360, y: 96, rx: 30, ry: 20 }],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 8 · Phase 3',
      subtitle: 'The Moving Collector',
      worldWidth: 2256,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 1990, y: 360, w: 128, h: 162 },
      killY: 820,
      platforms,
      doors,
      thermalCracks,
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
