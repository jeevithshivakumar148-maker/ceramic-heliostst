(function () {
  window.CH = window.CH || {};

  // Level 3 – Polarity Bridge Workshop
  // Phase 1 – Positive Block Control (Medium)
  //
  // The player must push, separate (mindful of + vs + repulsion!), carry, and lock
  // THREE Red Positive (+) blocks into designated brass sockets across the workshop:
  //   1. Socket 1 (West Bridge Edge, x=620, y=512) -> faces Fixed Blue (-) anchor (984, 512)
  //      and crystallizes Bridge 1 (316px wide!) across the workshop chasm!
  //   2. Socket 2 (Elevated Drying Deck, x=1234, y=414) -> carry a Red (+) block up onto
  //      the cedar deck (y=462) and seat it in the positive socket!
  //   3. Socket 3 (Gate Anchor Pad, x=1808, y=512) -> push/carry the third Red (+) block
  //      east across the floor to lock beside the Fixed Blue (-) anchor (1872, 512)!
  //   All three required sockets power glowing conduits converging into the Workshop Gate.
  //
  //   Bonus Secret:
  //      Carry the spare Red (+) block on the West Cliff up onto the West Upper Shelf
  //      (y=382) into the optional Secret Positive Socket to reveal a golden Relic Shard!
  window.CH.createLevel3Phase1 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l3p1-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // West Cliff (entry, spare block, & Socket 1 bridge edge)
      { id: 'l3p1-cliff-west', x: 36, y: 560, w: 644, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l3p1-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Optional West Secret Shelf holding Bonus Positive Pad
      { id: 'l3p1-west-rack', x: 164, y: 468, w: 122, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l3p1-west-shelf', x: 320, y: 382, w: 214, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // Central & East Polarity Workshop Floor (wide smooth track for multi-block pushing!)
      { id: 'l3p1-floor-main', x: 970, y: 560, w: 1470, h: 300, type: 'stone', surface: 'stone' },

      // Elevated cedar drying platform holding Socket 2 (jump step = 98px — comfortably reachable!)
      { id: 'l3p1-shelf-mid', x: 1170, y: 462, w: 184, h: 22, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      // Extra gentle step rack beside shelf so carrying a block feels silky smooth
      { id: 'l3p1-shelf-step', x: 1054, y: 500, w: 96, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // Small glazed track inlay signaling the push corridor toward Socket 3
      { id: 'l3p1-track-inlay', x: 1380, y: 554, w: 486, h: 8, type: 'glazed', surface: 'stone' },

      // Raised Ceremonial Gate Dais & Sealed Workshop Exit Gate
      { id: 'l3p1-gate-dais', x: 1960, y: 520, w: 480, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l3p1-gate-lintel', x: 1986, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l3p1-wall-right', x: 2400, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    // Heavy stone-and-bronze gate opening ONLY once all 3 designated Positive (+) sockets lock!
    const doors = [
      {
        id: 'l3p1-workshop-door',
        x: 1993,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllSockets: ['l3p1-sock-1', 'l3p1-sock-2', 'l3p1-sock-3'],
      },
    ];

    // Designated Positive (+) Brass Sockets (+1 optional Secret Shelf Socket)
    const bridgeSockets = [
      {
        id: 'l3p1-sock-1',
        x: 620,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'pos',
        anchorId: 'l3p1-anchor-b1',
        bridgeId: 'l3p1-bridge-1',
        lockedBlockId: null,
        repelActive: false,
      },
      {
        id: 'l3p1-sock-2',
        x: 1238,
        y: 414,
        w: 48,
        h: 48,
        expectedPolarity: 'pos',
        lockedBlockId: null,
        repelActive: false,
      },
      {
        id: 'l3p1-sock-3',
        x: 1808,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'pos',
        anchorId: 'l3p1-anchor-b2',
        lockedBlockId: null,
        repelActive: false,
      },
      {
        id: 'l3p1-sock-secret',
        x: 462,
        y: 334,
        w: 48,
        h: 48,
        expectedPolarity: 'pos',
        optional: true,
        revealsShardId: 'l3p1-s10',
        lockedBlockId: null,
        repelActive: false,
      },
    ];

    // Crystallized polarity bridge spanning the West Chasm once Socket 1 locks!
    const polarityBridges = [
      {
        id: 'l3p1-bridge-1',
        x: 668,
        y: 556,
        w: 316,
        h: 22,
        fromPolarity: 'pos',
        toPolarity: 'neg',
        active: false,
        progress: 0,
        label: 'Positive Workshop Bridge',
      },
    ];

    // Multiple pushable/carryable Red Positive (+) blocks + Fixed Blue (-) anchors!
    const polarityBlocks = [
      // Far anchor for Bridge 1
      {
        id: 'l3p1-anchor-b1',
        x: 984,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: true,
        minX: 984,
        maxX: 984,
        vx: 0,
      },
      // West Cliff loose Red (+) #1 (push straight into Socket 1!)
      {
        id: 'l3p1-r1',
        x: 344,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: false,
        homeX: 344,
        homeY: 512,
        minX: 140,
        maxX: 628,
        vx: 0,
      },
      // West Cliff spare Red (+) block (optional secret shelf OR backup!)
      {
        id: 'l3p1-r-secret',
        x: 220,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: false,
        homeX: 220,
        homeY: 512,
        minX: 140,
        maxX: 628,
        vx: 0,
      },

      // Main Workshop Floor — TWO loose Red (+) blocks (repel each other when pushed together!)
      {
        id: 'l3p1-r2',
        x: 1126,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: false,
        homeX: 1126,
        homeY: 512,
        minX: 1044,
        maxX: 1816,
        vx: 0,
      },
      {
        id: 'l3p1-r3',
        x: 1384,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: false,
        homeX: 1384,
        homeY: 512,
        minX: 1044,
        maxX: 1816,
        vx: 0,
      },

      // Fixed Blue (-) anchor right beside Gate Socket 3 for crisp + <-> - link spark!
      {
        id: 'l3p1-anchor-b2',
        x: 1872,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: true,
        minX: 1872,
        maxX: 1872,
        vx: 0,
      },
    ];

    // Glowing conduits visually connecting each designated Positive Socket -> Workshop Gate!
    const conduits = [
      {
        id: 'l3p1-cond-1',
        triggerId: 'l3p1-sock-1',
        points: [
          { x: 984, y: 560 },
          { x: 984, y: 594 },
          { x: 2210, y: 594 },
          { x: 2210, y: 460 },
        ],
      },
      {
        id: 'l3p1-cond-2',
        triggerId: 'l3p1-sock-2',
        points: [
          { x: 1262, y: 462 },
          { x: 1262, y: 206 },
          { x: 2210, y: 206 },
          { x: 2210, y: 270 },
        ],
      },
      {
        id: 'l3p1-cond-3',
        triggerId: 'l3p1-sock-3',
        points: [
          { x: 1896, y: 512 },
          { x: 1896, y: 454 },
          { x: 2210, y: 454 },
        ],
      },
    ];

    const shards = [
      { id: 'l3p1-s1', x: 224, y: 420, bob: 0.0 },
      { id: 'l3p1-s2', x: 520, y: 500, bob: 0.6 },
      { id: 'l3p1-s3', x: 774, y: 502, bob: 1.2 },
      { id: 'l3p1-s4', x: 882, y: 502, bob: 1.8 },
      { id: 'l3p1-s5', x: 1102, y: 446, bob: 2.4 },
      { id: 'l3p1-s6', x: 1326, y: 404, bob: 3.0 },
      { id: 'l3p1-s7', x: 1524, y: 508, bob: 3.6 },
      { id: 'l3p1-s8', x: 1664, y: 508, bob: 4.2 },
      { id: 'l3p1-s9', x: 1936, y: 508, bob: 4.8 },
      // Secret golden relic revealed by seating the spare Red (+) block on the West Upper Shelf!
      { id: 'l3p1-s10', x: 382, y: 332, bob: 5.5, isRelic: true, hidden: true, hiddenUntilSeal: 'l3p1-sock-secret' },
    ];

    const pots = [
      { id: 'l3p1-p1', x: 170, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l3p1-p2', x: 2074, y: 520, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l3p1-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l3p1-cp-mid', x: 1036, y: 560, lit: false, glow: 0 },
      { id: 'l3p1-cp-east', x: 1936, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l3p1-tablet-1',
        x: 288,
        y: 560,
        tag: 'Workshop Log · I',
        title: 'Positive Block Control',
        body: 'In the Polarity Bridge Workshop, three designated Red (+) brass sockets unlock the eastern kiln gate. Push the first Red (+) block into the cliff socket to crystallize a bridge across the gap!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l3p1-tablet-2',
        x: 1084,
        y: 560,
        tag: 'Masonry Note',
        title: 'Mind the Repulsion',
        body: 'Two loose Red (+) blocks rest on the main floor — shove them too close and they will push apart! Press E to lift one onto the upper drying deck socket, and slide the other east into the gate socket.',
        prompt: 'Read Note',
      },
    ];

    const glyphs = [
      { id: 'l3p1-g-1', x: 620, y: 422, kind: 'connect', label: '1 · PUSH + INTO SOCKET', keys: ['→'] },
      { id: 'l3p1-g-2', x: 1262, y: 342, kind: 'connect', label: '2 · LIFT + TO DECK', keys: ['E'] },
      { id: 'l3p1-g-3', x: 1808, y: 422, kind: 'connect', label: '3 · SEAT + AT GATE', keys: ['E / →'] },
    ];

    const sunbeams = [
      { x: 180, width: 140, skew: 112, alpha: 0.14 },
      { x: 820, width: 190, skew: 124, alpha: 0.15 },
      { x: 1480, width: 190, skew: 124, alpha: 0.13 },
      { x: 2170, width: 230, skew: 94, alpha: 0.24, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 472, y: 124, len: 160, color: '#b53f34' },
      { kind: 'banner', x: 1262, y: 124, len: 164, color: '#b53f34' },
      { kind: 'mosaic-panel', x: 1520, y: 244, w: 138, h: 100 },
      { kind: 'banner', x: 1860, y: 124, len: 160, color: '#2b6da8' },
      { kind: 'kiln-gate', x: 2210, y: 520 },
      { kind: 'amphora-cluster', x: 2108, y: 520 },
      { kind: 'amphora-cluster', x: 2314, y: 520 },
    ];

    const pillars = [320, 640, 1020, 1490, 1960, 2360];

    return {
      levelIndex: 3,
      phaseIndex: 1,
      hudSealMode: 'sockets',
      name: 'Level 3 · Phase 1',
      subtitle: 'Positive Block Control',
      worldWidth: 2440,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2150, y: 360, w: 128, h: 162 },
      killY: 740,
      platforms,
      doors,
      bridgeSockets,
      polarityBridges,
      polarityBlocks,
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
