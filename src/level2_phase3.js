(function () {
  window.CH = window.CH || {};

  // Level 2 – Mirror Alignment Chambers
  // Phase 3 – Twin Collectors (Easy–Medium)
  //
  // TWO completely separate sunlight reflection paths pour from TWO roof oculi into
  // symmetrical Twin Solar Collectors divided by a central sandstone spine!
  // BOTH collectors must reach 100% charge to unseal the grand sanctuary Exit Door!
  //
  // Exact verified geometry:
  //   PATH A — West Wing (fires RIGHTWARD):
  //     Roof Oculus A (420, 112) -> Mirror A1 (420, 326) -> bounces RIGHT under stone-west-hang
  //     (590..654, 120..316) -> Relay Mirror A2 (770, 466) -> bounces UP-RIGHT onto
  //     Twin Collector West (1090, 248)!
  //     (Bonus Secret: tilt A1 leftward -36.5°..-30.5° -> hits West Relic Prism at (190, 212)!)
  //
  //   PATH B — East Wing (fires LEFTWARD — reverse reflection!):
  //     Roof Oculus B (1940, 112) -> Mirror B1 (1940, vertical rail 268..444, starts blocked HIGH at y=286!)
  //     Lower B1 to y ≈ 412 & tilt LEFT (-54°..-45.5°) -> bounces LEFT under stone-east-hang
  //     (1696..1760, 120..364) -> Relay Mirror B2 (1600, 466) -> bounces UP-LEFT (9°..14.5°) onto
  //     Twin Collector East (1310, 248)!
  window.CH.createLevel2Phase3 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l2p3-wall-left', x: -120, y: -120, w: 156, h: 960, type: 'wall', surface: 'stone' },

      // Continuous main gallery floor underneath the two sunlit wings
      { id: 'l2p3-floor-main', x: 36, y: 560, w: 2560, h: 280, type: 'stone', surface: 'stone' },
      { id: 'l2p3-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // West Secret Upper Alcove under the Relic Prism
      { id: 'l2p3-west-rack', x: 144, y: 468, w: 112, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l2p3-west-alcove', x: 108, y: 374, w: 126, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // West Wing Dais supporting Mirror A1
      { id: 'l2p3-a1-step', x: 266, y: 478, w: 84, h: 82, type: 'stone', surface: 'stone' },
      { id: 'l2p3-a1-dais', x: 330, y: 394, w: 180, h: 166, type: 'glazed', surface: 'stone' },
      { id: 'l2p3-a1-return', x: 522, y: 478, w: 88, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // Glazed plinths for Relay Mirrors A2 and B2
      { id: 'l2p3-a2-plinth', x: 696, y: 524, w: 148, h: 36, type: 'glazed', surface: 'stone' },
      { id: 'l2p3-b2-plinth', x: 1526, y: 524, w: 148, h: 36, type: 'glazed', surface: 'stone' },

      // --- Three Carved Sandstone Light-Blocking Obstacles ---
      // 1. West framing baffle
      { id: 'l2p3-stone-west', x: 590, y: 120, w: 64, h: 196, type: 'obstacle', surface: 'stone' },
      // 2. Central sandstone spine separating West & East Twin Collector wings
      { id: 'l2p3-spine-center', x: 1174, y: 120, w: 52, h: 276, type: 'obstacle', surface: 'stone' },
      // 3. East hanging monolith forcing Mirror B1 to slide DOWN before bouncing left!
      { id: 'l2p3-stone-east', x: 1696, y: 120, w: 64, h: 244, type: 'obstacle', surface: 'stone' },

      // Raised Central Tribute Terrace directly under the Twin Collectors
      { id: 'l2p3-center-dais', x: 1030, y: 528, w: 340, h: 32, type: 'glazed', surface: 'stone' },

      // East Sanctuary Exit Dais & Sealed Gate Lintel (opens only when BOTH Collectors burn!)
      { id: 'l2p3-gate-dais', x: 2140, y: 520, w: 456, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l2p3-gate-lintel', x: 2170, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l2p3-wall-right', x: 2556, y: -120, w: 160, h: 960, type: 'wall', surface: 'stone' },
    ];

    // Heavy stone-and-bronze sanctuary gate requiring BOTH Twin Collectors to ignite!
    const doors = [
      {
        id: 'l2p3-twin-door',
        x: 2177,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l2p3-col-west', 'l2p3-col-east'],
      },
    ];

    // Four adjustable mirrors forming TWO independent sunlight reflection paths!
    const mirrors = [
      // PATH A (West Wing — fires RIGHT)
      {
        id: 'l2p3-a1',
        label: 'West Mirror A1',
        x: 420,
        y: 326,
        pedestalBaseY: 394,
        radius: 42,
        angle: 0.22,
        minAngle: -0.95,
        maxAngle: 1.15,
        receivesSunlight: true,
        sourceX: 420,
        sourceY: 112,
        incomingDir: { x: 0.0, y: 1.0 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l2p3-a2',
        label: 'West Relay A2',
        x: 770,
        y: 466,
        pedestalBaseY: 524,
        radius: 42,
        angle: 0.34,
        minAngle: -0.85,
        maxAngle: 0.85,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        wasLit: false,
        rotatedAmount: 0,
      },

      // PATH B (East Wing — Lift Mirror B1 bounces LEFT into Relay B2!)
      {
        id: 'l2p3-b1',
        label: 'East Lift Mirror B1',
        x: 1940,
        y: 286, // Starts HIGH -> blocked by stone-east! Slide DOWN with W/S to clear!
        pedestalBaseY: 560,
        railMinY: 268,
        railMaxY: 444,
        radius: 42,
        angle: -0.88, // ~-50.4° aimed straight at the hanging east monolith!
        minAngle: -1.15,
        maxAngle: 0.65,
        receivesSunlight: true,
        sourceX: 1940,
        sourceY: 112,
        incomingDir: { x: 0.0, y: 1.0 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l2p3-b2',
        label: 'East Relay B2',
        x: 1600,
        y: 466,
        pedestalBaseY: 524,
        radius: 42,
        angle: -0.26,
        minAngle: -0.85,
        maxAngle: 0.85,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        wasLit: false,
        rotatedAmount: 0,
      },
    ];

    // Symmetrical Twin Solar Collectors + optional West Relic Prism
    const receptors = [
      {
        id: 'l2p3-col-west',
        x: 1090,
        y: 248,
        radius: 44,
        kind: 'collector',
        label: 'West Twin Collector',
        required: true,
        charge: 0,
        chargeTime: 1.25,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l2p3-twin-door',
      },
      {
        id: 'l2p3-col-east',
        x: 1310,
        y: 248,
        radius: 44,
        kind: 'collector',
        label: 'East Twin Collector',
        required: true,
        charge: 0,
        chargeTime: 1.25,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l2p3-twin-door',
      },
      {
        id: 'l2p3-secret-prism',
        x: 190,
        y: 212,
        radius: 26,
        kind: 'secret',
        label: 'West Relic Prism',
        required: false,
        charge: 0,
        chargeTime: 0.55,
        active: false,
        litThisFrame: false,
        revealsShardId: 'l2p3-s10',
      },
    ];

    // Separate copper conduits from each Twin Collector converging toward the Exit Gate!
    const conduits = [
      {
        id: 'l2p3-cond-west',
        triggerId: 'l2p3-col-west',
        points: [
          { x: 1090, y: 296 },
          { x: 1090, y: 492 },
          { x: 1200, y: 492 },
          { x: 1200, y: 500 },
          { x: 2140, y: 500 },
          { x: 2140, y: 444 },
          { x: 2380, y: 444 },
        ],
      },
      {
        id: 'l2p3-cond-east',
        triggerId: 'l2p3-col-east',
        points: [
          { x: 1310, y: 202 },
          { x: 1310, y: 158 },
          { x: 2380, y: 158 },
          { x: 2380, y: 268 },
        ],
      },
    ];

    const shards = [
      { id: 'l2p3-s1', x: 212, y: 514, bob: 0.0 },
      { id: 'l2p3-s2', x: 482, y: 344, bob: 0.6 },
      { id: 'l2p3-s3', x: 770, y: 404, bob: 1.2 },
      { id: 'l2p3-s4', x: 938, y: 514, bob: 1.8 },
      { id: 'l2p3-s5', x: 1140, y: 472, bob: 2.4 },
      { id: 'l2p3-s6', x: 1260, y: 472, bob: 3.0 },
      { id: 'l2p3-s7', x: 1468, y: 514, bob: 3.6 },
      { id: 'l2p3-s8', x: 1600, y: 404, bob: 4.2 },
      { id: 'l2p3-s9', x: 1838, y: 514, bob: 4.8 },
      // Secret golden relic revealed by aiming West Mirror A1 leftward onto the Relic Prism!
      { id: 'l2p3-s10', x: 170, y: 326, bob: 5.5, isRelic: true, hidden: true, hiddenUntilSeal: 'l2p3-secret-prism' },
    ];

    const pots = [
      { id: 'l2p3-p1', x: 208, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l2p3-p2', x: 1200, y: 528, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 528 },
      { id: 'l2p3-p3', x: 2068, y: 560, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
    ];

    const checkpoints = [
      { id: 'l2p3-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l2p3-cp-center', x: 1200, y: 528, lit: false, glow: 0 },
      { id: 'l2p3-cp-east', x: 2096, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l2p3-tablet-1',
        x: 238,
        y: 560,
        tag: 'Chamber Log · III',
        title: 'Two Paths, One Gate',
        body: 'Twin roof oculi illuminate opposite wings of this hall. Feed the West Collector from Mirrors A1 → A2 on the left, then travel east and bounce the second oculus leftward through Mirrors B1 → B2 to ignite the East Collector!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l2p3-tablet-2',
        x: 1126,
        y: 528,
        tag: 'Architect\'s Seal',
        title: 'The Dividing Spine',
        body: 'Both solar conduits must blaze together before the sanctuary shutter yields. Watch the molten energy trace along the floor and ceiling arches as each twin core awakens.',
        prompt: 'Read Seal',
      },
    ];

    const glyphs = [
      { id: 'l2p3-g-a1', x: 420, y: 230, kind: 'mirror', label: 'PATH A · A1 → A2', keys: ['E', '→'] },
      { id: 'l2p3-g-a2', x: 770, y: 374, kind: 'mirror', label: 'WEST COLLECTOR', keys: ['E', '← / →'] },
      { id: 'l2p3-g-b1', x: 1940, y: 214, kind: 'mirror', label: 'PATH B · LOWER & AIM ←', keys: ['E', 'W/S'] },
      { id: 'l2p3-g-b2', x: 1600, y: 374, kind: 'mirror', label: 'EAST COLLECTOR', keys: ['E', '← / →'] },
    ];

    const sunbeams = [
      { x: 160, width: 112, skew: 100, alpha: 0.1 },
      { x: 1200, width: 132, skew: 106, alpha: 0.08 },
      { x: 2350, width: 220, skew: 94, alpha: 0.22, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 332, y: 124, len: 160, color: '#7a4b8c' },
      { kind: 'banner', x: 960, y: 124, len: 166, color: '#b57b31' },
      { kind: 'banner', x: 1440, y: 124, len: 166, color: '#b57b31' },
      { kind: 'banner', x: 2046, y: 124, len: 160, color: '#7a4b8c' },
      { kind: 'mosaic-panel', x: 1134, y: 404, w: 132, h: 92 },
      { kind: 'kiln-gate', x: 2380, y: 520 },
      { kind: 'amphora-cluster', x: 2278, y: 520 },
      { kind: 'amphora-cluster', x: 2480, y: 520 },
    ];

    const pillars = [310, 860, 1500, 2140, 2536];

    return {
      levelIndex: 2,
      phaseIndex: 3,
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 2 · Phase 3',
      subtitle: 'Twin Collectors',
      worldWidth: 2596,
      worldHeight: 840,
      spawn: { x: 108, y: 512 },
      goal: { x: 2320, y: 360, w: 128, h: 162 },
      killY: 820,
      oculusXs: [420, 1940],
      platforms,
      doors,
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
