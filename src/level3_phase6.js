(function () {
  window.CH = window.CH || {};

  // Level 3 – Polarity Bridge Workshop
  // Phase 6 – The Polarity Chamber (Level 3 Finale · Medium)
  //
  // Restores the Ancient Workshop Chamber by uniting ALL THREE polarity connections
  // (2 chasm bridges + 1 chamber power socket) AND BOTH independent sunlight collectors!
  // The Grand Chamber Gate opens ONLY when all 5 systems blaze together!
  //
  // Act I — West Bridge (Gap 1: x=580..870, 290px unjumpable):
  //   Seat Red (+) `l3p6-r1` into `l3p6-sock-1` (520, 512) facing Fixed Blue (-) anchor (884, 512)
  //   -> crystallizes Bridge 1 (316px)! (West Blue - decoy sparks and repels!)
  //
  // Act II — West Solar Core + Central Bridge 2 (Gap 2: x=1490..1780, 290px unjumpable):
  //   1. Rotate West Sun Mirror M1 (1090, 452) UP-RIGHT (25.5°..34.0°) under Oculus 1 (1090, 112)
  //      -> ignites West Solar Core Collector (1410, 260)!
  //      (Secret: Tilt M1 LEFT -31.5°..-26.5° -> hits West Relic Prism (710, 212) -> golden shard!)
  //   2. Seat Blue (-) `l3p6-b2` into `l3p6-sock-2` (1430, 512) facing Fixed Red (+) anchor (1794, 512)
  //      -> crystallizes Bridge 2 (316px)!
  //
  // Act III — East Core Socket 3 + East Solar Relay -> East Collector:
  //   1. Carry spare Red (+) `l3p6-r3-carry` across Bridge 2 into `l3p6-sock-3` (2060, 512)
  //      facing Fixed Blue (-) anchor (2124, 512) -> completes ALL 3 Polarity Connections!
  //   2. Hop up onto the one-way cedar deck (y=394) under Oculus 2 (1930, 112) to rotate
  //      East Mirror M2 (1930, 326) right (53.0°..61.0°) -> feeds East Relay M3 (2250, 466)!
  //   3. Rotate East Relay M3 (-14.0°..-4.0°) -> ignites East Solar Core Collector (2490, 250)!
  //
  // Once all 3 Polarity Connections + both Collectors are active, the Grand Chamber Gate opens!
  window.CH.createLevel3Phase6 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l3p6-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // West Cliff (entry + Bridge 1 socket)
      { id: 'l3p6-cliff-west', x: 36, y: 560, w: 544, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l3p6-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Central Workshop Isle (West Sun Mirror M1 + Bridge 2 socket + spare Red carry block)
      { id: 'l3p6-mid-cliff', x: 870, y: 560, w: 620, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l3p6-m1-plinth', x: 1020, y: 520, w: 140, h: 40, type: 'glazed', surface: 'stone' },

      // Framing sandstone baffles
      { id: 'l3p6-baffle-west', x: 1220, y: 120, w: 58, h: 120, type: 'obstacle', surface: 'stone' },
      { id: 'l3p6-baffle-east', x: 2130, y: 120, w: 62, h: 160, type: 'obstacle', surface: 'stone' },

      // East Restoration Chamber (open floor for Core Socket 3 + Relay M3 + elevated deck for M2!)
      { id: 'l3p6-east-cliff', x: 1780, y: 560, w: 1180, h: 300, type: 'stone', surface: 'stone' },
      // One-way cedar deck holding East Sun Mirror M2 above the wide-open carry floor!
      { id: 'l3p6-m2-step', x: 1806, y: 478, w: 86, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l3p6-m2-deck', x: 1852, y: 394, w: 158, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      // Glazed plinth beneath East Relay M3
      { id: 'l3p6-m3-plinth', x: 2180, y: 524, w: 140, h: 36, type: 'glazed', surface: 'stone' },

      // Ceremonial East Chamber Gate Dais & Lintel
      { id: 'l3p6-gate-dais', x: 2560, y: 520, w: 400, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l3p6-gate-lintel', x: 2576, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l3p6-wall-right', x: 2920, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    // Grand Chamber Door requires ALL 3 polarity sockets AND BOTH sunlight collectors!
    const doors = [
      {
        id: 'l3p6-chamber-door',
        x: 2583,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllSockets: ['l3p6-sock-1', 'l3p6-sock-2', 'l3p6-sock-3'],
        requiresAllIds: ['l3p6-col-west', 'l3p6-col-east'],
      },
    ];

    // 3 Polarity Connections: 2 chasm bridges + 1 East Core socket
    const bridgeSockets = [
      {
        id: 'l3p6-sock-1',
        x: 520,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'pos',
        anchorId: 'l3p6-anchor-b1',
        bridgeId: 'l3p6-bridge-1',
        lockedBlockId: null,
        repelActive: false,
      },
      {
        id: 'l3p6-sock-2',
        x: 1430,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'neg',
        anchorId: 'l3p6-anchor-r2',
        bridgeId: 'l3p6-bridge-2',
        lockedBlockId: null,
        repelActive: false,
      },
      {
        id: 'l3p6-sock-3',
        x: 2060,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'pos',
        anchorId: 'l3p6-anchor-b3',
        lockedBlockId: null,
        repelActive: false,
      },
    ];

    const polarityBridges = [
      {
        id: 'l3p6-bridge-1',
        x: 568,
        y: 556,
        w: 316,
        h: 22,
        fromPolarity: 'pos',
        toPolarity: 'neg',
        active: false,
        progress: 0,
        label: 'West Approach Bridge',
      },
      {
        id: 'l3p6-bridge-2',
        x: 1478,
        y: 556,
        w: 316,
        h: 22,
        fromPolarity: 'neg',
        toPolarity: 'pos',
        active: false,
        progress: 0,
        label: 'Central Chamber Bridge',
      },
    ];

    const polarityBlocks = [
      // --- West Cliff ---
      { id: 'l3p6-b-decoy', x: 256, y: 512, w: 48, h: 48, polarity: 'neg', fixed: false, homeX: 256, homeY: 512, minX: 140, maxX: 528, vx: 0 },
      { id: 'l3p6-r1', x: 382, y: 512, w: 48, h: 48, polarity: 'pos', fixed: false, homeX: 382, homeY: 512, minX: 140, maxX: 528, vx: 0 },

      // --- Central Isle ---
      { id: 'l3p6-anchor-b1', x: 884, y: 512, w: 48, h: 48, polarity: 'neg', fixed: true, minX: 884, maxX: 884, vx: 0 },
      // Loose Red (+) carry block -> ferry across Bridge 2 to East Core Socket 3!
      { id: 'l3p6-r3-carry', x: 1188, y: 512, w: 48, h: 48, polarity: 'pos', fixed: false, homeX: 1188, homeY: 512, minX: 944, maxX: 2068, vx: 0 },
      // Loose Blue (-) -> lock into Bridge 2 Socket!
      { id: 'l3p6-b2', x: 1304, y: 512, w: 48, h: 48, polarity: 'neg', fixed: false, homeX: 1304, homeY: 512, minX: 944, maxX: 1438, vx: 0 },

      // --- East Chamber ---
      { id: 'l3p6-anchor-r2', x: 1794, y: 512, w: 48, h: 48, polarity: 'pos', fixed: true, minX: 1794, maxX: 1794, vx: 0 },
      { id: 'l3p6-anchor-b3', x: 2124, y: 512, w: 48, h: 48, polarity: 'neg', fixed: true, minX: 2124, maxX: 2124, vx: 0 },
    ];

    // 3 Bronze Heliostat Mirrors feeding 2 independent Sunlight Collectors!
    const mirrors = [
      // West Solar Lane -> West Collector
      {
        id: 'l3p6-m1',
        label: 'West Sun Mirror M1',
        x: 1090,
        y: 452,
        pedestalBaseY: 520,
        radius: 42,
        angle: 0.78, // starts aiming too low — tilt UP to ~30° to hit West Collector!
        minAngle: -0.85,
        maxAngle: 1.05,
        receivesSunlight: true,
        sourceX: 1090,
        sourceY: 112,
        incomingDir: { x: 0.0, y: 1.0 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      // East Solar Lane -> East Relay M3 -> East Collector
      {
        id: 'l3p6-m2',
        label: 'East Deck Mirror M2',
        x: 1930,
        y: 326,
        pedestalBaseY: 394,
        radius: 42,
        angle: 0.24, // starts aiming high — tilt right to ~57° to hit Relay M3!
        minAngle: -0.85,
        maxAngle: 1.18,
        receivesSunlight: true,
        sourceX: 1930,
        sourceY: 112,
        incomingDir: { x: 0.0, y: 1.0 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l3p6-m3',
        label: 'East Relay M3',
        x: 2250,
        y: 466,
        pedestalBaseY: 524,
        radius: 42,
        angle: 0.34, // starts pointing low — tilt up to ~-9° to hit East Collector!
        minAngle: -0.85,
        maxAngle: 0.85,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        wasLit: false,
        rotatedAmount: 0,
      },
    ];

    // TWO Sunlight Collectors + 1 optional Secret Prism
    const receptors = [
      {
        id: 'l3p6-col-west',
        x: 1410,
        y: 260,
        radius: 44,
        kind: 'collector',
        label: 'West Solar Core',
        required: true,
        charge: 0,
        chargeTime: 1.25,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l3p6-chamber-door',
      },
      {
        id: 'l3p6-col-east',
        x: 2490,
        y: 250,
        radius: 44,
        kind: 'collector',
        label: 'East Solar Core',
        required: true,
        charge: 0,
        chargeTime: 1.25,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l3p6-chamber-door',
      },
      {
        id: 'l3p6-secret-prism',
        x: 710,
        y: 212,
        radius: 26,
        kind: 'secret',
        label: 'Chamber Relic Prism',
        required: false,
        charge: 0,
        chargeTime: 0.55,
        active: false,
        litThisFrame: false,
        revealsShardId: 'l3p6-s10',
      },
    ];

    // Conduits connecting ALL 5 chamber restoration systems into the Kiln Gate!
    const conduits = [
      {
        id: 'l3p6-cond-s1',
        triggerId: 'l3p6-sock-1',
        points: [
          { x: 884, y: 560 },
          { x: 884, y: 604 },
          { x: 2780, y: 604 },
          { x: 2780, y: 460 },
        ],
      },
      {
        id: 'l3p6-cond-s2',
        triggerId: 'l3p6-sock-2',
        points: [
          { x: 1794, y: 560 },
          { x: 1794, y: 586 },
          { x: 2766, y: 586 },
          { x: 2766, y: 454 },
        ],
      },
      {
        id: 'l3p6-cond-s3',
        triggerId: 'l3p6-sock-3',
        points: [
          { x: 2148, y: 512 },
          { x: 2148, y: 444 },
          { x: 2766, y: 444 },
        ],
      },
      {
        id: 'l3p6-cond-cw',
        triggerId: 'l3p6-col-west',
        points: [
          { x: 1410, y: 212 },
          { x: 1410, y: 158 },
          { x: 2780, y: 158 },
          { x: 2780, y: 268 },
        ],
      },
      {
        id: 'l3p6-cond-ce',
        triggerId: 'l3p6-col-east',
        points: [
          { x: 2490, y: 204 },
          { x: 2490, y: 174 },
          { x: 2766, y: 174 },
          { x: 2766, y: 268 },
        ],
      },
    ];

    const shards = [
      { id: 'l3p6-s1', x: 204, y: 514, bob: 0.0 },
      { id: 'l3p6-s2', x: 668, y: 502, bob: 0.6 },
      { id: 'l3p6-s3', x: 778, y: 502, bob: 1.2 },
      { id: 'l3p6-s4', x: 1090, y: 382, bob: 1.8 },
      { id: 'l3p6-s5', x: 1580, y: 502, bob: 2.4 },
      { id: 'l3p6-s6', x: 1690, y: 502, bob: 3.0 },
      { id: 'l3p6-s7', x: 1930, y: 268, bob: 3.6 },
      { id: 'l3p6-s8', x: 2250, y: 404, bob: 4.2 },
      { id: 'l3p6-s9', x: 2440, y: 514, bob: 4.8 },
      // Secret golden relic floating above Bridge 1 when West Mirror M1 hits the Prism!
      { id: 'l3p6-s10', x: 726, y: 356, bob: 5.5, isRelic: true, hidden: true, hiddenUntilSeal: 'l3p6-secret-prism' },
    ];

    const pots = [
      { id: 'l3p6-p1', x: 172, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l3p6-p2', x: 966, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l3p6-p3', x: 2400, y: 560, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
    ];

    const checkpoints = [
      { id: 'l3p6-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l3p6-cp-mid', x: 944, y: 560, lit: false, glow: 0 },
      { id: 'l3p6-cp-east', x: 1852, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l3p6-tablet-1',
        x: 200,
        y: 560,
        tag: 'Chamber Log · VI',
        title: 'The Polarity Chamber',
        body: 'To restore the ancient workshop chamber, ignite ALL FIVE systems: three opposite-polarity connections (two chasm bridges + the east core socket) and both Solar Core collectors. Carry the spare Red (+) block across Bridge 2 for the final socket!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l3p6-tablet-2',
        x: 2006,
        y: 560,
        tag: 'Master Restoration Seal',
        title: 'Light & Charge United',
        body: 'Seat the carried Red (+) block in the brass floor socket beside the Blue (−) anchor, then climb the cedar deck to route Oculus 2 through Mirrors M2 → M3 into the East Solar Core!',
        prompt: 'Read Seal',
      },
    ];

    const glyphs = [
      { id: 'l3p6-g-s1', x: 520, y: 422, kind: 'connect', label: '1 · BRIDGE (+)', keys: ['E'] },
      { id: 'l3p6-g-m1', x: 1090, y: 356, kind: 'mirror', label: '2 · WEST CORE', keys: ['E', '← / →'] },
      { id: 'l3p6-g-s2', x: 1430, y: 422, kind: 'connect', label: '3 · BRIDGE (−)', keys: ['E'] },
      { id: 'l3p6-g-s3', x: 2060, y: 422, kind: 'connect', label: '4 · CORE (+)', keys: ['E'] },
      { id: 'l3p6-g-m2', x: 1930, y: 230, kind: 'mirror', label: '5 · M2 → M3', keys: ['E', '→'] },
      { id: 'l3p6-g-m3', x: 2250, y: 374, kind: 'mirror', label: 'EAST CORE', keys: ['E', '← / →'] },
    ];

    const sunbeams = [
      { x: 180, width: 132, skew: 112, alpha: 0.12 },
      { x: 2740, width: 250, skew: 98, alpha: 0.27, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 460, y: 124, len: 160, color: '#b53f34' },
      { kind: 'banner', x: 1340, y: 124, len: 164, color: '#2b6da8' },
      { kind: 'mosaic-panel', x: 1580, y: 248, w: 138, h: 102 },
      { kind: 'banner', x: 2420, y: 124, len: 158, color: '#b57b31' },
      { kind: 'kiln-gate', x: 2780, y: 520 },
      { kind: 'amphora-cluster', x: 2678, y: 520 },
      { kind: 'amphora-cluster', x: 2882, y: 520 },
    ];

    const pillars = [310, 620, 1280, 1800, 2320, 2890];

    return {
      levelIndex: 3,
      phaseIndex: 6,
      hudSealMode: 'sockets',
      wideMirrorLook: true,
      name: 'Level 3 · Phase 6',
      subtitle: 'The Polarity Chamber',
      worldWidth: 2960,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2720, y: 360, w: 128, h: 162 },
      killY: 740,
      oculusXs: [1090, 1930],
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
