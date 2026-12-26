(function () {
  window.CH = window.CH || {};

  // Level 6 – Dual Collector Challenge (Hard)
  // Phase 4 – Mirror Position Management
  //
  // Three rail-mounted mirrors must be positioned (W/S or Shift+Drag) AND angled
  // carefully around stone obstacles to activate both collectors:
  //   - Route 1 (West): Slide Mirror 1 right on its floor rail (x: 420 -> 560)
  //     to clear hanging Obstacle 1 and ignite Collector 1 (980, 260).
  //   - Route 2 (East): Lift Mirror 2 up its vertical elevator rail (y: 456 -> 316)
  //     to clear floor Obstacle 2, AND slide Mirror 3 right on its floor rail
  //     (x: 1560 -> 1700) to clear hanging Obstacle 3 and ignite Collector 2 (2060, 240)!
  window.CH.createLevel6Phase4 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l6p4-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Continuous main basalt gallery floor
      { id: 'l6p4-floor-main', x: 36, y: 560, w: 2560, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l6p4-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Mirror 1 Horizontal Rail Dais (x: 380..660)
      { id: 'l6p4-m1-dais', x: 380, y: 512, w: 280, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l6p4-m1-step-l', x: 322, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l6p4-m1-step-r', x: 660, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Obstacle 1: hanging stone monolith blocking M1 at x=420 from hitting Collector 1
      { id: 'l6p4-obs-1', x: 680, y: 100, w: 54, h: 266, type: 'obstacle', surface: 'stone' },

      // Mirror 2 Vertical Lift Rail Dais (x: 1260)
      { id: 'l6p4-m2-dais', x: 1186, y: 524, w: 148, h: 36, type: 'glazed', surface: 'stone' },

      // Obstacle 2: floor stone monolith (blocks M2 when low; stepped rack helps jump over!)
      { id: 'l6p4-obs2-step-l', x: 1316, y: 472, w: 62, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l6p4-obs-2', x: 1380, y: 384, w: 54, h: 176, type: 'obstacle', surface: 'stone' },
      { id: 'l6p4-obs2-step-r', x: 1436, y: 472, w: 62, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // Mirror 3 Horizontal Rail Dais (x: 1520..1800)
      { id: 'l6p4-m3-dais', x: 1520, y: 524, w: 280, h: 36, type: 'glazed', surface: 'stone' },

      // Obstacle 3: hanging stone monolith blocking M3 at x=1560 from hitting Collector 2
      { id: 'l6p4-obs-3', x: 1820, y: 100, w: 54, h: 230, type: 'obstacle', surface: 'stone' },

      // Ceremonial East Exit Dais & Sealed Gate Lintel
      { id: 'l6p4-gate-dais', x: 2220, y: 520, w: 376, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l6p4-gate-lintel', x: 2250, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l6p4-wall-right', x: 2556, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l6p4-dual-door',
        x: 2257,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l6p4-col-1', 'l6p4-col-2'],
      },
    ];

    const mirrors = [
      {
        id: 'l6p4-m1',
        label: 'West Rail Mirror',
        x: 420,
        y: 444,
        pedestalBaseY: 512,
        railMinX: 410,
        railMaxX: 600,
        radius: 44,
        angle: 0.42, // slide right to ~560 & aim +18.5°
        minAngle: -0.4,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 380,
        sourceY: 124,
        incomingDir: { x: 0.124, y: 0.992 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l6p4-m2',
        label: 'Center Lift Mirror',
        x: 1260,
        y: 456,
        pedestalBaseY: 524,
        railMinY: 280,
        railMaxY: 456,
        radius: 44,
        angle: 0.56, // lift up to ~316 & aim +40.0°
        minAngle: -0.2,
        maxAngle: 1.25,
        receivesSunlight: true,
        sourceX: 1160,
        sourceY: 124,
        incomingDir: { x: 0.289, y: 0.957 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l6p4-m3',
        label: 'East Rail Mirror',
        x: 1560,
        y: 456,
        pedestalBaseY: 524,
        railMinX: 1550,
        railMaxX: 1740,
        radius: 46,
        angle: -0.25, // slide right to ~1700 & aim -6.7°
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
        id: 'l6p4-col-1',
        x: 980,
        y: 260,
        radius: 44,
        kind: 'collector',
        label: 'First Collector',
        stageLabel: 'COLLECTOR 1',
        required: true,
        charge: 0,
        chargeTime: 1.8,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l6p4-dual-door',
      },
      {
        id: 'l6p4-col-2',
        x: 2060,
        y: 240,
        radius: 44,
        kind: 'collector',
        label: 'Second Collector',
        stageLabel: 'COLLECTOR 2',
        required: true,
        charge: 0,
        chargeTime: 1.8,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l6p4-dual-door',
      },
    ];

    const conduits = [
      {
        id: 'l6p4-cond-1',
        triggerId: 'l6p4-col-1',
        points: [
          { x: 980, y: 212 },
          { x: 980, y: 140 },
          { x: 2430, y: 140 },
          { x: 2430, y: 268 },
        ],
      },
      {
        id: 'l6p4-cond-2',
        triggerId: 'l6p4-col-2',
        points: [
          { x: 2060, y: 288 },
          { x: 2060, y: 500 },
          { x: 2220, y: 500 },
          { x: 2220, y: 444 },
          { x: 2430, y: 444 },
        ],
      },
    ];

    const shards = [
      { id: 'l6p4-s1', x: 210, y: 514, bob: 0.0 },
      { id: 'l6p4-s2', x: 520, y: 374, bob: 0.6 },
      { id: 'l6p4-s3', x: 707, y: 422, bob: 1.2 },
      { id: 'l6p4-s4', x: 980, y: 514, bob: 1.8 },
      { id: 'l6p4-s5', x: 1260, y: 260, bob: 2.4 },
      { id: 'l6p4-s6', x: 1407, y: 336, bob: 3.0 },
      { id: 'l6p4-s7', x: 1680, y: 384, bob: 3.6 },
      { id: 'l6p4-s8', x: 1847, y: 422, bob: 4.2 },
      { id: 'l6p4-s9', x: 2080, y: 514, bob: 4.8 },
      { id: 'l6p4-s10', x: 2320, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l6p4-p1', x: 288, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l6p4-p2', x: 1080, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l6p4-p3', x: 2366, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l6p4-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l6p4-cp-mid', x: 1120, y: 560, lit: false, glow: 0 },
      { id: 'l6p4-cp-east', x: 2160, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l6p4-tablet-1',
        x: 244,
        y: 560,
        tag: 'Dual Collector Log · IV',
        title: 'Positioning Matters',
        body: 'Hold E and use W/S to slide rail mirrors horizontally or lift them vertically! Slide Mirror 1 right to clear the hanging monolith and hit Collector 1.',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l6p4-tablet-2',
        x: 1140,
        y: 560,
        tag: 'East Rail Strategy',
        title: 'Lift & Slide',
        body: 'Lift Mirror 2 up its vertical rail (W) to clear the floor monolith, then slide Mirror 3 right (W) past the hanging stone to ignite Collector 2!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l6p4-g-m1', x: 510, y: 340, kind: 'mirror', label: 'W/S SLIDE RIGHT →', keys: ['E', 'W/S'] },
      { id: 'l6p4-g-m2', x: 1260, y: 220, kind: 'mirror', label: 'W/S LIFT HIGH ↑', keys: ['E', 'W/S'] },
      { id: 'l6p4-g-m3', x: 1650, y: 350, kind: 'mirror', label: 'W/S SLIDE RIGHT →', keys: ['E', 'W/S'] },
    ];

    const sunbeams = [
      { x: 380, width: 140, skew: 30, alpha: 0.1, warm: true },
      { x: 1160, width: 140, skew: 32, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 320, y: 124, len: 158, color: '#3b8ad4' },
      { kind: 'mosaic-panel', x: 840, y: 246, w: 138, h: 102 },
      { kind: 'banner', x: 1920, y: 124, len: 164, color: '#a86ee8' },
      { kind: 'kiln-gate', x: 2430, y: 520 },
      { kind: 'amphora-cluster', x: 2328, y: 520 },
      { kind: 'amphora-cluster', x: 2532, y: 520 },
    ];

    const pillars = [310, 820, 1080, 1940, 2220, 2536];

    return {
      levelIndex: 6,
      phaseIndex: 4,
      sunTheme: 'default',
      sunWindows: [
        { x: 380, y: 124, rx: 32, ry: 22 },
        { x: 1160, y: 124, rx: 32, ry: 22 },
      ],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 6 · Phase 4',
      subtitle: 'Mirror Position Management',
      worldWidth: 2596,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2370, y: 360, w: 128, h: 162 },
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
