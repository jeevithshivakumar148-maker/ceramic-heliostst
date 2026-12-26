(function () {
  window.CH = window.CH || {};

  // Level 7 – Advanced Heliostat Chambers (Hard)
  // Phase 2 – Elevated Reflection
  //
  // All three heliostat mirrors sit on distinct elevated platform heights:
  //   - High West Balcony (y=240): Mirror 1 (440, 172 -> +39.6°)
  //   - Mid-Center Terrace (y=412): Mirror 2 (780, 344 -> +15.7°)
  //   - Mid-East Balcony (y=456): Mirror 3 (1340, 388 -> -8.7°)
  //
  // Navigate across the stepped aerial platforms, align all three elevated
  // mirrors beneath the hanging monolith (1020..1074, y: 60..330), and
  // ignite the Skyline Collector (1860, 180)!
  window.CH.createLevel7Phase2 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l7p2-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Continuous main gallery floor
      { id: 'l7p2-floor-main', x: 36, y: 560, w: 2340, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l7p2-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // West Ascent to High Balcony (max step-up <= 88px!)
      { id: 'l7p2-step-1', x: 148, y: 472, w: 112, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l7p2-step-2', x: 236, y: 388, w: 116, h: 20, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l7p2-step-3', x: 296, y: 304, w: 108, h: 20, type: 'rack', surface: 'wood', oneWay: true },
      { id: 'l7p2-m1-balcony', x: 356, y: 240, w: 180, h: 24, type: 'glazed', surface: 'stone', oneWay: true },

      // Mid-Center Terrace (y=412, reachable from floor via step-mid or drop from M1!)
      { id: 'l7p2-m2-step', x: 580, y: 484, w: 96, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l7p2-m2-terrace', x: 688, y: 412, w: 188, h: 26, type: 'glazed', surface: 'stone', oneWay: true, pillarsTo: 560 },

      // Hanging Stone Obstacle (blocks M1->Col and M2->Col; 230px headroom below!)
      { id: 'l7p2-obs-1', x: 1020, y: 60, w: 54, h: 270, type: 'obstacle', surface: 'stone' },

      // Mid-East Terrace (y=456, step-up 60px from east-step)
      { id: 'l7p2-east-step', x: 1140, y: 508, w: 92, h: 52, type: 'stone', surface: 'stone' },
      { id: 'l7p2-m3-balcony', x: 1244, y: 456, w: 196, h: 104, type: 'glazed', surface: 'stone' },

      // Optional High Aerial Catwalk for bonus shards
      { id: 'l7p2-sky-catwalk', x: 1520, y: 380, w: 156, h: 20, type: 'masonry', surface: 'stone', oneWay: true },

      // Ceremonial East Exit Dais & Sealed Gate Lintel
      { id: 'l7p2-gate-dais', x: 1980, y: 520, w: 396, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l7p2-gate-lintel', x: 2010, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l7p2-wall-right', x: 2336, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l7p2-elevated-door',
        x: 2017,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l7p2-collector'],
      },
    ];

    const mirrors = [
      {
        id: 'l7p2-m1',
        label: 'High Balcony Mirror 1',
        x: 440,
        y: 172,
        pedestalBaseY: 240,
        radius: 44,
        angle: 0.16, // aligns at ~+39.6°
        minAngle: -0.2,
        maxAngle: 1.3,
        receivesSunlight: true,
        sourceX: 360,
        sourceY: 68,
        incomingDir: { x: 0.614, y: 0.789 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l7p2-m2',
        label: 'Mid Terrace Mirror 2',
        x: 780,
        y: 344,
        pedestalBaseY: 412,
        radius: 46,
        angle: -0.14, // aligns at ~+15.7°
        minAngle: -0.6,
        maxAngle: 1.0,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
      {
        id: 'l7p2-m3',
        label: 'East Balcony Mirror 3',
        x: 1340,
        y: 388,
        pedestalBaseY: 456,
        radius: 46,
        angle: 0.28, // aligns at ~-8.7°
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
        id: 'l7p2-collector',
        x: 1860,
        y: 180,
        radius: 46,
        kind: 'collector',
        label: 'Skyline Collector',
        stageLabel: 'ELEVATED',
        required: true,
        charge: 0,
        chargeTime: 2.0,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l7p2-elevated-door',
      },
    ];

    const conduits = [
      {
        id: 'l7p2-cond-1',
        triggerId: 'l7p2-collector',
        points: [
          { x: 1860, y: 228 },
          { x: 1860, y: 500 },
          { x: 1980, y: 500 },
          { x: 1980, y: 444 },
          { x: 2180, y: 444 },
        ],
      },
    ];

    const shards = [
      { id: 'l7p2-s1', x: 204, y: 422, bob: 0.0 },
      { id: 'l7p2-s2', x: 294, y: 338, bob: 0.6 },
      { id: 'l7p2-s3', x: 440, y: 102, bob: 1.2 },
      { id: 'l7p2-s4', x: 780, y: 274, bob: 1.8 },
      { id: 'l7p2-s5', x: 1047, y: 438, bob: 2.4 },
      { id: 'l7p2-s6', x: 1340, y: 318, bob: 3.0 },
      { id: 'l7p2-s7', x: 1598, y: 332, bob: 3.6 },
      { id: 'l7p2-s8', x: 1740, y: 514, bob: 4.2 },
      { id: 'l7p2-s9', x: 1880, y: 514, bob: 4.8 },
      { id: 'l7p2-s10', x: 2080, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l7p2-p1', x: 288, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l7p2-p2', x: 1300, y: 456, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 456 },
      { id: 'l7p2-p3', x: 2126, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l7p2-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l7p2-cp-mid', x: 940, y: 560, lit: false, glow: 0 },
      { id: 'l7p2-cp-east', x: 1920, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l7p2-tablet-1',
        x: 244,
        y: 560,
        tag: 'Heliostat Log · VII-2',
        title: 'Tiered Sky Balconies',
        body: 'Each mirror sits on a different platform height: High West Balcony (240), Mid-Center Terrace (412), and East Balcony (456). Climb to Mirror 1 to start the aerial relay!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l7p2-tablet-2',
        x: 1180,
        y: 508,
        tag: 'East Balcony Note',
        title: 'Final Ascent Beam',
        body: 'From the East Balcony, tilt Mirror 3 upward (-8.7°) to launch the beam into the Skyline Collector high above!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l7p2-g-m1', x: 440, y: 92, kind: 'mirror', label: '1. HIGH BALCONY →', keys: ['E', 'A/D'] },
      { id: 'l7p2-g-m2', x: 780, y: 246, kind: 'mirror', label: '2. UNDER STONE →', keys: ['E', 'A/D'] },
      { id: 'l7p2-g-m3', x: 1340, y: 290, kind: 'mirror', label: '3. TO SKYLINE ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 360, width: 132, skew: 46, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 600, y: 124, len: 158, color: '#52c4e8' },
      { kind: 'mosaic-panel', x: 1180, y: 214, w: 142, h: 104 },
      { kind: 'banner', x: 1700, y: 124, len: 164, color: '#b37be8' },
      { kind: 'kiln-gate', x: 2180, y: 520 },
      { kind: 'amphora-cluster', x: 2076, y: 520 },
      { kind: 'amphora-cluster', x: 2270, y: 520 },
    ];

    const pillars = [310, 900, 1480, 1980, 2316];

    return {
      levelIndex: 7,
      phaseIndex: 2,
      sunTheme: 'default',
      sunWindows: [{ x: 360, y: 68, rx: 30, ry: 18 }],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 7 · Phase 2',
      subtitle: 'Elevated Reflection',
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
