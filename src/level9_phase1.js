(function () {
  window.CH = window.CH || {};

  // Level 9 – Master of Sun and Polarity (Expert)
  // Phase 1 – Master Mirror Alignment
  //
  // Five adjustable heliostat mirrors form a W-shaped zig-zag reflection chain:
  //   - Sun Window (300, 124) -> Mirror 1 (400, 428, +23.4°)
  //   - -> Mirror 2 (760, 260 elevated, +181.0°)
  //   - -> Mirror 3 (1090, 428, 0.0°)
  //   - -> Mirror 4 (1420, 260 elevated, +179.7°)
  //   - -> Mirror 5 (1760, 428, -9.2°)
  //   - -> Master Collector (1960, 230), unsealing the Expert Hall Gate!
  window.CH.createLevel9Phase1 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l9p1-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Main Hall Floor (x: 36..2360, y=500)
      { id: 'l9p1-floor', x: 36, y: 500, w: 2324, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l9p1-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Mirror 1, 3, 5 Floor Daises
      { id: 'l9p1-m1-dais', x: 336, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l9p1-m3-dais', x: 1026, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l9p1-m5-dais', x: 1696, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },

      // Elevated Balcony for Mirror 2 (x: 680..840, y=332)
      { id: 'l9p1-step-2', x: 570, y: 416, w: 96, h: 20, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l9p1-balcony-2', x: 680, y: 332, w: 160, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Elevated Balcony for Mirror 4 (x: 1340..1500, y=332)
      { id: 'l9p1-step-4', x: 1230, y: 416, w: 96, h: 20, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l9p1-balcony-4', x: 1340, y: 332, w: 160, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Upper Stone Monoliths blocking horizontal shortcut rays
      { id: 'l9p1-obs-1', x: 900, y: 80, w: 54, h: 180, type: 'obstacle', surface: 'stone' },
      { id: 'l9p1-obs-2', x: 1560, y: 80, w: 54, h: 180, type: 'obstacle', surface: 'stone' },

      // Ceremonial East Exit Dais & Gate Lintel
      { id: 'l9p1-gate-dais', x: 2000, y: 460, w: 360, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l9p1-gate-lintel', x: 2030, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l9p1-wall-right', x: 2320, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l9p1-gate',
        x: 2037,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l9p1-col'],
      },
    ];

    const mirrors = [
      {
        id: 'l9p1-m1',
        label: 'Mirror 1 (West Floor)',
        x: 400,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: -0.08, // aligns at +23.4° (+0.4084 rad)
        minAngle: -0.4,
        maxAngle: 1.1,
        receivesSunlight: true,
        sourceX: 300,
        sourceY: 124,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l9p1-m2',
        label: 'Mirror 2 (Upper West)',
        x: 760,
        y: 260,
        pedestalBaseY: 332,
        radius: 46,
        angle: 2.65, // aligns at +181.0° (+3.1587 rad)
        minAngle: 2.4,
        maxAngle: 3.9,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
      {
        id: 'l9p1-m3',
        label: 'Mirror 3 (Center Floor)',
        x: 1090,
        y: 428,
        pedestalBaseY: 496,
        radius: 46,
        angle: 0.38, // aligns at 0.0° (0.0000 rad)
        minAngle: -0.8,
        maxAngle: 0.8,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
      {
        id: 'l9p1-m4',
        label: 'Mirror 4 (Upper East)',
        x: 1420,
        y: 260,
        pedestalBaseY: 332,
        radius: 46,
        angle: 3.62, // aligns at +179.7° (+3.1356 rad)
        minAngle: 2.4,
        maxAngle: 3.9,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
      {
        id: 'l9p1-m5',
        label: 'Mirror 5 (East Floor)',
        x: 1760,
        y: 428,
        pedestalBaseY: 496,
        radius: 46,
        angle: 0.24, // aligns at -9.2° (-0.1607 rad)
        minAngle: -0.8,
        maxAngle: 0.6,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l9p1-col',
        x: 1960,
        y: 230,
        radius: 44,
        kind: 'collector',
        label: 'Master Collector',
        stageLabel: '5-BOUNCE',
        required: true,
        charge: 0,
        chargeTime: 1.8,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l9p1-gate',
      },
    ];

    const conduits = [
      { id: 'l9p1-cond-1', triggerId: 'l9p1-col', points: [{ x: 1960, y: 278 }, { x: 1960, y: 460 }, { x: 2000, y: 460 }, { x: 2000, y: 420 }, { x: 2180, y: 420 }] },
    ];

    const shards = [
      { id: 'l9p1-s1', x: 400, y: 358, bob: 0.0 },
      { id: 'l9p1-s2', x: 618, y: 368, bob: 0.6 },
      { id: 'l9p1-s3', x: 760, y: 190, bob: 1.2 },
      { id: 'l9p1-s4', x: 1090, y: 358, bob: 1.8 },
      { id: 'l9p1-s5', x: 1278, y: 368, bob: 2.4 },
      { id: 'l9p1-s6', x: 1420, y: 190, bob: 3.0 },
      { id: 'l9p1-s7', x: 1760, y: 358, bob: 3.6 },
      { id: 'l9p1-s8', x: 2096, y: 412, bob: 4.2, isRelic: true },
    ];

    const pots = [
      { id: 'l9p1-p1', x: 146, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l9p1-p2', x: 930, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l9p1-p3', x: 2140, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l9p1-cp-1', x: 112, y: 500, lit: true, glow: 1 },
      { id: 'l9p1-cp-2', x: 1000, y: 500, lit: false, glow: 0 },
      { id: 'l9p1-cp-3', x: 1890, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l9p1-tablet-1',
        x: 244,
        y: 500,
        tag: 'Master Trial · IX-1',
        title: 'Five-Mirror Zig-Zag',
        body: 'Route sunlight through all five mirrors in a W-shaped zig-zag: M1 (+23°) up to M2 (+181°), down to M3 (0°), up to M4 (+180°), down to M5 (-9°), and into the Master Collector!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l9p1-tablet-2',
        x: 1170,
        y: 500,
        tag: 'Precision Tip',
        title: 'Elevated Downward Mirrors',
        body: 'Mirrors 2 and 4 hang on upper balconies and reflect beams downward (~180°). Align each mirror in sequence so you can follow the live beam!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l9p1-g-m1', x: 400, y: 326, kind: 'mirror', label: 'AIM UP → M2', keys: ['E', 'A/D'] },
      { id: 'l9p1-g-m2', x: 760, y: 158, kind: 'mirror', label: 'AIM DOWN ↘ M3', keys: ['E', 'A/D'] },
      { id: 'l9p1-g-m3', x: 1090, y: 326, kind: 'mirror', label: 'AIM UP ↗ M4', keys: ['E', 'A/D'] },
      { id: 'l9p1-g-m4', x: 1420, y: 158, kind: 'mirror', label: 'AIM DOWN ↘ M5', keys: ['E', 'A/D'] },
      { id: 'l9p1-g-m5', x: 1760, y: 326, kind: 'mirror', label: 'IGNITE COL ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 300, width: 136, skew: 36, alpha: 0.11, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'mosaic-panel', x: 540, y: 204, w: 132, h: 96 },
      { kind: 'banner', x: 927, y: 260, len: 124, color: '#a86ee8' },
      { kind: 'banner', x: 1587, y: 260, len: 124, color: '#f5c44e' },
      { kind: 'kiln-gate', x: 2180, y: 460 },
      { kind: 'amphora-cluster', x: 2096, y: 460 },
      { kind: 'amphora-cluster', x: 2266, y: 460 },
    ];

    const pillars = [210, 520, 990, 1200, 1650, 1980, 2300];

    return {
      levelIndex: 9,
      phaseIndex: 1,
      sunTheme: 'afternoon',
      sunWindows: [
        { x: 300, y: 124, rx: 32, ry: 22 },
      ],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 9 · Phase 1',
      subtitle: 'Master Mirror Alignment',
      worldWidth: 2360,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 2120, y: 300, w: 128, h: 162 },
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
