(function () {
  window.CH = window.CH || {};

  // Level 5 – Thermal Crack Passage (Medium–Hard)
  // Phase 3 – The Wide Crack
  //
  // A 340px molten thermal chasm separates the West Cliff (x: 36..920, y: 500)
  // from the East Cliff (x: 1260..2180, y: 500) — far wider than any jump!
  // A Fixed Red (+) anchor block sits on the East lip (1266, 456).
  // The player must retrieve the Blue (-) block from the West Upper Terrace,
  // avoid the Red (+) decoy block, and lock the Blue (-) block into the West
  // socket (868, 456) to crystallize a 340px polarity bridge across the magma!
  window.CH.createLevel5Phase3 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l5p3-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // West Basalt Cliff (separated by Wide Crack at x: 920..1260)
      { id: 'l5p3-west-cliff', x: 36, y: 500, w: 884, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l5p3-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // West Upper Terrace holding the Blue (-) Polarity Block
      { id: 'l5p3-west-step', x: 156, y: 464, w: 84, h: 36, type: 'stone', surface: 'stone' },
      { id: 'l5p3-west-terrace', x: 240, y: 432, w: 210, h: 68, type: 'glazed', surface: 'stone' },

      // Optional Unstable High Rack over the West Cliff
      { id: 'l5p3-west-unstable', x: 540, y: 398, w: 122, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.35, respawnTime: 2.5 },

      // Sunken molten floor at bottom of The Wide Crack (x: 920..1260)
      { id: 'l5p3-wide-pit-floor', x: 920, y: 636, w: 340, h: 224, type: 'stone', surface: 'stone' },

      // East Basalt Cliff
      { id: 'l5p3-east-cliff', x: 1260, y: 500, w: 920, h: 360, type: 'stone', surface: 'stone' },

      // Ceremonial East Exit Dais & Gate Lintel
      { id: 'l5p3-gate-dais', x: 1820, y: 460, w: 360, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l5p3-gate-lintel', x: 1850, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l5p3-wall-right', x: 2140, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l5p3-wide-door',
        x: 1857,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllSockets: ['l5p3-sock-1'],
      },
    ];

    const thermalCracks = [
      { id: 'l5p3-tc-intro', x: 492, y: 500, w: 92, h: 16, state: 'active' },
      { id: 'l5p3-tc-wide', x: 926, y: 636, w: 328, h: 16, state: 'active' },
      { id: 'l5p3-tc-east', x: 1510, y: 500, w: 108, h: 16, state: 'active' },
    ];

    const polarityBlocks = [
      // Blue (-) block on West Upper Terrace
      {
        id: 'l5p3-b-blue-1',
        polarity: 'neg',
        x: 316,
        y: 388,
        w: 44,
        h: 44,
        homeX: 316,
        homeY: 388,
        minX: 46,
        maxX: 904,
        fixed: false,
      },
      // Red (+) decoy on West Cliff (repels the East Red (+) anchor!)
      {
        id: 'l5p3-b-red-decoy',
        polarity: 'pos',
        x: 688,
        y: 456,
        w: 44,
        h: 44,
        homeX: 688,
        homeY: 456,
        minX: 604,
        maxX: 904,
        fixed: false,
      },
      // Fixed Red (+) anchor on East Cliff lip
      {
        id: 'l5p3-b-east-anchor',
        polarity: 'pos',
        x: 1266,
        y: 456,
        w: 44,
        h: 44,
        homeX: 1266,
        homeY: 456,
        minX: 1266,
        maxX: 1266,
        fixed: true,
      },
    ];

    const bridgeSockets = [
      {
        id: 'l5p3-sock-1',
        x: 868,
        y: 456,
        w: 44,
        h: 44,
        expectedPolarity: 'neg',
        anchorId: 'l5p3-b-east-anchor',
        bridgeId: 'l5p3-br-1',
        lockedBlockId: null,
        repelActive: false,
      },
    ];

    const polarityBridges = [
      {
        id: 'l5p3-br-1',
        x: 920,
        y: 500,
        w: 340,
        h: 20,
        fromPolarity: 'neg',
        toPolarity: 'pos',
        active: false,
        progress: 0,
      },
    ];

    const conduits = [
      {
        id: 'l5p3-cond-1',
        triggerId: 'l5p3-sock-1',
        points: [
          { x: 1288, y: 456 },
          { x: 1288, y: 200 },
          { x: 2020, y: 200 },
          { x: 2020, y: 260 },
        ],
      },
    ];

    const shards = [
      { id: 'l5p3-s1', x: 196, y: 416, bob: 0.0 },
      { id: 'l5p3-s2', x: 396, y: 382, bob: 0.6 },
      { id: 'l5p3-s3', x: 600, y: 348, bob: 1.2 },
      { id: 'l5p3-s4', x: 800, y: 454, bob: 1.8 },
      { id: 'l5p3-s5', x: 1020, y: 454, bob: 2.4 },
      { id: 'l5p3-s6', x: 1090, y: 454, bob: 3.0 },
      { id: 'l5p3-s7', x: 1160, y: 454, bob: 3.6 },
      { id: 'l5p3-s8', x: 1410, y: 454, bob: 4.2 },
      { id: 'l5p3-s9', x: 1564, y: 406, bob: 4.8 },
      { id: 'l5p3-s10', x: 1916, y: 412, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l5p3-p1', x: 156, y: 464, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 464 },
      { id: 'l5p3-p2', x: 1380, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l5p3-p3', x: 1962, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l5p3-cp-west', x: 142, y: 500, lit: true, glow: 1 },
      { id: 'l5p3-cp-bridge', x: 816, y: 500, lit: false, glow: 0 },
      { id: 'l5p3-cp-east', x: 1756, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l5p3-tablet-1',
        x: 280,
        y: 432,
        tag: 'Polarity Log · Wide Crack',
        title: 'Spanning the Chasm',
        body: 'The 340-pace thermal chasm ahead cannot be crossed by leaping. Carry (E) or push this Blue (-) block to the West socket — its opposite charge will bond with the East Red (+) anchor!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l5p3-tablet-2',
        x: 754,
        y: 500,
        tag: 'Magnetic Warning',
        title: 'Opposite Polarities Only',
        body: 'A Red (+) block near the socket repels the Red (+) anchor across the crack. Swap in the Blue (-) block from the West terrace to crystallize the bridge!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l5p3-g-carry', x: 338, y: 330, kind: 'polarity', label: 'CARRY BLUE (-) BLOCK', keys: ['E'] },
      { id: 'l5p3-g-sock', x: 890, y: 394, kind: 'bridge', label: 'LOCK OPPOSITE (- / +)', keys: ['E'] },
    ];

    const sunbeams = [
      { x: 360, width: 140, skew: 34, alpha: 0.08, warm: true },
      { x: 1090, width: 170, skew: -18, alpha: 0.09, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'banner', x: 460, y: 124, len: 156, color: '#428cd4' },
      { kind: 'mosaic-panel', x: 1360, y: 224, w: 138, h: 102 },
      { kind: 'banner', x: 1680, y: 124, len: 162, color: '#d4522a' },
      { kind: 'kiln-gate', x: 2020, y: 460 },
      { kind: 'amphora-cluster', x: 1916, y: 460 },
      { kind: 'amphora-cluster', x: 2110, y: 460 },
    ];

    const pillars = [310, 740, 1460, 1820, 2120];

    return {
      levelIndex: 5,
      phaseIndex: 3,
      sunTheme: 'evening',
      hudSealMode: 'sockets',
      name: 'Level 5 · Phase 3',
      subtitle: 'The Wide Crack',
      worldWidth: 2180,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 1960, y: 300, w: 128, h: 162 },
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
