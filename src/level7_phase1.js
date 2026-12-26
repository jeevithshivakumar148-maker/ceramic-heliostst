(function () {
  window.CH = window.CH || {};

  // Level 7 – Advanced Heliostat Chambers (Hard)
  // Phase 1 – Three-Mirror Assembly
  //
  // The player coordinates three adjustable heliostat mirrors across tiered
  // platforms and stone obstacles to establish one continuous sunlight path:
  //   - Skylight (380, 80) -> Mirror 1 (460, 200, terrace y=268 -> +47.7°)
  //   - -> Mirror 2 (760, 444, dais y=512 -> +20.7°)
  //   - -> Mirror 3 (1360, 468, sunken dais y=536 -> -12.0°) beneath Obstacle 1
  //   - -> Over Obstacle 2 into the Assembly Collector (1860, 220)!
  window.CH.createLevel7Phase1 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l7p1-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Continuous main basalt gallery floor
      { id: 'l7p1-floor-main', x: 36, y: 560, w: 2340, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l7p1-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Stepped Ascent to Mirror 1 High Terrace (max step-up <= 88px!)
      { id: 'l7p1-step-1', x: 148, y: 472, w: 110, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l7p1-step-2', x: 244, y: 384, w: 116, h: 20, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l7p1-step-3', x: 320, y: 300, w: 100, h: 20, type: 'rack', surface: 'wood', oneWay: true },
      { id: 'l7p1-m1-terrace', x: 376, y: 268, w: 184, h: 24, type: 'glazed', surface: 'stone', oneWay: true },

      // Mirror 2 Dais (x: 760)
      { id: 'l7p1-m2-step-l', x: 628, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l7p1-m2-dais', x: 686, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l7p1-m2-step-r', x: 834, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Hanging Stone Obstacle 1 (blocks M1->Col and M2->Col; 164px headroom below!)
      { id: 'l7p1-obs-1', x: 1020, y: 80, w: 54, h: 316, type: 'obstacle', surface: 'stone' },

      // Mirror 3 Sunken Dais (x: 1360, base y=536)
      { id: 'l7p1-m3-dais', x: 1296, y: 536, w: 128, h: 24, type: 'glazed', surface: 'stone' },

      // Floor Stone Obstacle 2 (crossed via wooden step-racks!)
      { id: 'l7p1-obs2-step-l', x: 1504, y: 472, w: 72, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l7p1-obs-2', x: 1580, y: 380, w: 54, h: 180, type: 'obstacle', surface: 'stone' },
      { id: 'l7p1-obs2-step-r', x: 1638, y: 472, w: 72, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // Ceremonial East Exit Dais & Sealed Gate Lintel
      { id: 'l7p1-gate-dais', x: 1980, y: 520, w: 396, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l7p1-gate-lintel', x: 2010, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l7p1-wall-right', x: 2336, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l7p1-assembly-door',
        x: 2017,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l7p1-collector'],
      },
    ];

    const mirrors = [
      {
        id: 'l7p1-m1',
        label: 'Upper Assembly Mirror 1',
        x: 460,
        y: 200,
        pedestalBaseY: 268,
        radius: 44,
        angle: 0.22, // aligns at ~+47.7°
        minAngle: -0.2,
        maxAngle: 1.35,
        receivesSunlight: true,
        sourceX: 380,
        sourceY: 80,
        incomingDir: { x: 0.555, y: 0.832 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l7p1-m2',
        label: 'Valley Assembly Mirror 2',
        x: 760,
        y: 444,
        pedestalBaseY: 512,
        radius: 46,
        angle: -0.12, // aligns at ~+20.7°
        minAngle: -0.7,
        maxAngle: 1.0,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
      {
        id: 'l7p1-m3',
        label: 'East Assembly Mirror 3',
        x: 1360,
        y: 468,
        pedestalBaseY: 536,
        radius: 46,
        angle: 0.24, // aligns at ~-12.0°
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
        id: 'l7p1-collector',
        x: 1860,
        y: 220,
        radius: 46,
        kind: 'collector',
        label: 'Assembly Collector',
        stageLabel: '3-MIRROR',
        required: true,
        charge: 0,
        chargeTime: 2.0,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l7p1-assembly-door',
      },
    ];

    const conduits = [
      {
        id: 'l7p1-cond-1',
        triggerId: 'l7p1-collector',
        points: [
          { x: 1860, y: 268 },
          { x: 1860, y: 500 },
          { x: 1980, y: 500 },
          { x: 1980, y: 444 },
          { x: 2180, y: 444 },
        ],
      },
    ];

    const shards = [
      { id: 'l7p1-s1', x: 204, y: 422, bob: 0.0 },
      { id: 'l7p1-s2', x: 300, y: 336, bob: 0.6 },
      { id: 'l7p1-s3', x: 460, y: 130, bob: 1.2 },
      { id: 'l7p1-s4', x: 760, y: 374, bob: 1.8 },
      { id: 'l7p1-s5', x: 1047, y: 438, bob: 2.4 },
      { id: 'l7p1-s6', x: 1360, y: 398, bob: 3.0 },
      { id: 'l7p1-s7', x: 1540, y: 422, bob: 3.6 },
      { id: 'l7p1-s8', x: 1607, y: 332, bob: 4.2 },
      { id: 'l7p1-s9', x: 1860, y: 514, bob: 4.8 },
      { id: 'l7p1-s10', x: 2080, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l7p1-p1', x: 288, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l7p1-p2', x: 1180, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l7p1-p3', x: 2126, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l7p1-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l7p1-cp-mid', x: 960, y: 560, lit: false, glow: 0 },
      { id: 'l7p1-cp-east', x: 1920, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l7p1-tablet-1',
        x: 244,
        y: 560,
        tag: 'Heliostat Log · VII-1',
        title: 'Three-Mirror Assembly',
        body: 'Climb the West wooden steps to reach Mirror 1, then coordinate all three mirrors into one continuous relay beneath Obstacle 1 and over Obstacle 2!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l7p1-tablet-2',
        x: 1220,
        y: 560,
        tag: 'Final Bounce',
        title: 'Over the Floor Monolith',
        body: 'Once Mirror 2 threads light under the hanging stone to Mirror 3, tilt Mirror 3 upward (-12°) over Obstacle 2 to charge the Assembly Collector!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l7p1-g-m1', x: 460, y: 110, kind: 'mirror', label: '1. DOWN TO M2 ↘', keys: ['E', 'A/D'] },
      { id: 'l7p1-g-m2', x: 760, y: 340, kind: 'mirror', label: '2. UNDER OBSTACLE 1 →', keys: ['E', 'A/D'] },
      { id: 'l7p1-g-m3', x: 1360, y: 364, kind: 'mirror', label: '3. OVER OBSTACLE 2 ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 380, width: 136, skew: 44, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 560, y: 124, len: 158, color: '#3b8ad4' },
      { kind: 'mosaic-panel', x: 1200, y: 214, w: 142, h: 104 },
      { kind: 'banner', x: 1740, y: 124, len: 164, color: '#e8a83b' },
      { kind: 'kiln-gate', x: 2180, y: 520 },
      { kind: 'amphora-cluster', x: 2076, y: 520 },
      { kind: 'amphora-cluster', x: 2270, y: 520 },
    ];

    const pillars = [310, 880, 1460, 1980, 2316];

    return {
      levelIndex: 7,
      phaseIndex: 1,
      sunTheme: 'default',
      sunWindows: [{ x: 380, y: 80, rx: 32, ry: 20 }],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 7 · Phase 1',
      subtitle: 'Three-Mirror Assembly',
      worldWidth: 2376,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2120, y: 360, w: 128, h: 162 },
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
