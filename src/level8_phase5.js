(function () {
  window.CH = window.CH || {};

  // Level 8 – The Cracked Kiln Network (Very Hard)
  // Phase 5 – The Combined Collector Puzzle
  //
  // Two separate systems (System A and System B) must be restored together
  // by managing thermal obstacles, polarity bridges, mirrors, and collectors:
  //   - SYSTEM A (West): Time pulsing vent l8p5-tc-1, cross unstable slab u1
  //     to retrieve Blue (-), lock into Socket 1 (488, 456) to bridge Chasm 1
  //     (540..840), then align Mirror 1 (960, 428 -> +20.4°) to ignite Collector A
  //     (1240, 260), unsealing Interior Gate l8p5-gate-mid (1347, 288).
  //   - SYSTEM B (East): Retrieve Red (+) from unstable shelf u2 above thermal
  //     crack l8p5-tc-2, lock into Socket 2 (1848, 456) to bridge Chasm 2
  //     (1900..2200), then align Mirror 2 (+35.9°) under Obstacle B -> Mirror 3
  //     (-18.0°) to ignite Collector B (2880, 240) and unseal the Exit Gate!
  window.CH.createLevel8Phase5 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l8p5-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // System A West Pier (x: 36..540, y=500)
      { id: 'l8p5-a-west', x: 36, y: 500, w: 504, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l8p5-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l8p5-u1', x: 256, y: 428, w: 98, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.3, respawnTime: 2.4 },
      { id: 'l8p5-a-shelf', x: 374, y: 396, w: 120, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // Chasm 1 (x: 540..840)
      { id: 'l8p5-pit-1', x: 540, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // System A East + System B West Pier (x: 840..1900, y=500)
      { id: 'l8p5-mid-pier', x: 840, y: 500, w: 1060, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l8p5-m1-dais', x: 896, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },

      // Interior Gate Lintel between System A and System B (x: 1340..1396)
      { id: 'l8p5-mid-lintel', x: 1340, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },

      // System B elevated shelf above thermal crack l8p5-tc-2
      { id: 'l8p5-u2', x: 1476, y: 428, w: 100, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.3, respawnTime: 2.4 },
      { id: 'l8p5-b-shelf', x: 1604, y: 384, w: 146, h: 24, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 2 (x: 1900..2200)
      { id: 'l8p5-pit-2', x: 1900, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // System B East Mirror Hall (x: 2200..3320, y=500)
      { id: 'l8p5-b-east', x: 2200, y: 500, w: 1120, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l8p5-m2-dais', x: 2216, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l8p5-obs-b', x: 2420, y: 80, w: 54, h: 290, type: 'obstacle', surface: 'stone' },
      { id: 'l8p5-m3-dais', x: 2556, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },

      // Ceremonial East Exit Dais & Sealed Combined Gate Lintel
      { id: 'l8p5-gate-dais', x: 2940, y: 460, w: 380, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l8p5-gate-lintel', x: 2970, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l8p5-wall-right', x: 3280, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l8p5-gate-mid',
        x: 1347,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l8p5-col-a'],
        requiresAllSockets: ['l8p5-sock-1'],
      },
      {
        id: 'l8p5-gate-exit',
        x: 2977,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l8p5-col-a', 'l8p5-col-b'],
        requiresAllSockets: ['l8p5-sock-1', 'l8p5-sock-2'],
      },
    ];

    const thermalCracks = [
      { id: 'l8p5-tc-1', x: 180, y: 500, w: 92, h: 16, state: 'cool', cyclePeriod: 5.0, activeDuration: 2.0, warningDuration: 1.0, phaseOffset: 0.3 },
      { id: 'l8p5-tc-chasm1', x: 546, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l8p5-tc-2', x: 1520, y: 500, w: 130, h: 16, state: 'active' },
      { id: 'l8p5-tc-chasm2', x: 1906, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l8p5-tc-3', x: 2400, y: 500, w: 96, h: 16, state: 'active' },
    ];

    const polarityBlocks = [
      // System A: Blue (-) on West shelf + Red (+) anchor across Chasm 1
      { id: 'l8p5-b-a-blue', polarity: 'neg', x: 412, y: 352, w: 44, h: 44, homeX: 412, homeY: 352, minX: 300, maxX: 524, fixed: false },
      { id: 'l8p5-b-a-anchor', polarity: 'pos', x: 846, y: 456, w: 44, h: 44, homeX: 846, homeY: 456, minX: 846, maxX: 846, fixed: true },

      // System B: Red (+) on East shelf + Blue (-) decoy + Blue (-) anchor across Chasm 2
      { id: 'l8p5-b-b-red', polarity: 'pos', x: 1656, y: 340, w: 44, h: 44, homeX: 1656, homeY: 340, minX: 1600, maxX: 1884, fixed: false },
      { id: 'l8p5-b-b-decoy', polarity: 'neg', x: 1710, y: 456, w: 44, h: 44, homeX: 1710, homeY: 456, minX: 1680, maxX: 1884, fixed: false },
      { id: 'l8p5-b-b-anchor', polarity: 'neg', x: 2206, y: 456, w: 44, h: 44, homeX: 2206, homeY: 456, minX: 2206, maxX: 2206, fixed: true },
    ];

    const bridgeSockets = [
      { id: 'l8p5-sock-1', x: 488, y: 456, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l8p5-b-a-anchor', bridgeId: 'l8p5-br-1', lockedBlockId: null, repelActive: false },
      { id: 'l8p5-sock-2', x: 1848, y: 456, w: 44, h: 44, expectedPolarity: 'pos', anchorId: 'l8p5-b-b-anchor', bridgeId: 'l8p5-br-2', lockedBlockId: null, repelActive: false },
    ];

    const polarityBridges = [
      { id: 'l8p5-br-1', x: 540, y: 500, w: 300, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
      { id: 'l8p5-br-2', x: 1900, y: 500, w: 300, h: 20, fromPolarity: 'pos', toPolarity: 'neg', active: false, progress: 0 },
    ];

    const mirrors = [
      {
        id: 'l8p5-m1',
        label: 'System A Mirror 1',
        x: 960,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: -0.06, // aligns at ~+20.4°
        minAngle: -0.5,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 860,
        sourceY: 124,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l8p5-m2',
        label: 'System B Mirror 2',
        x: 2280,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: 0.14, // aligns at ~+35.9°
        minAngle: -0.4,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 2180,
        sourceY: 124,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l8p5-m3',
        label: 'System B Mirror 3',
        x: 2620,
        y: 428,
        pedestalBaseY: 496,
        radius: 46,
        angle: 0.22, // aligns at ~-18.0°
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
        id: 'l8p5-col-a',
        x: 1240,
        y: 260,
        radius: 44,
        kind: 'collector',
        label: 'System A Collector',
        stageLabel: 'SYS A',
        required: true,
        charge: 0,
        chargeTime: 1.8,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l8p5-gate-mid',
      },
      {
        id: 'l8p5-col-b',
        x: 2880,
        y: 240,
        radius: 44,
        kind: 'collector',
        label: 'System B Collector',
        stageLabel: 'SYS B',
        required: true,
        charge: 0,
        chargeTime: 1.8,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l8p5-gate-exit',
      },
    ];

    const conduits = [
      { id: 'l8p5-cond-a', triggerId: 'l8p5-col-a', points: [{ x: 1240, y: 212 }, { x: 1240, y: 128 }, { x: 3140, y: 128 }, { x: 3140, y: 260 }] },
      { id: 'l8p5-cond-b', triggerId: 'l8p5-col-b', points: [{ x: 2880, y: 288 }, { x: 2880, y: 460 }, { x: 2940, y: 460 }, { x: 2940, y: 420 }, { x: 3140, y: 420 }] },
    ];

    const shards = [
      { id: 'l8p5-s1', x: 305, y: 378, bob: 0.0 },
      { id: 'l8p5-s2', x: 690, y: 454, bob: 0.6 },
      { id: 'l8p5-s3', x: 960, y: 358, bob: 1.2 },
      { id: 'l8p5-s4', x: 1240, y: 454, bob: 1.8 },
      { id: 'l8p5-s5', x: 1526, y: 378, bob: 2.4 },
      { id: 'l8p5-s6', x: 1676, y: 312, bob: 3.0 },
      { id: 'l8p5-s7', x: 2050, y: 454, bob: 3.6 },
      { id: 'l8p5-s8', x: 2280, y: 358, bob: 4.2 },
      { id: 'l8p5-s9', x: 2620, y: 358, bob: 4.8 },
      { id: 'l8p5-s10', x: 3036, y: 412, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l8p5-p1', x: 146, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l8p5-p2', x: 1430, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l8p5-p3', x: 3082, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l8p5-cp-1', x: 112, y: 500, lit: true, glow: 1 },
      { id: 'l8p5-cp-2', x: 1416, y: 500, lit: false, glow: 0 },
      { id: 'l8p5-cp-3', x: 2880, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l8p5-tablet-1',
        x: 334,
        y: 500,
        tag: 'Network Log · VIII-5',
        title: 'System A & System B',
        body: 'Restore System A first: bridge Chasm 1 with the Blue (-) block and ignite Collector A (+20.4°) to unseal the interior gate into System B!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l8p5-tablet-2',
        x: 1766,
        y: 500,
        tag: 'System B Relay',
        title: 'Bridge & Two-Mirror Relay',
        body: 'Bridge Chasm 2 with the Red (+) block from the shelf, then aim Mirror 2 (+36°) beneath the stone monolith to Mirror 3 (-18°) to ignite Collector B!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l8p5-g-s1', x: 510, y: 394, kind: 'bridge', label: 'SYS A BRIDGE (- / +)', keys: ['E'] },
      { id: 'l8p5-g-m1', x: 960, y: 326, kind: 'mirror', label: 'IGNITE SYS A →', keys: ['E', 'A/D'] },
      { id: 'l8p5-g-s2', x: 1870, y: 394, kind: 'bridge', label: 'SYS B BRIDGE (+ / -)', keys: ['E'] },
      { id: 'l8p5-g-m2', x: 2280, y: 326, kind: 'mirror', label: 'UNDER STONE →', keys: ['E', 'A/D'] },
      { id: 'l8p5-g-m3', x: 2620, y: 326, kind: 'mirror', label: 'IGNITE SYS B ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 860, width: 136, skew: 36, alpha: 0.1, warm: true },
      { x: 2180, width: 136, skew: 36, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'banner', x: 700, y: 124, len: 158, color: '#52a6f5' },
      { kind: 'mosaic-panel', x: 1080, y: 214, w: 142, h: 104 },
      { kind: 'banner', x: 2040, y: 124, len: 164, color: '#e89b42' },
      { kind: 'kiln-gate', x: 3140, y: 460 },
      { kind: 'amphora-cluster', x: 3036, y: 460 },
      { kind: 'amphora-cluster', x: 3230, y: 460 },
    ];

    const pillars = [310, 1100, 1640, 2740, 2940, 3260];

    return {
      levelIndex: 8,
      phaseIndex: 5,
      sunTheme: 'evening',
      sunWindows: [
        { x: 860, y: 124, rx: 32, ry: 22 },
        { x: 2180, y: 124, rx: 32, ry: 22 },
      ],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 8 · Phase 5',
      subtitle: 'The Combined Collector Puzzle',
      worldWidth: 3320,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 3080, y: 300, w: 128, h: 162 },
      killY: 820,
      platforms,
      doors,
      thermalCracks,
      polarityBlocks,
      bridgeSockets,
      polarityBridges,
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
