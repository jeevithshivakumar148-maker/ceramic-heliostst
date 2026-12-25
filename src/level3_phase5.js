(function () {
  window.CH = window.CH || {};

  // Level 3 – Polarity Bridge Workshop
  // Phase 5 – Bridge and Sunlight (Medium)
  //
  // Combines Polarity Bridge Construction + Elevated Heliostat Mirror + Sunlight Collector!
  //   1. Lower Polarity Bridge 1 (Gap 1: x=620..900, 280px unjumpable):
  //      West Cliff Socket 1 (560, 512, expects pos) <-> Fixed Blue (-) Anchor (914, 512)
  //      Place Red (+) (ignore Blue - decoy!) -> builds Lower Bridge 1 (306px)!
  //   2. High Sky-Bridge 2 (Gap 2: x=1160..1440, y=396, 280px unjumpable):
  //      Carry Blue (-) up the cedar scaffolding onto the Upper West Tower (y=396)
  //      and seat it into Upper Socket 2 (1100, 348, expects neg) facing the
  //      Elevated Mirror Platform's Fixed Red (+) Anchor (1454, 348) -> builds High Sky-Bridge 2 (306px)!
  //   3. Elevated Heliostat Mirror (1640, 326, dais y=396):
  //      Cross High Sky-Bridge 2 to reach the Elevated Mirror beneath the Roof Oculus (1640, 112).
  //      Rotate right (47.0°–53.5°) past the hanging stone baffle -> hits Sunlight Collector (2140, 412)!
  //      (Secret: Rotate left -39.5°..-34.5° -> hits Tower Relic Prism (1240, 206) -> golden shard!)
  //   4. Charging the Collector ignites the conduits and slides open the Sanctuary Exit Gate!
  window.CH.createLevel3Phase5 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l3p5-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // West Cliff (entry + Lower Bridge 1 Socket)
      { id: 'l3p5-cliff-west', x: 36, y: 560, w: 584, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l3p5-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Central Tower Cliff (supports Lower Anchor + climb up to High Sky-Bridge 2!)
      { id: 'l3p5-mid-base', x: 900, y: 560, w: 300, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l3p5-climb-1', x: 922, y: 478, w: 102, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      // Elevated Launch Deck holding Upper Socket 2!
      { id: 'l3p5-mid-upper', x: 1018, y: 396, w: 142, h: 164, type: 'glazed', surface: 'stone' },

      // Elevated Mirror Tower (reached ONLY by crossing High Sky-Bridge 2!)
      { id: 'l3p5-mirror-tower', x: 1440, y: 396, w: 332, h: 464, type: 'glazed', surface: 'stone' },
      // Lower floor beneath East collector & gate
      { id: 'l3p5-floor-east', x: 1772, y: 560, w: 808, h: 300, type: 'stone', surface: 'stone' },
      // Comfy descent step rack from Mirror Tower down to East Hall
      { id: 'l3p5-east-step', x: 1784, y: 478, w: 98, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // Hanging sandstone baffle framing the sunlight reflection window
      { id: 'l3p5-baffle-high', x: 1840, y: 120, w: 60, h: 136, type: 'obstacle', surface: 'stone' },

      // Ceremonial East Exit Dais & Sealed Gate Lintel
      { id: 'l3p5-gate-dais', x: 2210, y: 520, w: 370, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l3p5-gate-lintel', x: 2240, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l3p5-wall-right', x: 2540, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    // Heavy stone-and-bronze gate unlocked by charging the Sunlight Collector!
    const doors = [
      {
        id: 'l3p5-sun-door',
        x: 2247,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        triggerId: 'l3p5-collector',
      },
    ];

    const bridgeSockets = [
      {
        id: 'l3p5-sock-1',
        x: 560,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'pos',
        anchorId: 'l3p5-anchor-b1',
        bridgeId: 'l3p5-bridge-1',
        lockedBlockId: null,
        repelActive: false,
      },
      {
        id: 'l3p5-sock-2',
        x: 1100,
        y: 348,
        w: 48,
        h: 48,
        expectedPolarity: 'neg',
        anchorId: 'l3p5-anchor-r2',
        bridgeId: 'l3p5-bridge-2',
        lockedBlockId: null,
        repelActive: false,
      },
    ];

    const polarityBridges = [
      {
        id: 'l3p5-bridge-1',
        x: 608,
        y: 556,
        w: 306,
        h: 22,
        fromPolarity: 'pos',
        toPolarity: 'neg',
        active: false,
        progress: 0,
        label: 'Lower Approach Span',
      },
      {
        id: 'l3p5-bridge-2',
        x: 1148,
        y: 392,
        w: 306,
        h: 22,
        fromPolarity: 'neg',
        toPolarity: 'pos',
        active: false,
        progress: 0,
        label: 'High Mirror Sky-Span',
      },
    ];

    const polarityBlocks = [
      // --- West Cliff ---
      { id: 'l3p5-b1-decoy', x: 268, y: 512, w: 48, h: 48, polarity: 'neg', fixed: false, homeX: 268, homeY: 512, minX: 140, maxX: 568, vx: 0 },
      { id: 'l3p5-r1', x: 400, y: 512, w: 48, h: 48, polarity: 'pos', fixed: false, homeX: 400, homeY: 512, minX: 140, maxX: 568, vx: 0 },

      // --- Central Tower ---
      { id: 'l3p5-anchor-b1', x: 914, y: 512, w: 48, h: 48, polarity: 'neg', fixed: true, minX: 914, maxX: 914, vx: 0 },
      // Loose Blue (-) to carry UP the cedar rack to Upper Socket 2!
      { id: 'l3p5-b2-high', x: 1036, y: 512, w: 48, h: 48, polarity: 'neg', fixed: false, homeX: 1036, homeY: 512, minX: 970, maxX: 1108, vx: 0 },

      // --- Elevated Mirror Tower ---
      { id: 'l3p5-anchor-r2', x: 1454, y: 348, w: 48, h: 48, polarity: 'pos', fixed: true, minX: 1454, maxX: 1454, vx: 0 },
    ];

    // Elevated Heliostat Mirror beneath the Roof Oculus!
    const mirrors = [
      {
        id: 'l3p5-m1',
        label: 'Elevated Sun Mirror',
        x: 1640,
        y: 326,
        pedestalBaseY: 396,
        radius: 44,
        angle: 0.2, // starts tilted toward ceiling — rotate right to ~50° to hit Collector!
        minAngle: -0.95,
        maxAngle: 1.15,
        receivesSunlight: true,
        sourceX: 1640,
        sourceY: 112,
        incomingDir: { x: 0.0, y: 1.0 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l3p5-collector',
        x: 2140,
        y: 412,
        radius: 46,
        kind: 'collector',
        label: 'Bridge Hall Collector',
        required: true,
        charge: 0,
        chargeTime: 1.35,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l3p5-sun-door',
      },
      {
        id: 'l3p5-secret-prism',
        x: 1240,
        y: 206,
        radius: 26,
        kind: 'secret',
        label: 'Sky-Span Relic Prism',
        required: false,
        charge: 0,
        chargeTime: 0.55,
        active: false,
        litThisFrame: false,
        revealsShardId: 'l3p5-s10',
      },
    ];

    const conduits = [
      {
        id: 'l3p5-cond-main',
        triggerId: 'l3p5-collector',
        points: [
          { x: 2140, y: 460 },
          { x: 2140, y: 500 },
          { x: 2210, y: 500 },
          { x: 2210, y: 444 },
          { x: 2410, y: 444 },
        ],
      },
      {
        id: 'l3p5-cond-top',
        triggerId: 'l3p5-collector',
        points: [
          { x: 2140, y: 364 },
          { x: 2140, y: 170 },
          { x: 2410, y: 170 },
          { x: 2410, y: 268 },
        ],
      },
    ];

    const shards = [
      { id: 'l3p5-s1', x: 210, y: 514, bob: 0.0 },
      { id: 'l3p5-s2', x: 706, y: 502, bob: 0.6 },
      { id: 'l3p5-s3', x: 814, y: 502, bob: 1.2 },
      { id: 'l3p5-s4', x: 966, y: 422, bob: 1.8 },
      { id: 'l3p5-s5', x: 1244, y: 338, bob: 2.4 },
      { id: 'l3p5-s6', x: 1352, y: 338, bob: 3.0 },
      { id: 'l3p5-s7', x: 1554, y: 342, bob: 3.6 },
      { id: 'l3p5-s8', x: 1834, y: 422, bob: 4.2 },
      { id: 'l3p5-s9', x: 2046, y: 514, bob: 4.8 },
      // Secret golden relic appearing above High Sky-Bridge 2 when Prism ignites!
      { id: 'l3p5-s10', x: 1298, y: 274, bob: 5.5, isRelic: true, hidden: true, hiddenUntilSeal: 'l3p5-secret-prism' },
    ];

    const pots = [
      { id: 'l3p5-p1', x: 172, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l3p5-p2', x: 1732, y: 396, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 396 },
      { id: 'l3p5-p3', x: 1964, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
    ];

    const checkpoints = [
      { id: 'l3p5-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l3p5-cp-mid', x: 992, y: 560, lit: false, glow: 0 },
      { id: 'l3p5-cp-tower', x: 1524, y: 396, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l3p5-tablet-1',
        x: 202,
        y: 560,
        tag: 'Workshop Log · V',
        title: 'Bridge to the Sun',
        body: 'The elevated heliostat rests far above the floor on the east tower. Build the lower bridge first, then carry the Blue (−) block up the wooden steps to forge the High Sky-Bridge straight to the sun mirror!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l3p5-tablet-2',
        x: 1574,
        y: 396,
        tag: 'Solar Architect',
        title: 'Aim for the Hall Core',
        body: 'From atop this tower, tilt the bronze heliostat rightward until its noon beam sweeps past the hanging sandstone baffle and spins the Bridge Hall Collector to life.',
        prompt: 'Read Note',
      },
    ];

    const glyphs = [
      { id: 'l3p5-g-1', x: 560, y: 422, kind: 'connect', label: '1 · LOWER BRIDGE (+)', keys: ['E'] },
      { id: 'l3p5-g-2', x: 1100, y: 268, kind: 'connect', label: '2 · SKY-BRIDGE (−)', keys: ['E'] },
      { id: 'l3p5-g-m1', x: 1640, y: 230, kind: 'mirror', label: '3 · AIM COLLECTOR', keys: ['E', '→'] },
      { id: 'l3p5-g-col', x: 2140, y: 320, kind: 'target', label: 'COLLECTOR', keys: [] },
    ];

    const sunbeams = [
      { x: 180, width: 132, skew: 112, alpha: 0.13 },
      { x: 760, width: 180, skew: 120, alpha: 0.12 },
      { x: 2380, width: 220, skew: 94, alpha: 0.24, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 472, y: 124, len: 160, color: '#2b8a88' },
      { kind: 'banner', x: 1080, y: 124, len: 156, color: '#2b6da8' },
      { kind: 'mosaic-panel', x: 1940, y: 238, w: 138, h: 100 },
      { kind: 'kiln-gate', x: 2410, y: 520 },
      { kind: 'amphora-cluster', x: 2308, y: 520 },
      { kind: 'amphora-cluster', x: 2510, y: 520 },
    ];

    const pillars = [310, 620, 1180, 1780, 2220, 2560];

    return {
      levelIndex: 3,
      phaseIndex: 5,
      hudSealMode: 'sockets',
      wideMirrorLook: true,
      name: 'Level 3 · Phase 5',
      subtitle: 'Bridge and Sunlight',
      worldWidth: 2580,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2350, y: 360, w: 128, h: 162 },
      killY: 740,
      oculusX: 1640,
      platforms,
      doors,
      bridgeSockets,
      polarityBridges,
      polarityBlocks,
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
