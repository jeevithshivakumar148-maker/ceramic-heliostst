(function () {
  window.CH = window.CH || {};

  // Phase 5 – Build the First Bridge
  // The player applies opposite-polarity connections to construct stable walkable bridges
  // across platform gaps that are too wide to jump!
  //
  // Three required polarity bridges (+ 1 optional secret shard):
  //   1. First Span (Gap 1: x=650 -> 964, width 314px — unjumpable!):
  //      West Cliff has Brass Socket (x=602, y=512) facing East Cliff's Fixed Blue (-) Anchor (x=964, y=512).
  //      West Cliff gives two loose blocks: Blue (-) decoy + Red (+).
  //      Placing Blue (-) in the socket shows repulsion sparks across the gap!
  //      Placing Red (+) snaps in and builds Bridge 1 across the chasm!
  //   2. Grand Chasm Span 2A (x=1300 -> 1544, width 244px):
  //      Middle Cliff has Socket (x=1252, y=512) facing Central Pier's Fixed Blue (-) Anchor (x=1544, y=512).
  //      Middle Cliff gives loose Red (+) and loose Blue (-).
  //      Place Red (+) into Socket 2A -> builds Bridge 2A onto the Central Pier!
  //   3. Grand Chasm Span 2B (x=1660 -> 1916, width 256px):
  //      Carry the loose Blue (-) block across Bridge 2A to Central Pier's east Socket (x=1612, y=512)
  //      facing Kiln Cliff's Fixed Red (+) Anchor (x=1916, y=512).
  //      Place Blue (-) into Socket 2B -> builds Bridge 2B straight to the Ancient Kiln Archway!
  //
  //   Bonus Secret:
  //      Carry the West Cliff's spare Blue (-) block up onto the West Rack & Secret Shelf
  //      next to the Fixed Red (+) anchor to reveal a golden Sun-Glaze Relic shard!
  window.CH.createLevel1Phase5 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'p5-wall-left', x: -120, y: -120, w: 156, h: 960, type: 'wall', surface: 'stone' },

      // Cliff 1: West Workshop Ledge (holds first socket + Red/Blue loose blocks)
      { id: 'p5-cliff-west', x: 36, y: 560, w: 626, h: 300, type: 'stone', surface: 'stone' },
      { id: 'p5-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Optional upper rack & secret shelf above West Cliff
      { id: 'p5-west-rack', x: 184, y: 468, w: 132, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'p5-west-secret', x: 344, y: 392, w: 224, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // Cliff 2: Middle Terrace (between Gap 1 and Grand Chasm)
      { id: 'p5-cliff-mid', x: 950, y: 560, w: 362, h: 300, type: 'stone', surface: 'stone' },

      // Isolated Central Pier inside the Grand Chasm
      { id: 'p5-pier-center', x: 1528, y: 560, w: 150, h: 300, type: 'stone', surface: 'stone' },

      // Cliff 3: East Kiln Sanctuary Ledge (Phase 5 goal!)
      { id: 'p5-cliff-east', x: 1900, y: 560, w: 540, h: 300, type: 'stone', surface: 'stone' },
      { id: 'p5-kiln-dais', x: 2010, y: 520, w: 430, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'p5-wall-right', x: 2400, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    // Bridge Sockets recessed into cliff edges where a loose block snaps in to power a bridge!
    const bridgeSockets = [
      {
        id: 'sock-1',
        x: 602,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'pos',
        anchorId: 'p5-anchor-b1',
        bridgeId: 'bridge-1',
        lockedBlockId: null,
        repelActive: false,
      },
      {
        id: 'sock-2a',
        x: 1252,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'pos',
        anchorId: 'p5-anchor-b2',
        bridgeId: 'bridge-2a',
        lockedBlockId: null,
        repelActive: false,
      },
      {
        id: 'sock-2b',
        x: 1612,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'neg',
        anchorId: 'p5-anchor-r3',
        bridgeId: 'bridge-2b',
        lockedBlockId: null,
        repelActive: false,
      },
    ];

    // Dynamic walkable Polarity Bridges generated across chasms when sockets receive opposite polarity!
    const polarityBridges = [
      {
        id: 'bridge-1',
        x: 650,
        y: 556,
        w: 314,
        h: 22,
        fromPolarity: 'pos',
        toPolarity: 'neg',
        active: false,
        progress: 0,
        label: 'First Polarity Bridge',
      },
      {
        id: 'bridge-2a',
        x: 1300,
        y: 556,
        w: 244,
        h: 22,
        fromPolarity: 'pos',
        toPolarity: 'neg',
        active: false,
        progress: 0,
        label: 'West Chasm Span',
      },
      {
        id: 'bridge-2b',
        x: 1660,
        y: 556,
        w: 256,
        h: 22,
        fromPolarity: 'neg',
        toPolarity: 'pos',
        active: false,
        progress: 0,
        label: 'East Chasm Span',
      },
    ];

    // Polarity Blocks: Fixed Chasm Anchors + Loose Carryable/Pushable Bridge Blocks
    const polarityBlocks = [
      // --- Gap 1 Fixed East Anchor (Blue -) ---
      {
        id: 'p5-anchor-b1',
        x: 964,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: true,
        minX: 964,
        maxX: 964,
        vx: 0,
      },
      // West Cliff loose blocks (decoy Blue - + required Red +!)
      {
        id: 'p5-w-blue',
        x: 332,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: false,
        homeX: 332,
        homeY: 512,
        minX: 150,
        maxX: 608,
        vx: 0,
      },
      {
        id: 'p5-w-red',
        x: 452,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: false,
        homeX: 452,
        homeY: 512,
        minX: 150,
        maxX: 608,
        vx: 0,
      },

      // --- Optional West Secret Upper Shelf Fixed Red (+) Anchor ---
      {
        id: 'p5-secret-anchor-r',
        x: 504,
        y: 348,
        w: 44,
        h: 44,
        polarity: 'pos',
        fixed: true,
        minX: 504,
        maxX: 504,
        vx: 0,
      },

      // --- Grand Chasm Fixed Anchors ---
      // Central Pier west face anchor (Blue -)
      {
        id: 'p5-anchor-b2',
        x: 1544,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: true,
        minX: 1544,
        maxX: 1544,
        vx: 0,
      },
      // East Kiln Cliff anchor (Red +)
      {
        id: 'p5-anchor-r3',
        x: 1916,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: true,
        minX: 1916,
        maxX: 1916,
        vx: 0,
      },
      // Middle Cliff loose blocks (Red + for Socket 2A, Blue - to carry across to Socket 2B!)
      {
        id: 'p5-m-blue',
        x: 1068,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: false,
        homeX: 1068,
        homeY: 512,
        minX: 1020,
        maxX: 1624,
        vx: 0,
      },
      {
        id: 'p5-m-red',
        x: 1152,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: false,
        homeX: 1152,
        homeY: 512,
        minX: 1020,
        maxX: 1260,
        vx: 0,
      },
    ];

    // Optional secret circuit linking West Secret Red Anchor with carried West Blue block
    const polarityCircuits = [
      {
        id: 'p5-bond-secret',
        label: 'West Chasm Relic',
        fromId: 'p5-w-blue',
        toId: 'p5-secret-anchor-r',
        required: false,
        active: false,
        revealsShardId: 'p5-s10',
      },
    ];

    // Sun-Glaze Shards positioned across each constructed bridge & high secret shelf
    const shards = [
      { id: 'p5-s1', x: 248, y: 420, bob: 0.0 },
      { id: 'p5-s2', x: 540, y: 492, bob: 0.7 },
      // Crossing Bridge 1!
      { id: 'p5-s3', x: 752, y: 502, bob: 1.4 },
      { id: 'p5-s4', x: 862, y: 502, bob: 2.0 },
      // Middle Cliff
      { id: 'p5-s5', x: 1110, y: 432, bob: 2.7 },
      // Crossing Bridge 2A!
      { id: 'p5-s6', x: 1422, y: 502, bob: 3.3 },
      // Central Pier apex
      { id: 'p5-s7', x: 1602, y: 446, bob: 4.0 },
      // Crossing Bridge 2B!
      { id: 'p5-s8', x: 1742, y: 502, bob: 4.6 },
      { id: 'p5-s9', x: 1836, y: 502, bob: 5.2 },
      // Secret golden relic revealed by bringing spare Blue (-) block to Upper Shelf!
      { id: 'p5-s10', x: 424, y: 342, bob: 5.8, isRelic: true, hidden: true, hiddenUntilSeal: 'p5-bond-secret' },
    ];

    const pots = [
      { id: 'p5-p1', x: 172, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'p5-p2', x: 1986, y: 560, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
    ];

    const checkpoints = [
      { id: 'p5-cp-west', x: 142, y: 560, lit: true, glow: 1 },
      { id: 'p5-cp-mid', x: 1036, y: 560, lit: false, glow: 0 },
      { id: 'p5-cp-east', x: 2046, y: 520, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'p5-tablet-bridge',
        x: 222,
        y: 560,
        tag: 'Clay Tablet · VII',
        title: 'Spanning the Void',
        body: 'The ancient chasm is too wide to leap. Notice the recessed brass socket on the cliff edge and the Blue (−) anchor waiting across the gap. Place the opposite Red (+) block into the socket to crystallize a solid polarity bridge!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'p5-tablet-twin',
        x: 1004,
        y: 560,
        tag: 'Master Bridge-Wright',
        title: 'The Twin-Span Chasm',
        body: 'First seat the Red (+) block into the edge socket to bridge over to the central pier. Then carry the spare Blue (−) block across (press E) and place it on the pier\'s east socket to link with the Red (+) anchor at the kiln gate!',
        prompt: 'Read Note',
      },
    ];

    const glyphs = [
      { id: 'p5-g-1', x: 602, y: 422, kind: 'connect', label: 'PLACE + TO BRIDGE', keys: ['E'] },
      { id: 'p5-g-2a', x: 1252, y: 422, kind: 'connect', label: '1 · PLACE +', keys: ['E'] },
      { id: 'p5-g-2b', x: 1612, y: 422, kind: 'connect', label: '2 · CARRY − HERE', keys: ['E'] },
    ];

    const sunbeams = [
      { x: 180, width: 145, skew: 118, alpha: 0.14 },
      { x: 780, width: 190, skew: 125, alpha: 0.16 },
      { x: 1500, width: 210, skew: 125, alpha: 0.16 },
      { x: 2180, width: 220, skew: 95, alpha: 0.24, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 540, y: 124, len: 162, color: '#b53f34' },
      { kind: 'banner', x: 1030, y: 124, len: 162, color: '#2b6da8' },
      { kind: 'banner', x: 1602, y: 124, len: 162, color: '#b53f34' },
      { kind: 'mosaic-panel', x: 1068, y: 248, w: 136, h: 102 },
      { kind: 'kiln-gate', x: 2200, y: 520 },
      { kind: 'amphora-cluster', x: 2096, y: 520 },
      { kind: 'amphora-cluster', x: 2304, y: 520 },
    ];

    const pillars = [320, 620, 1000, 1600, 1980, 2360];

    return {
      phaseIndex: 5,
      name: 'Level 1 · Phase 5',
      subtitle: 'Build the First Bridge',
      worldWidth: 2440,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2140, y: 360, w: 128, h: 162 },
      killY: 740,
      platforms,
      bridgeSockets,
      polarityBridges,
      polarityBlocks,
      polarityCircuits,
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
