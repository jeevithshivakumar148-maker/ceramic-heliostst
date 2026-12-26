(function () {
  window.CH = window.CH || {};

  // Level 10 – The Grand Sunlit Kiln (Final Level)
  // Phase 1 – Entrance to the Grand Kiln
  //
  // The player approaches the enormous ancient Grand Kiln across the West
  // Causeway, navigates a pulsing thermal threshold, and establishes the
  // Grand Kiln's first sunlight connection:
  //   - Sun Window (860, 110) -> Forecourt Mirror 1 (960, 428, +35.9°)
  //   - Beneath Grand Lintel Monolith (1180, 80) -> Mirror 2 (1400, 428, -21.7°)
  //   - -> First Grand Collector (1620, 220), unsealing the Grand Outer Gate!
  window.CH.createLevel10Phase1 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l10p1-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // West Causeway & Grand Forecourt (x: 36..2240, y=500)
      { id: 'l10p1-floor', x: 36, y: 500, w: 2204, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l10p1-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Ceremonial Approach Steps & Elevated Alcove over thermal threshold
      { id: 'l10p1-grand-step-1', x: 260, y: 456, w: 120, h: 44, type: 'masonry', surface: 'stone' },
      { id: 'l10p1-u1', x: 460, y: 422, w: 100, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.4, respawnTime: 2.2 },
      { id: 'l10p1-alcove', x: 590, y: 382, w: 140, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Forecourt Mirror Daises & Grand Lintel Monolith
      { id: 'l10p1-m1-dais', x: 896, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l10p1-obs-1', x: 1180, y: 80, w: 58, h: 290, type: 'obstacle', surface: 'stone' },
      { id: 'l10p1-m2-dais', x: 1336, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },

      // Ceremonial Grand Kiln Outer Gate Dais & Lintel
      { id: 'l10p1-gate-dais', x: 1880, y: 460, w: 360, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l10p1-gate-lintel', x: 1910, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l10p1-wall-right', x: 2200, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l10p1-gate',
        x: 1917,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l10p1-col-1'],
      },
    ];

    const thermalCracks = [
      { id: 'l10p1-tc-1', x: 470, y: 500, w: 108, h: 16, state: 'cool', cyclePeriod: 5.0, activeDuration: 1.9, warningDuration: 1.0, phaseOffset: 0.3 },
    ];

    const mirrors = [
      {
        id: 'l10p1-m1',
        label: 'Forecourt Mirror 1',
        x: 960,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: 0.14, // aligns at +35.9° (+0.6267 rad)
        minAngle: -0.4,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 860,
        sourceY: 110,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l10p1-m2',
        label: 'Grand Kiln Mirror 2',
        x: 1400,
        y: 428,
        pedestalBaseY: 496,
        radius: 46,
        angle: 0.18, // aligns at -21.7° (-0.3787 rad)
        minAngle: -0.9,
        maxAngle: 0.8,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l10p1-col-1',
        x: 1620,
        y: 220,
        radius: 46,
        kind: 'collector',
        label: 'First Grand Collector',
        stageLabel: 'GRAND I',
        required: true,
        charge: 0,
        chargeTime: 1.7,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l10p1-gate',
      },
    ];

    const conduits = [
      { id: 'l10p1-cond-1', triggerId: 'l10p1-col-1', points: [{ x: 1620, y: 268 }, { x: 1620, y: 460 }, { x: 1880, y: 460 }, { x: 1880, y: 420 }, { x: 2060, y: 420 }] },
    ];

    const shards = [
      { id: 'l10p1-s1', x: 320, y: 410, bob: 0.0 },
      { id: 'l10p1-s2', x: 510, y: 372, bob: 0.7 },
      { id: 'l10p1-s3', x: 660, y: 332, bob: 1.4 },
      { id: 'l10p1-s4', x: 960, y: 358, bob: 2.1 },
      { id: 'l10p1-s5', x: 1209, y: 454, bob: 2.8 },
      { id: 'l10p1-s6', x: 1400, y: 358, bob: 3.5 },
      { id: 'l10p1-s7', x: 1620, y: 454, bob: 4.2 },
      { id: 'l10p1-s8', x: 1976, y: 412, bob: 4.9, isRelic: true },
    ];

    const pots = [
      { id: 'l10p1-p1', x: 152, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l10p1-p2', x: 786, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l10p1-p3', x: 2020, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l10p1-cp-1', x: 112, y: 500, lit: true, glow: 1 },
      { id: 'l10p1-cp-2', x: 820, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l10p1-tablet-1',
        x: 214,
        y: 500,
        tag: 'Grand Kiln · X-1',
        title: 'The Enormous Sunlit Kiln',
        body: 'At last you stand before the Grand Sunlit Kiln! Cross the thermal threshold ahead and establish the kiln’s first sunlight connection in the Grand Forecourt.',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l10p1-tablet-2',
        x: 1080,
        y: 500,
        tag: 'First Connection',
        title: 'Under the Grand Lintel',
        body: 'Align Mirror 1 (+35.9°) beneath the carved Grand Lintel to Mirror 2 (-21.7°) and awaken the First Grand Collector!',
        prompt: 'Read Inscription',
      },
    ];

    const glyphs = [
      { id: 'l10p1-g-m1', x: 960, y: 326, kind: 'mirror', label: 'UNDER LINTEL →', keys: ['E', 'A/D'] },
      { id: 'l10p1-g-m2', x: 1400, y: 326, kind: 'mirror', label: 'IGNITE GRAND I ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 860, width: 146, skew: 38, alpha: 0.12, warm: true },
      { x: 1720, width: 120, skew: 32, alpha: 0.06, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'mosaic-panel', x: 310, y: 204, w: 148, h: 108 },
      { kind: 'banner', x: 660, y: 124, len: 168, color: '#ffd97d' },
      { kind: 'mosaic-panel', x: 1550, y: 300, w: 142, h: 100 },
      { kind: 'kiln-gate', x: 2060, y: 460 },
      { kind: 'amphora-cluster', x: 1976, y: 460 },
      { kind: 'amphora-cluster', x: 2146, y: 460 },
    ];

    const pillars = [210, 440, 760, 1280, 1740, 2180];

    return {
      levelIndex: 10,
      phaseIndex: 1,
      sunTheme: 'noon',
      sunWindows: [
        { x: 860, y: 110, rx: 36, ry: 24 },
      ],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 10 · Phase 1',
      subtitle: 'Entrance to the Grand Kiln',
      worldWidth: 2240,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 2000, y: 300, w: 128, h: 162 },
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
