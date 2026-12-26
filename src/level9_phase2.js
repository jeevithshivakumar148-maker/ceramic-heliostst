(function () {
  window.CH = window.CH || {};

  // Level 9 – Master of Sun and Polarity (Expert)
  // Phase 2 – The Collector Sequence
  //
  // Three collectors must be illuminated in strict I -> II -> III order:
  //   1. SEQ I  (l9p2-col-1 at 760, 230): Align Mirror 1 (+22.1°) to ignite Collector I.
  //   2. SEQ II (l9p2-col-2 at 1760, 240): Re-aim Mirror 2 (+35.9°) horizontally to
  //      Mirror 3 (-16.9°) -> Collector II (requires SEQ I active).
  //   3. SEQ III (l9p2-col-3 at 1340, 220): Re-aim Mirror 2 (+16.6°) up-right to
  //      Collector III (requires SEQ II active) to unseal the Sequence Gate!
  window.CH.createLevel9Phase2 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l9p2-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // West Hall (x: 36..880, y=500)
      { id: 'l9p2-west-floor', x: 36, y: 500, w: 844, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l9p2-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l9p2-m1-dais', x: 316, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },

      // Elevated Thermal Crossing over pulsing vent l9p2-tc-1
      { id: 'l9p2-u1', x: 548, y: 428, w: 98, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.4, respawnTime: 2.3 },
      { id: 'l9p2-shelf-1', x: 676, y: 386, w: 148, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // Central Chasm (x: 880..980) with energy bridge unlocked by SEQ I
      { id: 'l9p2-pit-1', x: 880, y: 636, w: 100, h: 224, type: 'stone', surface: 'stone' },
      { id: 'l9p2-sunbridge-1', x: 880, y: 500, w: 100, h: 18, type: 'sunbridge', surface: 'glazed', triggerId: 'l9p2-col-1', active: false, appearAlpha: 0 },

      // East Sequence Hall (x: 980..2240, y=500)
      { id: 'l9p2-east-floor', x: 980, y: 500, w: 1260, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l9p2-m2-dais', x: 1016, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l9p2-m3-dais', x: 1416, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },

      // Ceremonial East Exit Dais & Gate Lintel
      { id: 'l9p2-gate-dais', x: 1880, y: 460, w: 360, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l9p2-gate-lintel', x: 1910, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l9p2-wall-right', x: 2200, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l9p2-gate',
        x: 1917,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l9p2-col-1', 'l9p2-col-2', 'l9p2-col-3'],
      },
    ];

    const thermalCracks = [
      { id: 'l9p2-tc-1', x: 560, y: 500, w: 112, h: 16, state: 'cool', cyclePeriod: 5.0, activeDuration: 2.0, warningDuration: 1.0, phaseOffset: 0.4 },
      { id: 'l9p2-tc-chasm', x: 886, y: 636, w: 88, h: 16, state: 'active' },
      { id: 'l9p2-tc-2', x: 1240, y: 500, w: 96, h: 16, state: 'cool', cyclePeriod: 4.8, activeDuration: 1.8, warningDuration: 1.0, phaseOffset: 1.5 },
    ];

    const mirrors = [
      {
        id: 'l9p2-m1',
        label: 'Mirror 1 (Sequence I)',
        x: 380,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: -0.10, // aligns at +22.1° (+0.3866 rad)
        minAngle: -0.5,
        maxAngle: 1.1,
        receivesSunlight: true,
        sourceX: 280,
        sourceY: 124,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l9p2-m2',
        label: 'Mirror 2 (Dual Relay)',
        x: 1080,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: 0.2894, // starts aimed at Collector III (LOCKED!) -> +35.9° (0.6267) for M3, then +16.6° (0.2894) for Col III
        minAngle: -0.4,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 980,
        sourceY: 124,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l9p2-m3',
        label: 'Mirror 3 (Sequence II)',
        x: 1480,
        y: 428,
        pedestalBaseY: 496,
        radius: 46,
        angle: 0.16, // aligns at -16.9° (-0.2956 rad)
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
        id: 'l9p2-col-1',
        x: 760,
        y: 230,
        radius: 44,
        kind: 'collector',
        label: 'Collector I',
        stageLabel: 'SEQ I',
        required: true,
        charge: 0,
        chargeTime: 1.6,
        active: false,
        litThisFrame: false,
      },
      {
        id: 'l9p2-col-2',
        x: 1760,
        y: 240,
        radius: 44,
        kind: 'collector',
        label: 'Collector II',
        stageLabel: 'SEQ II',
        requiresPreviousId: 'l9p2-col-1',
        required: true,
        charge: 0,
        chargeTime: 1.6,
        active: false,
        litThisFrame: false,
      },
      {
        id: 'l9p2-col-3',
        x: 1340,
        y: 220,
        radius: 44,
        kind: 'collector',
        label: 'Collector III',
        stageLabel: 'SEQ III',
        requiresPreviousId: 'l9p2-col-2',
        required: true,
        charge: 0,
        chargeTime: 1.6,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l9p2-gate',
      },
    ];

    const conduits = [
      { id: 'l9p2-cond-1', triggerId: 'l9p2-col-1', points: [{ x: 760, y: 278 }, { x: 760, y: 500 }, { x: 880, y: 500 }] },
      { id: 'l9p2-cond-2', triggerId: 'l9p2-col-2', points: [{ x: 1760, y: 288 }, { x: 1760, y: 460 }, { x: 2060, y: 460 }, { x: 2060, y: 380 }] },
      { id: 'l9p2-cond-3', triggerId: 'l9p2-col-3', points: [{ x: 1340, y: 172 }, { x: 1340, y: 124 }, { x: 2060, y: 124 }, { x: 2060, y: 260 }] },
    ];

    const shards = [
      { id: 'l9p2-s1', x: 380, y: 358, bob: 0.0 },
      { id: 'l9p2-s2', x: 597, y: 376, bob: 0.7 },
      { id: 'l9p2-s3', x: 750, y: 334, bob: 1.4 },
      { id: 'l9p2-s4', x: 930, y: 454, bob: 2.1 },
      { id: 'l9p2-s5', x: 1080, y: 358, bob: 2.8 },
      { id: 'l9p2-s6', x: 1480, y: 358, bob: 3.5 },
      { id: 'l9p2-s7', x: 1760, y: 454, bob: 4.2 },
      { id: 'l9p2-s8', x: 1976, y: 412, bob: 4.9, isRelic: true },
    ];

    const pots = [
      { id: 'l9p2-p1', x: 146, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l9p2-p2', x: 1012, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l9p2-p3', x: 2020, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l9p2-cp-1', x: 112, y: 500, lit: true, glow: 1 },
      { id: 'l9p2-cp-2', x: 1004, y: 500, lit: false, glow: 0 },
      { id: 'l9p2-cp-3', x: 1800, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l9p2-tablet-1',
        x: 244,
        y: 500,
        tag: 'Sequence Trial · IX-2',
        title: 'Strict I → II → III Order',
        body: 'Collectors ignite only in order: SEQ I first (+22.1° on Mirror 1) to form the sunbridge, then SEQ II, then SEQ III!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l9p2-tablet-2',
        x: 1170,
        y: 500,
        tag: 'Dual Relay',
        title: 'Re-Aiming Mirror 2',
        body: 'Collector III is locked until Collector II ignites! Rotate Mirror 2 to +35.9° first to bounce through Mirror 3 (-16.9°) into SEQ II, then return Mirror 2 to +16.6° for SEQ III!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l9p2-g-m1', x: 380, y: 326, kind: 'mirror', label: 'IGNITE SEQ I ↗', keys: ['E', 'A/D'] },
      { id: 'l9p2-g-m2', x: 1080, y: 326, kind: 'mirror', label: 'FIRST M3 (+36°) · THEN III (+17°)', keys: ['E', 'A/D'] },
      { id: 'l9p2-g-m3', x: 1480, y: 326, kind: 'mirror', label: 'IGNITE SEQ II ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 280, width: 136, skew: 36, alpha: 0.11, warm: true },
      { x: 980, width: 136, skew: 36, alpha: 0.11, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'mosaic-panel', x: 540, y: 204, w: 132, h: 96 },
      { kind: 'banner', x: 930, y: 124, len: 158, color: '#b87cf5' },
      { kind: 'kiln-gate', x: 2060, y: 460 },
      { kind: 'amphora-cluster', x: 1976, y: 460 },
      { kind: 'amphora-cluster', x: 2146, y: 460 },
    ];

    const pillars = [210, 500, 1200, 1650, 1860, 2180];

    return {
      levelIndex: 9,
      phaseIndex: 2,
      sunTheme: 'afternoon',
      sunWindows: [
        { x: 280, y: 124, rx: 32, ry: 22 },
        { x: 980, y: 124, rx: 32, ry: 22 },
      ],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 9 · Phase 2',
      subtitle: 'The Collector Sequence',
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
