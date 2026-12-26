(function () {
  window.CH = window.CH || {};

  // Level 5 – Thermal Crack Passage (Medium–Hard)
  // Phase 4 – Safe Bridge Construction
  //
  // Three wide molten thermal crack zones (300px each) divide four basalt piers:
  //   Pier 1 -> Bridge 1 (Blue - into Red + anchor) -> Pier 2
  //   Pier 2 -> Bridge 2 (Red + into Blue - anchor) -> Pier 3
  //   Pier 3 -> Bridge 3 (Blue - into Red + anchor) -> Pier 4 (Exit Gate)
  //
  // Constructing all three polarity bridges forms a continuous safe route across
  // the fractured chamber and unseals the Sanctuary Gate!
  window.CH.createLevel5Phase4 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l5p4-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Pier 1 (West Entry)
      { id: 'l5p4-pier-1', x: 36, y: 500, w: 484, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l5p4-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l5p4-p1-rack', x: 220, y: 416, w: 124, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.4, respawnTime: 2.5 },

      // Trench 1 Floor (x: 520..820)
      { id: 'l5p4-pit-1', x: 520, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Pier 2 (Central A)
      { id: 'l5p4-pier-2', x: 820, y: 500, w: 420, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l5p4-p2-shelf', x: 960, y: 432, w: 150, h: 68, type: 'glazed', surface: 'stone' },

      // Trench 2 Floor (x: 1240..1540)
      { id: 'l5p4-pit-2', x: 1240, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Pier 3 (Central B)
      { id: 'l5p4-pier-3', x: 1540, y: 500, w: 420, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l5p4-p3-shelf', x: 1680, y: 428, w: 150, h: 72, type: 'glazed', surface: 'stone' },

      // Trench 3 Floor (x: 1960..2260)
      { id: 'l5p4-pit-3', x: 1960, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Pier 4 (East Exit Sanctuary)
      { id: 'l5p4-pier-4', x: 2260, y: 500, w: 420, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l5p4-gate-dais', x: 2320, y: 460, w: 360, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l5p4-gate-lintel', x: 2350, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l5p4-wall-right', x: 2640, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l5p4-safe-door',
        x: 2357,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllSockets: ['l5p4-sock-1', 'l5p4-sock-2', 'l5p4-sock-3'],
      },
    ];

    const thermalCracks = [
      { id: 'l5p4-tc-1', x: 526, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l5p4-tc-2', x: 1246, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l5p4-tc-3', x: 1966, y: 636, w: 288, h: 16, state: 'active' },
    ];

    const polarityBlocks = [
      // Pier 1 movable Blue (-)
      { id: 'l5p4-b-p1-blue', polarity: 'neg', x: 268, y: 456, w: 44, h: 44, homeX: 268, homeY: 456, minX: 140, maxX: 504, fixed: false },
      // Pier 2 Fixed Red (+) anchor + movable Red (+) on raised shelf
      { id: 'l5p4-b-p2-anchor', polarity: 'pos', x: 826, y: 456, w: 44, h: 44, homeX: 826, homeY: 456, minX: 826, maxX: 826, fixed: true },
      { id: 'l5p4-b-p2-red', polarity: 'pos', x: 1014, y: 388, w: 44, h: 44, homeX: 1014, homeY: 388, minX: 880, maxX: 1224, fixed: false },
      // Pier 3 Fixed Blue (-) anchor + Red (+) decoy + movable Blue (-) on raised shelf
      { id: 'l5p4-b-p3-anchor', polarity: 'neg', x: 1546, y: 456, w: 44, h: 44, homeX: 1546, homeY: 456, minX: 1546, maxX: 1546, fixed: true },
      { id: 'l5p4-b-p3-decoy', polarity: 'pos', x: 1620, y: 456, w: 44, h: 44, homeX: 1620, homeY: 456, minX: 1596, maxX: 1944, fixed: false },
      { id: 'l5p4-b-p3-blue', polarity: 'neg', x: 1734, y: 384, w: 44, h: 44, homeX: 1734, homeY: 384, minX: 1596, maxX: 1944, fixed: false },
      // Pier 4 Fixed Red (+) anchor
      { id: 'l5p4-b-p4-anchor', polarity: 'pos', x: 2266, y: 456, w: 44, h: 44, homeX: 2266, homeY: 456, minX: 2266, maxX: 2266, fixed: true },
    ];

    const bridgeSockets = [
      { id: 'l5p4-sock-1', x: 468, y: 456, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l5p4-b-p2-anchor', bridgeId: 'l5p4-br-1', lockedBlockId: null, repelActive: false },
      { id: 'l5p4-sock-2', x: 1188, y: 456, w: 44, h: 44, expectedPolarity: 'pos', anchorId: 'l5p4-b-p3-anchor', bridgeId: 'l5p4-br-2', lockedBlockId: null, repelActive: false },
      { id: 'l5p4-sock-3', x: 1908, y: 456, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l5p4-b-p4-anchor', bridgeId: 'l5p4-br-3', lockedBlockId: null, repelActive: false },
    ];

    const polarityBridges = [
      { id: 'l5p4-br-1', x: 520, y: 500, w: 300, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
      { id: 'l5p4-br-2', x: 1240, y: 500, w: 300, h: 20, fromPolarity: 'pos', toPolarity: 'neg', active: false, progress: 0 },
      { id: 'l5p4-br-3', x: 1960, y: 500, w: 300, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
    ];

    const conduits = [
      { id: 'l5p4-cond-1', triggerId: 'l5p4-sock-1', points: [{ x: 848, y: 456 }, { x: 848, y: 170 }, { x: 2520, y: 170 }, { x: 2520, y: 260 }] },
      { id: 'l5p4-cond-2', triggerId: 'l5p4-sock-2', points: [{ x: 1568, y: 456 }, { x: 1568, y: 200 }, { x: 2520, y: 200 }, { x: 2520, y: 260 }] },
      { id: 'l5p4-cond-3', triggerId: 'l5p4-sock-3', points: [{ x: 2288, y: 456 }, { x: 2288, y: 230 }, { x: 2520, y: 230 }, { x: 2520, y: 260 }] },
    ];

    const shards = [
      { id: 'l5p4-s1', x: 282, y: 368, bob: 0.0 },
      { id: 'l5p4-s2', x: 670, y: 454, bob: 0.6 },
      { id: 'l5p4-s3', x: 920, y: 454, bob: 1.2 },
      { id: 'l5p4-s4', x: 1036, y: 336, bob: 1.8 },
      { id: 'l5p4-s5', x: 1390, y: 454, bob: 2.4 },
      { id: 'l5p4-s6', x: 1650, y: 454, bob: 3.0 },
      { id: 'l5p4-s7', x: 1756, y: 332, bob: 3.6 },
      { id: 'l5p4-s8', x: 2110, y: 454, bob: 4.2 },
      { id: 'l5p4-s9', x: 2296, y: 454, bob: 4.8 },
      { id: 'l5p4-s10', x: 2416, y: 412, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l5p4-p1', x: 204, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l5p4-p2', x: 1140, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l5p4-p3', x: 2462, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l5p4-cp-1', x: 146, y: 500, lit: true, glow: 1 },
      { id: 'l5p4-cp-2', x: 896, y: 500, lit: false, glow: 0 },
      { id: 'l5p4-cp-3', x: 1616, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l5p4-tablet-1',
        x: 344,
        y: 500,
        tag: 'Engineering Log · Multi-Span',
        title: 'Three Thermal Zones',
        body: 'Three molten crack zones sever this chamber. Match opposite polarity blocks into each cliff-edge socket (- into +, + into -) to build a continuous safe route!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l5p4-tablet-2',
        x: 1854,
        y: 500,
        tag: 'Bridge Warning',
        title: 'Check Your Anchor',
        body: 'The Pier 4 anchor is Red (+), so the Red (+) block on this pier will repel it. Carry the Blue (-) block from the shelf above into Socket 3!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l5p4-g-1', x: 490, y: 394, kind: 'bridge', label: 'BRIDGE 1 (- / +)', keys: ['E'] },
      { id: 'l5p4-g-2', x: 1210, y: 394, kind: 'bridge', label: 'BRIDGE 2 (+ / -)', keys: ['E'] },
      { id: 'l5p4-g-3', x: 1930, y: 394, kind: 'bridge', label: 'BRIDGE 3 (- / +)', keys: ['E'] },
    ];

    const sunbeams = [
      { x: 670, width: 150, skew: 24, alpha: 0.08, warm: true },
      { x: 1390, width: 150, skew: -20, alpha: 0.08, warm: true },
      { x: 2110, width: 150, skew: 20, alpha: 0.08, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'banner', x: 440, y: 124, len: 156, color: '#428cd4' },
      { kind: 'mosaic-panel', x: 1000, y: 224, w: 138, h: 102 },
      { kind: 'banner', x: 1760, y: 124, len: 162, color: '#d4522a' },
      { kind: 'kiln-gate', x: 2520, y: 460 },
      { kind: 'amphora-cluster', x: 2416, y: 460 },
      { kind: 'amphora-cluster', x: 2610, y: 460 },
    ];

    const pillars = [310, 940, 1660, 2320, 2620];

    return {
      levelIndex: 5,
      phaseIndex: 4,
      sunTheme: 'evening',
      hudSealMode: 'sockets',
      name: 'Level 5 · Phase 4',
      subtitle: 'Safe Bridge Construction',
      worldWidth: 2680,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 2460, y: 300, w: 128, h: 162 },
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
