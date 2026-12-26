(function () {
  window.CH = window.CH || {};

  // Level 8 – The Cracked Kiln Network (Very Hard)
  // Phase 4 – The Thermal Network
  //
  // Three interconnected thermal chambers linked by stable elevated pathways
  // and two 300px opposite-polarity bridges:
  //   - Chamber 1 (36..800): Time the pulsing vent, climb the stable basalt
  //     catwalk over the floor fissure to grab the Blue (-) block, and lock
  //     it into Socket 1 (748, 456) to bridge Chasm 1 (800..1100).
  //   - Chamber 2 (1100..1920): Navigate the upper stable/unstable pathway
  //     above molten thermal cracks to retrieve the Red (+) block, then lock
  //     it into Socket 2 (1868, 456) to bridge Chasm 2 (1920..2220).
  //   - Chamber 3 (2220..2880): Cross the pulsing thermal vents via the stable
  //     sanctuary pier to reach the Thermal Network Gate (2557, 288)!
  window.CH.createLevel8Phase4 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l8p4-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Chamber 1: West Thermal Vault (x: 36..800, y=500)
      { id: 'l8p4-ch1-floor', x: 36, y: 500, w: 764, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l8p4-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },
      // Stable overhead basalt pathway bypassing floor crack l8p4-tc-2
      { id: 'l8p4-ch1-step', x: 344, y: 428, w: 92, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 500 },
      { id: 'l8p4-ch1-catwalk', x: 454, y: 364, w: 190, h: 24, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 1 Floor (x: 800..1100)
      { id: 'l8p4-pit-1', x: 800, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Chamber 2: Central Thermal Nexus (x: 1100..1920, y=500)
      { id: 'l8p4-ch2-floor', x: 1100, y: 500, w: 820, h: 360, type: 'stone', surface: 'stone' },
      // Stable + unstable aerial pathway over Chamber 2 thermal cracks
      { id: 'l8p4-ch2-step1', x: 1220, y: 428, w: 100, h: 20, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l8p4-ch2-unstable', x: 1384, y: 376, w: 108, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.3, respawnTime: 2.4 },
      { id: 'l8p4-ch2-shelf', x: 1554, y: 344, w: 176, h: 24, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 2 Floor (x: 1920..2220)
      { id: 'l8p4-pit-2', x: 1920, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Chamber 3: East Thermal Sanctuary (x: 2220..2900, y=500)
      { id: 'l8p4-ch3-floor', x: 2220, y: 500, w: 680, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l8p4-ch3-pier', x: 2376, y: 432, w: 88, h: 68, type: 'glazed', surface: 'stone' },

      // Ceremonial East Exit Dais & Sealed Gate Lintel
      { id: 'l8p4-gate-dais', x: 2520, y: 460, w: 380, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l8p4-gate-lintel', x: 2550, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l8p4-wall-right', x: 2860, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l8p4-thermal-door',
        x: 2557,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllSockets: ['l8p4-sock-1', 'l8p4-sock-2'],
      },
    ];

    const thermalCracks = [
      { id: 'l8p4-tc-1', x: 220, y: 500, w: 96, h: 16, state: 'cool', cyclePeriod: 5.0, activeDuration: 2.0, warningDuration: 1.0, phaseOffset: 0.4 },
      { id: 'l8p4-tc-2', x: 454, y: 500, w: 190, h: 16, state: 'active' },
      { id: 'l8p4-tc-chasm1', x: 806, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l8p4-tc-3', x: 1340, y: 500, w: 160, h: 16, state: 'active' },
      { id: 'l8p4-tc-4', x: 1554, y: 500, w: 160, h: 16, state: 'active' },
      { id: 'l8p4-tc-chasm2', x: 1926, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l8p4-tc-5', x: 2280, y: 500, w: 90, h: 16, state: 'cool', cyclePeriod: 4.8, activeDuration: 2.0, warningDuration: 1.0, phaseOffset: 1.2 },
    ];

    const polarityBlocks = [
      // Chamber 1: Blue (-) on stable catwalk + Red (+) decoy on floor
      { id: 'l8p4-b-ch1-blue', polarity: 'neg', x: 528, y: 320, w: 44, h: 44, homeX: 528, homeY: 320, minX: 460, maxX: 784, fixed: false },
      { id: 'l8p4-b-ch1-decoy', polarity: 'pos', x: 670, y: 456, w: 44, h: 44, homeX: 670, homeY: 456, minX: 650, maxX: 784, fixed: false },

      // Chamber 2: Fixed Red (+) anchor + Blue (-) decoy + Red (+) target on high shelf
      { id: 'l8p4-b-ch2-anchor', polarity: 'pos', x: 1106, y: 456, w: 44, h: 44, homeX: 1106, homeY: 456, minX: 1106, maxX: 1106, fixed: true },
      { id: 'l8p4-b-ch2-decoy', polarity: 'neg', x: 1750, y: 456, w: 44, h: 44, homeX: 1750, homeY: 456, minX: 1720, maxX: 1904, fixed: false },
      { id: 'l8p4-b-ch2-red', polarity: 'pos', x: 1620, y: 300, w: 44, h: 44, homeX: 1620, homeY: 300, minX: 1554, maxX: 1904, fixed: false },

      // Chamber 3: Fixed Blue (-) anchor
      { id: 'l8p4-b-ch3-anchor', polarity: 'neg', x: 2226, y: 456, w: 44, h: 44, homeX: 2226, homeY: 456, minX: 2226, maxX: 2226, fixed: true },
    ];

    const bridgeSockets = [
      { id: 'l8p4-sock-1', x: 748, y: 456, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l8p4-b-ch2-anchor', bridgeId: 'l8p4-br-1', lockedBlockId: null, repelActive: false },
      { id: 'l8p4-sock-2', x: 1868, y: 456, w: 44, h: 44, expectedPolarity: 'pos', anchorId: 'l8p4-b-ch3-anchor', bridgeId: 'l8p4-br-2', lockedBlockId: null, repelActive: false },
    ];

    const polarityBridges = [
      { id: 'l8p4-br-1', x: 800, y: 500, w: 300, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
      { id: 'l8p4-br-2', x: 1920, y: 500, w: 300, h: 20, fromPolarity: 'pos', toPolarity: 'neg', active: false, progress: 0 },
    ];

    const conduits = [
      { id: 'l8p4-cond-1', triggerId: 'l8p4-sock-1', points: [{ x: 1128, y: 456 }, { x: 1128, y: 150 }, { x: 2720, y: 150 }, { x: 2720, y: 260 }] },
      { id: 'l8p4-cond-2', triggerId: 'l8p4-sock-2', points: [{ x: 2248, y: 456 }, { x: 2248, y: 180 }, { x: 2720, y: 180 }, { x: 2720, y: 260 }] },
    ];

    const shards = [
      { id: 'l8p4-s1', x: 268, y: 444, bob: 0.0 },
      { id: 'l8p4-s2', x: 390, y: 378, bob: 0.6 },
      { id: 'l8p4-s3', x: 550, y: 310, bob: 1.2 },
      { id: 'l8p4-s4', x: 950, y: 454, bob: 1.8 },
      { id: 'l8p4-s5', x: 1270, y: 378, bob: 2.4 },
      { id: 'l8p4-s6', x: 1438, y: 326, bob: 3.0 },
      { id: 'l8p4-s7', x: 1642, y: 288, bob: 3.6 },
      { id: 'l8p4-s8', x: 2070, y: 454, bob: 4.2 },
      { id: 'l8p4-s9', x: 2420, y: 384, bob: 4.8 },
      { id: 'l8p4-s10', x: 2620, y: 412, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l8p4-p1', x: 180, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l8p4-p2', x: 1180, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l8p4-p3', x: 2666, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l8p4-cp-1', x: 144, y: 500, lit: true, glow: 1 },
      { id: 'l8p4-cp-2', x: 1166, y: 500, lit: false, glow: 0 },
      { id: 'l8p4-cp-3', x: 2266, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l8p4-tablet-1',
        x: 196,
        y: 500,
        tag: 'Network Log · VIII-4',
        title: 'Stable Thermal Pathways',
        body: 'Climb the stable basalt catwalks above the molten floor cracks to reach each polarity block safely, then lock opposite polarities into the chasm sockets!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l8p4-tablet-2',
        x: 1196,
        y: 500,
        tag: 'Central Nexus',
        title: 'High Shelf Passage',
        body: 'Take the elevated pathway across the unstable clay slab to reach the Red (+) block, then carry it down to Socket 2 to bridge into the East Sanctuary!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l8p4-g-1', x: 770, y: 394, kind: 'bridge', label: 'BRIDGE 1 (- / +)', keys: ['E'] },
      { id: 'l8p4-g-2', x: 1890, y: 394, kind: 'bridge', label: 'BRIDGE 2 (+ / -)', keys: ['E'] },
    ];

    const sunbeams = [
      { x: 540, width: 140, skew: 30, alpha: 0.08, warm: true },
      { x: 1540, width: 160, skew: -24, alpha: 0.08, warm: true },
      { x: 2400, width: 130, skew: 24, alpha: 0.08, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'banner', x: 380, y: 124, len: 158, color: '#ff6d3b' },
      { kind: 'mosaic-panel', x: 1360, y: 214, w: 142, h: 104 },
      { kind: 'banner', x: 2360, y: 124, len: 164, color: '#a674f0' },
      { kind: 'kiln-gate', x: 2720, y: 460 },
      { kind: 'amphora-cluster', x: 2616, y: 460 },
      { kind: 'amphora-cluster', x: 2810, y: 460 },
    ];

    const pillars = [310, 1200, 1780, 2320, 2520, 2840];

    return {
      levelIndex: 8,
      phaseIndex: 4,
      sunTheme: 'evening',
      hudSealMode: 'sockets',
      name: 'Level 8 · Phase 4',
      subtitle: 'The Thermal Network',
      worldWidth: 2900,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 2660, y: 300, w: 128, h: 162 },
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
