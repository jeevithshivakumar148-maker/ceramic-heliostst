(function () {
  window.CH = window.CH || {};

  // Level 8 – The Cracked Kiln Network (Very Hard)
  // Phase 2 – The Broken Bridge Network
  //
  // Five separated basalt piers span four 300px molten thermal trenches.
  // Each pier holds both a matching polarity block and a decoy block:
  //   - Bridge 1 (440..740): Blue (-) -> Fixed Red (+) anchor
  //   - Bridge 2 (1180..1480): Red (+) -> Fixed Blue (-) anchor
  //   - Bridge 3 (1920..2220): Blue (-) -> Fixed Red (+) anchor
  //   - Bridge 4 (2660..2960): Red (+) -> Fixed Blue (-) anchor
  //
  // Locking all four opposite-polarity connections restores the Broken Bridge
  // Network and unseals the Sanctuary Gate (3067, 288)!
  window.CH.createLevel8Phase2 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l8p2-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Pier 1 (x: 36..440)
      { id: 'l8p2-pier-1', x: 36, y: 500, w: 404, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l8p2-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Trench 1 (x: 440..740)
      { id: 'l8p2-pit-1', x: 440, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Pier 2 (x: 740..1180)
      { id: 'l8p2-pier-2', x: 740, y: 500, w: 440, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l8p2-p2-shelf', x: 880, y: 432, w: 150, h: 68, type: 'glazed', surface: 'stone' },

      // Trench 2 (x: 1180..1480)
      { id: 'l8p2-pit-2', x: 1180, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Pier 3 (x: 1480..1920)
      { id: 'l8p2-pier-3', x: 1480, y: 500, w: 440, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l8p2-p3-shelf', x: 1620, y: 428, w: 150, h: 72, type: 'glazed', surface: 'stone' },

      // Trench 3 (x: 1920..2220)
      { id: 'l8p2-pit-3', x: 1920, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Pier 4 (x: 2220..2660)
      { id: 'l8p2-pier-4', x: 2220, y: 500, w: 440, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l8p2-p4-unstable', x: 2350, y: 428, w: 108, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.35, respawnTime: 2.4 },
      { id: 'l8p2-p4-rack', x: 2478, y: 396, w: 132, h: 20, type: 'masonry', surface: 'stone', oneWay: true },

      // Trench 4 (x: 2660..2960)
      { id: 'l8p2-pit-4', x: 2660, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Pier 5 (East Exit Sanctuary, x: 2960..3380)
      { id: 'l8p2-pier-5', x: 2960, y: 500, w: 420, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l8p2-gate-dais', x: 3030, y: 460, w: 350, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l8p2-gate-lintel', x: 3060, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l8p2-wall-right', x: 3340, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l8p2-network-door',
        x: 3067,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllSockets: ['l8p2-sock-1', 'l8p2-sock-2', 'l8p2-sock-3', 'l8p2-sock-4'],
      },
    ];

    const thermalCracks = [
      { id: 'l8p2-tc-1', x: 446, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l8p2-tc-2', x: 1186, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l8p2-tc-3', x: 1926, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l8p2-tc-4', x: 2666, y: 636, w: 288, h: 16, state: 'active' },
    ];

    const polarityBlocks = [
      // Pier 1: Red (+) decoy + Blue (-) target
      { id: 'l8p2-b-p1-decoy', polarity: 'pos', x: 150, y: 456, w: 44, h: 44, homeX: 150, homeY: 456, minX: 136, maxX: 424, fixed: false },
      { id: 'l8p2-b-p1-blue', polarity: 'neg', x: 244, y: 456, w: 44, h: 44, homeX: 244, homeY: 456, minX: 136, maxX: 424, fixed: false },

      // Pier 2: Fixed Red (+) anchor + Red (+) target on shelf + Blue (-) decoy
      { id: 'l8p2-b-p2-anchor', polarity: 'pos', x: 746, y: 456, w: 44, h: 44, homeX: 746, homeY: 456, minX: 746, maxX: 746, fixed: true },
      { id: 'l8p2-b-p2-red', polarity: 'pos', x: 932, y: 388, w: 44, h: 44, homeX: 932, homeY: 388, minX: 800, maxX: 1164, fixed: false },
      { id: 'l8p2-b-p2-decoy', polarity: 'neg', x: 1054, y: 456, w: 44, h: 44, homeX: 1054, homeY: 456, minX: 800, maxX: 1164, fixed: false },

      // Pier 3: Fixed Blue (-) anchor + Blue (-) target on shelf + Red (+) decoy
      { id: 'l8p2-b-p3-anchor', polarity: 'neg', x: 1486, y: 456, w: 44, h: 44, homeX: 1486, homeY: 456, minX: 1486, maxX: 1486, fixed: true },
      { id: 'l8p2-b-p3-blue', polarity: 'neg', x: 1672, y: 384, w: 44, h: 44, homeX: 1672, homeY: 384, minX: 1540, maxX: 1904, fixed: false },
      { id: 'l8p2-b-p3-decoy', polarity: 'pos', x: 1794, y: 456, w: 44, h: 44, homeX: 1794, homeY: 456, minX: 1540, maxX: 1904, fixed: false },

      // Pier 4: Fixed Red (+) anchor + Blue (-) decoy + Red (+) target on high rack
      { id: 'l8p2-b-p4-anchor', polarity: 'pos', x: 2226, y: 456, w: 44, h: 44, homeX: 2226, homeY: 456, minX: 2226, maxX: 2226, fixed: true },
      { id: 'l8p2-b-p4-decoy', polarity: 'neg', x: 2300, y: 456, w: 44, h: 44, homeX: 2300, homeY: 456, minX: 2278, maxX: 2644, fixed: false },
      { id: 'l8p2-b-p4-red', polarity: 'pos', x: 2522, y: 352, w: 44, h: 44, homeX: 2522, homeY: 352, minX: 2278, maxX: 2644, fixed: false },

      // Pier 5: Fixed Blue (-) anchor
      { id: 'l8p2-b-p5-anchor', polarity: 'neg', x: 2966, y: 456, w: 44, h: 44, homeX: 2966, homeY: 456, minX: 2966, maxX: 2966, fixed: true },
    ];

    const bridgeSockets = [
      { id: 'l8p2-sock-1', x: 388, y: 456, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l8p2-b-p2-anchor', bridgeId: 'l8p2-br-1', lockedBlockId: null, repelActive: false },
      { id: 'l8p2-sock-2', x: 1128, y: 456, w: 44, h: 44, expectedPolarity: 'pos', anchorId: 'l8p2-b-p3-anchor', bridgeId: 'l8p2-br-2', lockedBlockId: null, repelActive: false },
      { id: 'l8p2-sock-3', x: 1868, y: 456, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l8p2-b-p4-anchor', bridgeId: 'l8p2-br-3', lockedBlockId: null, repelActive: false },
      { id: 'l8p2-sock-4', x: 2608, y: 456, w: 44, h: 44, expectedPolarity: 'pos', anchorId: 'l8p2-b-p5-anchor', bridgeId: 'l8p2-br-4', lockedBlockId: null, repelActive: false },
    ];

    const polarityBridges = [
      { id: 'l8p2-br-1', x: 440, y: 500, w: 300, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
      { id: 'l8p2-br-2', x: 1180, y: 500, w: 300, h: 20, fromPolarity: 'pos', toPolarity: 'neg', active: false, progress: 0 },
      { id: 'l8p2-br-3', x: 1920, y: 500, w: 300, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
      { id: 'l8p2-br-4', x: 2660, y: 500, w: 300, h: 20, fromPolarity: 'pos', toPolarity: 'neg', active: false, progress: 0 },
    ];

    const conduits = [
      { id: 'l8p2-cond-1', triggerId: 'l8p2-sock-1', points: [{ x: 768, y: 456 }, { x: 768, y: 150 }, { x: 3220, y: 150 }, { x: 3220, y: 260 }] },
      { id: 'l8p2-cond-2', triggerId: 'l8p2-sock-2', points: [{ x: 1508, y: 456 }, { x: 1508, y: 180 }, { x: 3220, y: 180 }, { x: 3220, y: 260 }] },
      { id: 'l8p2-cond-3', triggerId: 'l8p2-sock-3', points: [{ x: 2248, y: 456 }, { x: 2248, y: 210 }, { x: 3220, y: 210 }, { x: 3220, y: 260 }] },
      { id: 'l8p2-cond-4', triggerId: 'l8p2-sock-4', points: [{ x: 2988, y: 456 }, { x: 2988, y: 420 }, { x: 3220, y: 420 }] },
    ];

    const shards = [
      { id: 'l8p2-s1', x: 320, y: 454, bob: 0.0 },
      { id: 'l8p2-s2', x: 590, y: 454, bob: 0.6 },
      { id: 'l8p2-s3', x: 954, y: 336, bob: 1.2 },
      { id: 'l8p2-s4', x: 1330, y: 454, bob: 1.8 },
      { id: 'l8p2-s5', x: 1694, y: 332, bob: 2.4 },
      { id: 'l8p2-s6', x: 2070, y: 454, bob: 3.0 },
      { id: 'l8p2-s7', x: 2404, y: 378, bob: 3.6 },
      { id: 'l8p2-s8', x: 2544, y: 300, bob: 4.2 },
      { id: 'l8p2-s9', x: 2810, y: 454, bob: 4.8 },
      { id: 'l8p2-s10', x: 3126, y: 412, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l8p2-p1', x: 332, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l8p2-p2', x: 1600, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l8p2-p3', x: 3172, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l8p2-cp-1', x: 108, y: 500, lit: true, glow: 1 },
      { id: 'l8p2-cp-2', x: 820, y: 500, lit: false, glow: 0 },
      { id: 'l8p2-cp-3', x: 1560, y: 500, lit: false, glow: 0 },
      { id: 'l8p2-cp-4', x: 2292, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l8p2-tablet-1',
        x: 310,
        y: 500,
        tag: 'Network Log · VIII-2',
        title: 'Four-Span Bridge Network',
        body: 'Four molten chasms divide these five piers. Every pier has a decoy block — check the fixed anchor across each trench and lock its opposite polarity into the socket!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l8p2-tablet-2',
        x: 2390,
        y: 500,
        tag: 'Final Span',
        title: 'Unstable Climb',
        body: 'Use the unstable clay slab to reach the high masonry rack, then bring the Red (+) block down to Socket 4 to complete the network!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l8p2-g-1', x: 410, y: 394, kind: 'bridge', label: 'SPAN 1 (- / +)', keys: ['E'] },
      { id: 'l8p2-g-2', x: 1150, y: 394, kind: 'bridge', label: 'SPAN 2 (+ / -)', keys: ['E'] },
      { id: 'l8p2-g-3', x: 1890, y: 394, kind: 'bridge', label: 'SPAN 3 (- / +)', keys: ['E'] },
      { id: 'l8p2-g-4', x: 2630, y: 394, kind: 'bridge', label: 'SPAN 4 (+ / -)', keys: ['E'] },
    ];

    const sunbeams = [
      { x: 590, width: 150, skew: 24, alpha: 0.08, warm: true },
      { x: 1330, width: 150, skew: -20, alpha: 0.08, warm: true },
      { x: 2070, width: 150, skew: 20, alpha: 0.08, warm: true },
      { x: 2810, width: 150, skew: -24, alpha: 0.08, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'banner', x: 380, y: 124, len: 158, color: '#52a6f5' },
      { kind: 'mosaic-panel', x: 1620, y: 224, w: 142, h: 104 },
      { kind: 'banner', x: 2460, y: 124, len: 164, color: '#ff5c39' },
      { kind: 'kiln-gate', x: 3220, y: 460 },
      { kind: 'amphora-cluster', x: 3116, y: 460 },
      { kind: 'amphora-cluster', x: 3310, y: 460 },
    ];

    const pillars = [290, 960, 1700, 2440, 3030, 3320];

    return {
      levelIndex: 8,
      phaseIndex: 2,
      sunTheme: 'evening',
      hudSealMode: 'sockets',
      name: 'Level 8 · Phase 2',
      subtitle: 'The Broken Bridge Network',
      worldWidth: 3380,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 3160, y: 300, w: 128, h: 162 },
      killY: 820,
      platforms,
      doors,
      thermalCracks,
      polarityBlocks,
      bridgeSockets,
      polarityBridges,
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
