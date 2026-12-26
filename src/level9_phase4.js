(function () {
  window.CH = window.CH || {};

  // Level 9 – Master of Sun and Polarity (Expert)
  // Phase 4 – The Thermal Maze
  //
  // Navigate a large thermal maze (3200px) with pulsing floor vents, permanent
  // cracks, unstable platforms, safe stone/glazed alcoves, and 3 polarity bridges:
  //   1. West Maze (500y -> 332y loft): Time tc-1, climb u1 -> loft-1 for Blue (-),
  //      lock into Socket 1 (528, 456) to bridge Chasm 1 (580..860).
  //   2. Central Thermal Gallery (500y -> 420y -> 292y): Navigate pulsing vents tc-2
  //      and tc-3, cross u2 & u3 -> loft-2 for Red (+), lock into Socket 2 (1388, 376)
  //      to bridge Upper Chasm 2 (1440..1720).
  //   3. East Maze & Exit (420y -> 500y -> 332y): Cross safe stone islands & u4/u5
  //      above active thermal floor to retrieve Blue (-) from loft-3, lock into
  //      Socket 3 (2248, 456) to bridge Chasm 3 (2300..2600) and unseal the Maze Gate!
  window.CH.createLevel9Phase4 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l9p4-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // West Maze Wing (x: 36..580, y=500)
      { id: 'l9p4-west', x: 36, y: 500, w: 544, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l9p4-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l9p4-u1', x: 256, y: 416, w: 96, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.3, respawnTime: 2.3 },
      { id: 'l9p4-loft-1', x: 372, y: 344, w: 146, h: 22, type: 'glazed', surface: 'stone', oneWay: true },
      { id: 'l9p4-maze-baffle-1', x: 340, y: 120, w: 46, h: 160, type: 'wall', surface: 'stone' },

      // Chasm 1 (x: 580..860)
      { id: 'l9p4-pit-1', x: 580, y: 636, w: 280, h: 224, type: 'stone', surface: 'stone' },

      // Central Thermal Gallery (Lower x: 860..1240 @ y=500, Upper x: 1240..1440 @ y=420)
      { id: 'l9p4-mid-low', x: 860, y: 500, w: 380, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l9p4-mid-step', x: 1170, y: 456, w: 70, h: 44, type: 'masonry', surface: 'stone' },
      { id: 'l9p4-mid-hi', x: 1240, y: 420, w: 200, h: 440, type: 'stone', surface: 'stone' },
      { id: 'l9p4-u2', x: 960, y: 420, w: 92, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.25, respawnTime: 2.2 },
      { id: 'l9p4-safe-1', x: 1076, y: 356, w: 104, h: 22, type: 'glazed', surface: 'stone', oneWay: true },
      { id: 'l9p4-u3', x: 1200, y: 300, w: 92, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.25, respawnTime: 2.2 },
      { id: 'l9p4-loft-2', x: 1312, y: 268, w: 120, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Upper Chasm 2 (x: 1440..1720)
      { id: 'l9p4-pit-2', x: 1440, y: 636, w: 280, h: 224, type: 'stone', surface: 'stone' },

      // East Maze Wing (Upper x: 1720..1860 @ y=420, Lower x: 1860..2300 @ y=500)
      { id: 'l9p4-east-hi', x: 1720, y: 420, w: 140, h: 440, type: 'stone', surface: 'stone' },
      { id: 'l9p4-east-low', x: 1860, y: 500, w: 440, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l9p4-u4', x: 1896, y: 416, w: 92, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.25, respawnTime: 2.2 },
      { id: 'l9p4-safe-2', x: 2010, y: 360, w: 96, h: 22, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l9p4-u5', x: 2124, y: 318, w: 92, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.25, respawnTime: 2.2 },
      { id: 'l9p4-loft-3', x: 2230, y: 284, w: 124, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 3 (x: 2300..2600)
      { id: 'l9p4-pit-3', x: 2300, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Exit Sanctuary (x: 2600..3120, y=500)
      { id: 'l9p4-exit', x: 2600, y: 500, w: 520, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l9p4-gate-dais', x: 2740, y: 460, w: 380, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l9p4-gate-lintel', x: 2770, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l9p4-wall-right', x: 3080, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l9p4-gate',
        x: 2777,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllSockets: ['l9p4-sock-1', 'l9p4-sock-2', 'l9p4-sock-3'],
      },
    ];

    const thermalCracks = [
      { id: 'l9p4-tc-1', x: 184, y: 500, w: 112, h: 16, state: 'cool', cyclePeriod: 4.8, activeDuration: 1.9, warningDuration: 1.0, phaseOffset: 0.2 },
      { id: 'l9p4-tc-ch1', x: 586, y: 636, w: 268, h: 16, state: 'active' },
      { id: 'l9p4-tc-2', x: 930, y: 500, w: 96, h: 16, state: 'cool', cyclePeriod: 4.6, activeDuration: 1.8, warningDuration: 0.9, phaseOffset: 0.9 },
      { id: 'l9p4-tc-3', x: 1060, y: 500, w: 92, h: 16, state: 'cool', cyclePeriod: 4.6, activeDuration: 1.8, warningDuration: 0.9, phaseOffset: 2.3 },
      { id: 'l9p4-tc-ch2', x: 1446, y: 636, w: 268, h: 16, state: 'active' },
      { id: 'l9p4-tc-4', x: 1920, y: 500, w: 110, h: 16, state: 'active' },
      { id: 'l9p4-tc-5', x: 2070, y: 500, w: 110, h: 16, state: 'cool', cyclePeriod: 4.4, activeDuration: 1.8, warningDuration: 0.9, phaseOffset: 0.5 },
      { id: 'l9p4-tc-ch3', x: 2306, y: 636, w: 288, h: 16, state: 'active' },
    ];

    const polarityBlocks = [
      // Bridge 1: Blue (-) on loft-1 + Red (+) anchor
      { id: 'l9p4-b-1', polarity: 'neg', x: 422, y: 300, w: 44, h: 44, homeX: 422, homeY: 300, minX: 340, maxX: 564, fixed: false },
      { id: 'l9p4-b-1-anchor', polarity: 'pos', x: 866, y: 456, w: 44, h: 44, homeX: 866, homeY: 456, minX: 866, maxX: 866, fixed: true },

      // Bridge 2: Red (+) on loft-2 + Blue (-) anchor
      { id: 'l9p4-b-2', polarity: 'pos', x: 1348, y: 224, w: 44, h: 44, homeX: 1348, homeY: 224, minX: 1250, maxX: 1424, fixed: false },
      { id: 'l9p4-b-2-anchor', polarity: 'neg', x: 1726, y: 376, w: 44, h: 44, homeX: 1726, homeY: 376, minX: 1726, maxX: 1726, fixed: true },

      // Bridge 3: Blue (-) on loft-3 + Red (+) anchor
      { id: 'l9p4-b-3', polarity: 'neg', x: 2266, y: 240, w: 44, h: 44, homeX: 2266, homeY: 240, minX: 2180, maxX: 2284, fixed: false },
      { id: 'l9p4-b-3-anchor', polarity: 'pos', x: 2606, y: 456, w: 44, h: 44, homeX: 2606, homeY: 456, minX: 2606, maxX: 2606, fixed: true },
    ];

    const bridgeSockets = [
      { id: 'l9p4-sock-1', x: 528, y: 456, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l9p4-b-1-anchor', bridgeId: 'l9p4-br-1', lockedBlockId: null, repelActive: false },
      { id: 'l9p4-sock-2', x: 1388, y: 376, w: 44, h: 44, expectedPolarity: 'pos', anchorId: 'l9p4-b-2-anchor', bridgeId: 'l9p4-br-2', lockedBlockId: null, repelActive: false },
      { id: 'l9p4-sock-3', x: 2248, y: 456, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l9p4-b-3-anchor', bridgeId: 'l9p4-br-3', lockedBlockId: null, repelActive: false },
    ];

    const polarityBridges = [
      { id: 'l9p4-br-1', x: 580, y: 500, w: 280, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
      { id: 'l9p4-br-2', x: 1440, y: 420, w: 280, h: 20, fromPolarity: 'pos', toPolarity: 'neg', active: false, progress: 0 },
      { id: 'l9p4-br-3', x: 2300, y: 500, w: 300, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
    ];

    const shards = [
      { id: 'l9p4-s1', x: 304, y: 366, bob: 0.0 },
      { id: 'l9p4-s2', x: 445, y: 266, bob: 0.6 },
      { id: 'l9p4-s3', x: 720, y: 454, bob: 1.2 },
      { id: 'l9p4-s4', x: 1128, y: 306, bob: 1.8 },
      { id: 'l9p4-s5', x: 1246, y: 250, bob: 2.4 },
      { id: 'l9p4-s6', x: 1580, y: 374, bob: 3.0 },
      { id: 'l9p4-s7', x: 1942, y: 366, bob: 3.6 },
      { id: 'l9p4-s8', x: 2058, y: 310, bob: 4.2 },
      { id: 'l9p4-s9', x: 2450, y: 454, bob: 4.8 },
      { id: 'l9p4-s10', x: 2860, y: 412, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l9p4-p1', x: 146, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l9p4-p2', x: 912, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l9p4-p3', x: 1804, y: 420, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 420 },
      { id: 'l9p4-p4', x: 2904, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l9p4-cp-1', x: 112, y: 500, lit: true, glow: 1 },
      { id: 'l9p4-cp-2', x: 904, y: 500, lit: false, glow: 0 },
      { id: 'l9p4-cp-3', x: 1790, y: 420, lit: false, glow: 0 },
      { id: 'l9p4-cp-4', x: 2680, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l9p4-tablet-1',
        x: 340,
        y: 500,
        tag: 'Maze Log · IX-4',
        title: 'Safe Routes & Unstable Lofts',
        body: 'The Thermal Maze pairs pulsing floor vents with high unstable routes. Use safe stone alcoves to recover your footing and bring down each polarity block!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l9p4-tablet-2',
        x: 1894,
        y: 500,
        tag: 'East Thermal Pit',
        title: 'Upper Clay Stepping Stones',
        body: 'Active lava cracks cover the lower floor ahead! Hop across the unstable clay slabs (u4 -> safe-2 -> u5) to reach Blue (-) and bridge Chasm 3!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l9p4-g-s1', x: 550, y: 394, kind: 'bridge', label: 'BRIDGE 1 (- / +)', keys: ['E'] },
      { id: 'l9p4-g-s2', x: 1410, y: 314, kind: 'bridge', label: 'BRIDGE 2 (+ / -)', keys: ['E'] },
      { id: 'l9p4-g-s3', x: 2270, y: 394, kind: 'bridge', label: 'BRIDGE 3 (- / +)', keys: ['E'] },
    ];

    const sunbeams = [
      { x: 720, width: 140, skew: 30, alpha: 0.08, warm: true },
      { x: 1580, width: 140, skew: 30, alpha: 0.08, warm: true },
      { x: 2450, width: 140, skew: 30, alpha: 0.08, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'banner', x: 720, y: 124, len: 158, color: '#ff5c39' },
      { kind: 'banner', x: 1580, y: 124, len: 158, color: '#f08a42' },
      { kind: 'banner', x: 2450, y: 124, len: 164, color: '#ff5c39' },
      { kind: 'kiln-gate', x: 2940, y: 460 },
      { kind: 'amphora-cluster', x: 2860, y: 460 },
      { kind: 'amphora-cluster', x: 3026, y: 460 },
    ];

    const pillars = [310, 960, 1340, 1980, 2660, 3060];

    return {
      levelIndex: 9,
      phaseIndex: 4,
      sunTheme: 'evening',
      sunWindows: [
        { x: 720, y: 124, rx: 32, ry: 22 },
        { x: 1580, y: 124, rx: 32, ry: 22 },
        { x: 2450, y: 124, rx: 32, ry: 22 },
      ],
      hudSealMode: 'bridges',
      wideMirrorLook: false,
      name: 'Level 9 · Phase 4',
      subtitle: 'The Thermal Maze',
      worldWidth: 3120,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 2880, y: 300, w: 128, h: 162 },
      killY: 820,
      platforms,
      doors,
      thermalCracks,
      polarityBlocks,
      bridgeSockets,
      polarityBridges,
      mirrors: [],
      receptors: [],
      conduits: [],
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
