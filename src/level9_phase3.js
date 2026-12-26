(function () {
  window.CH = window.CH || {};

  // Level 9 – Master of Sun and Polarity (Expert)
  // Phase 3 – The Bridge Architect
  //
  // Plan and construct four opposite-polarity bridges across a multi-tiered
  // platform network to form a continuous pathway and unseal the Architect Gate:
  //   1. Bridge 1 (500y, 440..720): Blue (-) from shelf-1 -> Socket 1 + Red (+) anchor
  //   2. Bridge 2 (420y, 1080..1360): Red (+) from shelf-2 -> Socket 2 + Blue (-) anchor
  //   3. Bridge 3 (420y, 1660..1940): Blue (-) from shelf-3 -> Socket 3 + Red (+) anchor
  //   4. Bridge 4 (500y, 2180..2480): Red (+) from shelf-4 -> Socket 4 + Blue (-) anchor
  window.CH.createLevel9Phase3 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l9p3-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Pier 1 (x: 36..440, y=500)
      { id: 'l9p3-pier-1', x: 36, y: 500, w: 404, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l9p3-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l9p3-step-1', x: 168, y: 438, w: 84, h: 20, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l9p3-shelf-1', x: 266, y: 396, w: 120, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 1 (x: 440..720)
      { id: 'l9p3-pit-1', x: 440, y: 636, w: 280, h: 224, type: 'stone', surface: 'stone' },

      // Pier 2 (Lower x: 720..900 @ y=500, Upper x: 900..1080 @ y=420)
      { id: 'l9p3-pier-2-low', x: 720, y: 500, w: 180, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l9p3-step-2', x: 824, y: 456, w: 76, h: 44, type: 'masonry', surface: 'stone' },
      { id: 'l9p3-pier-2-hi', x: 900, y: 420, w: 180, h: 440, type: 'stone', surface: 'stone' },
      { id: 'l9p3-u1', x: 760, y: 356, w: 94, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.4, respawnTime: 2.3 },
      { id: 'l9p3-shelf-2', x: 874, y: 316, w: 126, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 2 (x: 1080..1360)
      { id: 'l9p3-pit-2', x: 1080, y: 636, w: 280, h: 224, type: 'stone', surface: 'stone' },

      // Pier 3 (x: 1360..1660, y=420)
      { id: 'l9p3-pier-3', x: 1360, y: 420, w: 300, h: 440, type: 'stone', surface: 'stone' },
      { id: 'l9p3-shelf-3', x: 1440, y: 332, w: 136, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // Chasm 3 (x: 1660..1940)
      { id: 'l9p3-pit-3', x: 1660, y: 636, w: 280, h: 224, type: 'stone', surface: 'stone' },

      // Pier 4 (Step-down x: 1940..2010 @ y=420, Main x: 2010..2180 @ y=500)
      { id: 'l9p3-pier-4-hi', x: 1940, y: 420, w: 70, h: 440, type: 'stone', surface: 'stone' },
      { id: 'l9p3-pier-4-low', x: 2010, y: 500, w: 170, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l9p3-u2', x: 1966, y: 344, w: 94, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.4, respawnTime: 2.3 },
      { id: 'l9p3-shelf-4', x: 2076, y: 312, w: 118, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 4 (x: 2180..2480)
      { id: 'l9p3-pit-4', x: 2180, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Pier 5 & Architect Exit Dais (x: 2480..2860, y=500)
      { id: 'l9p3-pier-5', x: 2480, y: 500, w: 380, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l9p3-gate-dais', x: 2560, y: 460, w: 300, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l9p3-gate-lintel', x: 2590, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l9p3-wall-right', x: 2820, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l9p3-gate',
        x: 2597,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllSockets: ['l9p3-sock-1', 'l9p3-sock-2', 'l9p3-sock-3', 'l9p3-sock-4'],
      },
    ];

    const thermalCracks = [
      { id: 'l9p3-tc-ch1', x: 446, y: 636, w: 268, h: 16, state: 'active' },
      { id: 'l9p3-tc-ch2', x: 1086, y: 636, w: 268, h: 16, state: 'active' },
      { id: 'l9p3-tc-1', x: 1460, y: 420, w: 96, h: 16, state: 'cool', cyclePeriod: 5.0, activeDuration: 1.8, warningDuration: 1.0, phaseOffset: 0.3 },
      { id: 'l9p3-tc-ch3', x: 1666, y: 636, w: 268, h: 16, state: 'active' },
      { id: 'l9p3-tc-2', x: 2020, y: 500, w: 88, h: 16, state: 'cool', cyclePeriod: 4.8, activeDuration: 1.8, warningDuration: 1.0, phaseOffset: 1.2 },
      { id: 'l9p3-tc-ch4', x: 2186, y: 636, w: 288, h: 16, state: 'active' },
    ];

    const polarityBlocks = [
      // Bridge 1: Blue (-) on shelf-1 + Red (+) decoy + Red (+) anchor
      { id: 'l9p3-b-1', polarity: 'neg', x: 304, y: 352, w: 44, h: 44, homeX: 304, homeY: 352, minX: 220, maxX: 424, fixed: false },
      { id: 'l9p3-b-1-decoy', polarity: 'pos', x: 260, y: 456, w: 44, h: 44, homeX: 260, homeY: 456, minX: 220, maxX: 424, fixed: false },
      { id: 'l9p3-b-1-anchor', polarity: 'pos', x: 726, y: 456, w: 44, h: 44, homeX: 726, homeY: 456, minX: 726, maxX: 726, fixed: true },

      // Bridge 2: Red (+) on shelf-2 + Blue (-) decoy + Blue (-) anchor
      { id: 'l9p3-b-2', polarity: 'pos', x: 916, y: 272, w: 44, h: 44, homeX: 916, homeY: 272, minX: 870, maxX: 1064, fixed: false },
      { id: 'l9p3-b-2-decoy', polarity: 'neg', x: 924, y: 376, w: 44, h: 44, homeX: 924, homeY: 376, minX: 900, maxX: 1064, fixed: false },
      { id: 'l9p3-b-2-anchor', polarity: 'neg', x: 1366, y: 376, w: 44, h: 44, homeX: 1366, homeY: 376, minX: 1366, maxX: 1366, fixed: true },

      // Bridge 3: Blue (-) on shelf-3 + Red (+) decoy + Red (+) anchor
      { id: 'l9p3-b-3', polarity: 'neg', x: 1486, y: 288, w: 44, h: 44, homeX: 1486, homeY: 288, minX: 1420, maxX: 1644, fixed: false },
      { id: 'l9p3-b-3-decoy', polarity: 'pos', x: 1554, y: 376, w: 44, h: 44, homeX: 1554, homeY: 376, minX: 1500, maxX: 1644, fixed: false },
      { id: 'l9p3-b-3-anchor', polarity: 'pos', x: 1946, y: 376, w: 44, h: 44, homeX: 1946, homeY: 376, minX: 1946, maxX: 1946, fixed: true },

      // Bridge 4: Red (+) on shelf-4 + Blue (-) anchor
      { id: 'l9p3-b-4', polarity: 'pos', x: 2114, y: 268, w: 44, h: 44, homeX: 2114, homeY: 268, minX: 2010, maxX: 2164, fixed: false },
      { id: 'l9p3-b-4-anchor', polarity: 'neg', x: 2486, y: 456, w: 44, h: 44, homeX: 2486, homeY: 456, minX: 2486, maxX: 2486, fixed: true },
    ];

    const bridgeSockets = [
      { id: 'l9p3-sock-1', x: 388, y: 456, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l9p3-b-1-anchor', bridgeId: 'l9p3-br-1', lockedBlockId: null, repelActive: false },
      { id: 'l9p3-sock-2', x: 1028, y: 376, w: 44, h: 44, expectedPolarity: 'pos', anchorId: 'l9p3-b-2-anchor', bridgeId: 'l9p3-br-2', lockedBlockId: null, repelActive: false },
      { id: 'l9p3-sock-3', x: 1608, y: 376, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l9p3-b-3-anchor', bridgeId: 'l9p3-br-3', lockedBlockId: null, repelActive: false },
      { id: 'l9p3-sock-4', x: 2128, y: 456, w: 44, h: 44, expectedPolarity: 'pos', anchorId: 'l9p3-b-4-anchor', bridgeId: 'l9p3-br-4', lockedBlockId: null, repelActive: false },
    ];

    const polarityBridges = [
      { id: 'l9p3-br-1', x: 440, y: 500, w: 280, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
      { id: 'l9p3-br-2', x: 1080, y: 420, w: 280, h: 20, fromPolarity: 'pos', toPolarity: 'neg', active: false, progress: 0 },
      { id: 'l9p3-br-3', x: 1660, y: 420, w: 280, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
      { id: 'l9p3-br-4', x: 2180, y: 500, w: 300, h: 20, fromPolarity: 'pos', toPolarity: 'neg', active: false, progress: 0 },
    ];

    const shards = [
      { id: 'l9p3-s1', x: 326, y: 312, bob: 0.0 },
      { id: 'l9p3-s2', x: 580, y: 454, bob: 0.6 },
      { id: 'l9p3-s3', x: 808, y: 304, bob: 1.2 },
      { id: 'l9p3-s4', x: 938, y: 230, bob: 1.8 },
      { id: 'l9p3-s5', x: 1220, y: 374, bob: 2.4 },
      { id: 'l9p3-s6', x: 1508, y: 244, bob: 3.0 },
      { id: 'l9p3-s7', x: 1800, y: 374, bob: 3.6 },
      { id: 'l9p3-s8', x: 2012, y: 294, bob: 4.2 },
      { id: 'l9p3-s9', x: 2330, y: 454, bob: 4.8 },
      { id: 'l9p3-s10', x: 2660, y: 412, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l9p3-p1', x: 146, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l9p3-p2', x: 786, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l9p3-p3', x: 1418, y: 420, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 420 },
      { id: 'l9p3-p4', x: 2700, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l9p3-cp-1', x: 112, y: 500, lit: true, glow: 1 },
      { id: 'l9p3-cp-2', x: 774, y: 500, lit: false, glow: 0 },
      { id: 'l9p3-cp-3', x: 1414, y: 420, lit: false, glow: 0 },
      { id: 'l9p3-cp-4', x: 2536, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l9p3-tablet-1',
        x: 210,
        y: 500,
        tag: 'Architect Trial · IX-3',
        title: 'Four-Bridge Platform Network',
        body: 'Construct all four opposite-polarity bridges across the lower and elevated piers. Watch out for same-polarity decoy blocks on the floor—climb the shelves for the true blocks!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l9p3-tablet-2',
        x: 1396,
        y: 420,
        tag: 'Thermal Span',
        title: 'Upper & Lower Crossings',
        body: 'Grab Blue (-) from the overhead shelf for Bridge 3, then cross the final vent to fetch Red (+) for Bridge 4 and unseal the Architect Gate!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l9p3-g-s1', x: 410, y: 394, kind: 'bridge', label: 'BRIDGE 1 (- / +)', keys: ['E'] },
      { id: 'l9p3-g-s2', x: 1050, y: 314, kind: 'bridge', label: 'BRIDGE 2 (+ / -)', keys: ['E'] },
      { id: 'l9p3-g-s3', x: 1630, y: 314, kind: 'bridge', label: 'BRIDGE 3 (- / +)', keys: ['E'] },
      { id: 'l9p3-g-s4', x: 2150, y: 394, kind: 'bridge', label: 'BRIDGE 4 (+ / -)', keys: ['E'] },
    ];

    const sunbeams = [
      { x: 580, width: 140, skew: 30, alpha: 0.08, warm: true },
      { x: 1800, width: 140, skew: 30, alpha: 0.08, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'banner', x: 580, y: 124, len: 158, color: '#52a6f5' },
      { kind: 'banner', x: 1220, y: 124, len: 158, color: '#ff6f4c' },
      { kind: 'banner', x: 1800, y: 124, len: 158, color: '#52a6f5' },
      { kind: 'banner', x: 2330, y: 124, len: 164, color: '#42c99e' },
      { kind: 'kiln-gate', x: 2740, y: 460 },
      { kind: 'amphora-cluster', x: 2660, y: 460 },
      { kind: 'amphora-cluster', x: 2806, y: 460 },
    ];

    const pillars = [290, 840, 1490, 2060, 2550, 2800];

    return {
      levelIndex: 9,
      phaseIndex: 3,
      sunTheme: 'afternoon',
      sunWindows: [
        { x: 580, y: 124, rx: 32, ry: 22 },
        { x: 1800, y: 124, rx: 32, ry: 22 },
      ],
      hudSealMode: 'bridges',
      wideMirrorLook: false,
      name: 'Level 9 · Phase 3',
      subtitle: 'The Bridge Architect',
      worldWidth: 2860,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 2680, y: 300, w: 128, h: 162 },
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
