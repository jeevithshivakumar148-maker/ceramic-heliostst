(function () {
  window.CH = window.CH || {};

  // Level 2 – Mirror Alignment Chambers
  // Phase 4 – Blocked Sunlight (Easy–Medium)
  //
  // TWO colossal carved sandstone pillars interrupt direct sunlight across the chamber!
  //   - Decoy horizontal beam from Mirror 1 (460, 456) at 45° slams dead-center into Pillar A!
  //   - Alternative HIGH clerestory reflection route (verified in Python):
  //       1. Rotate Floor Mirror 1 (460, 456) UP to 31.5°–35.0° -> fires OVER Pillar A (860..954, y=312)
  //          onto the adjustable Clerestory Mirror 2 (1040, 214) hanging above the timber catwalk!
  //       2. Climb the timber scaffolding up to Mirror 2 and rotate it to 166.3°–170.3° ->
  //          fires horizontally RIGHT over Pillar B (1440..1534, y=286) into the Fixed East
  //          Sky-Reflector (1740, 214, angle = -2.6437 rad)!
  //       3. The East Sky-Reflector bounces the beam DOWN behind Pillar B straight onto the
  //          Chamber Collector (1880, 430) -> powers conduits & opens the Exit Gate!
  //   - Bonus Secret: Rotate Mirror 1 up-left (-27.0°..-21.0°) -> strikes West Clerestory Prism
  //     at (196, 212) revealing a golden Sun-Glaze Relic shard!
  window.CH.createLevel2Phase4 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l2p4-wall-left', x: -120, y: -120, w: 156, h: 960, type: 'wall', surface: 'stone' },

      // Continuous main gallery floor
      { id: 'l2p4-floor-main', x: 36, y: 560, w: 2440, h: 280, type: 'stone', surface: 'stone' },
      { id: 'l2p4-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Glazed plinth beneath Floor Mirror 1
      { id: 'l2p4-m1-plinth', x: 390, y: 524, w: 140, h: 36, type: 'glazed', surface: 'stone' },

      // West Secret Upper Alcove under the Clerestory Prism
      { id: 'l2p4-west-rack', x: 144, y: 468, w: 112, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l2p4-west-alcove', x: 110, y: 374, w: 126, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // --- Two Giant Light-Blocking Stone Pillars (player climbs OVER them!) ---
      { id: 'l2p4-pillar-a', x: 860, y: 312, w: 94, h: 248, type: 'obstacle', surface: 'stone' },
      { id: 'l2p4-pillar-b', x: 1440, y: 286, w: 94, h: 274, type: 'obstacle', surface: 'stone' },

      // Timber scaffolding climbing cleanly up to Clerestory Catwalk beneath Mirror 2
      { id: 'l2p4-scaf-1', x: 566, y: 472, w: 116, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l2p4-scaf-2', x: 696, y: 386, w: 124, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      // Elevated Clerestory Catwalk right under hanging Mirror 2!
      { id: 'l2p4-catwalk-m2', x: 966, y: 318, w: 168, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      // Stepping bridge across middle bay toward Pillar B (comfortable jump steps <= 88px!)
      { id: 'l2p4-scaf-mid-1', x: 1174, y: 368, w: 122, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l2p4-scaf-mid-2', x: 1316, y: 312, w: 112, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      // Descent rack behind Pillar B
      { id: 'l2p4-scaf-east', x: 1564, y: 404, w: 118, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // Raised East Exit Dais & Sealed Gate Lintel
      { id: 'l2p4-gate-dais', x: 2020, y: 520, w: 456, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l2p4-gate-lintel', x: 2050, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l2p4-wall-right', x: 2436, y: -120, w: 160, h: 960, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l2p4-pillar-door',
        x: 2057,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        triggerId: 'l2p4-collector',
      },
    ];

    // Three mirrors forming the HIGH alternative route over BOTH colossal pillars!
    const mirrors = [
      {
        id: 'l2p4-m1',
        label: 'Floor Mirror 1',
        x: 460,
        y: 456,
        pedestalBaseY: 524,
        radius: 42,
        angle: 0.785, // Starts aimed flat RIGHT (45°) -> visibly blocked by Giant Pillar A!
        minAngle: -0.95,
        maxAngle: 1.05,
        receivesSunlight: true,
        sourceX: 460,
        sourceY: 112,
        incomingDir: { x: 0.0, y: 1.0 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l2p4-m2',
        label: 'Clerestory Mirror 2',
        x: 1040,
        y: 214,
        ceilingMount: true,
        mountTopY: 120,
        radius: 42,
        angle: 3.18, // ~182° — starts tilted slightly down into Pillar B! Rotate to ~168°!
        minAngle: 2.45, // ~140°
        maxAngle: 3.35, // ~192°
        fixed: false,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        wasLit: false,
        rotatedAmount: 0,
      },
      {
        id: 'l2p4-m3-fixed',
        label: 'Sky-Reflector',
        x: 1740,
        y: 214,
        ceilingMount: true,
        mountTopY: 120,
        radius: 44,
        // Exact bisector angle bouncing horizontal skyway beam down onto Collector (1880, 430)!
        angle: -2.6437,
        fixed: true,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        wasLit: false,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l2p4-collector',
        x: 1880,
        y: 430,
        radius: 46,
        kind: 'collector',
        label: 'Hidden Chamber Collector',
        required: true,
        charge: 0,
        chargeTime: 1.35,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l2p4-pillar-door',
      },
      {
        id: 'l2p4-secret-prism',
        x: 196,
        y: 212,
        radius: 26,
        kind: 'secret',
        label: 'Clerestory Relic Prism',
        required: false,
        charge: 0,
        chargeTime: 0.55,
        active: false,
        litThisFrame: false,
        revealsShardId: 'l2p4-s10',
      },
    ];

    const conduits = [
      {
        id: 'l2p4-cond-main',
        triggerId: 'l2p4-collector',
        points: [
          { x: 1880, y: 478 },
          { x: 1880, y: 500 },
          { x: 2020, y: 500 },
          { x: 2020, y: 444 },
          { x: 2260, y: 444 },
        ],
      },
      {
        id: 'l2p4-cond-top',
        triggerId: 'l2p4-collector',
        points: [
          { x: 1880, y: 382 },
          { x: 1880, y: 170 },
          { x: 2260, y: 170 },
          { x: 2260, y: 268 },
        ],
      },
    ];

    const shards = [
      { id: 'l2p4-s1', x: 216, y: 514, bob: 0.0 },
      { id: 'l2p4-s2', x: 624, y: 422, bob: 0.6 },
      { id: 'l2p4-s3', x: 758, y: 336, bob: 1.2 },
      // High across Pillar A top!
      { id: 'l2p4-s4', x: 907, y: 260, bob: 1.8 },
      // Clerestory Catwalk beside Mirror 2
      { id: 'l2p4-s5', x: 1096, y: 274, bob: 2.4 },
      { id: 'l2p4-s6', x: 1236, y: 318, bob: 3.0 },
      // High across Pillar B top!
      { id: 'l2p4-s7', x: 1487, y: 234, bob: 3.6 },
      { id: 'l2p4-s8', x: 1622, y: 356, bob: 4.2 },
      { id: 'l2p4-s9', x: 1964, y: 514, bob: 4.8 },
      // Secret golden relic revealed by aiming Mirror 1 up-left onto the West Prism!
      { id: 'l2p4-s10', x: 174, y: 326, bob: 5.4, isRelic: true, hidden: true, hiddenUntilSeal: 'l2p4-secret-prism' },
    ];

    const pots = [
      { id: 'l2p4-p1', x: 310, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l2p4-p2', x: 1200, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l2p4-p3', x: 1700, y: 560, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
    ];

    const checkpoints = [
      { id: 'l2p4-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l2p4-cp-catwalk', x: 1002, y: 318, lit: false, glow: 0 },
      { id: 'l2p4-cp-east', x: 1790, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l2p4-tablet-1',
        x: 244,
        y: 560,
        tag: 'Chamber Log · IV',
        title: 'Blocked Sunlight',
        body: 'Two giant sandstone pillars block the direct floor route across this hall. Look above their crowns — an open clerestory skyway awaits! Aim Floor Mirror 1 upward over Pillar A into the hanging catwalk mirror, then relay light over Pillar B!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l2p4-tablet-2',
        x: 1106,
        y: 318,
        tag: 'Clerestory Note',
        title: 'The Upper Skyway',
        body: 'From here, sunlight flies completely unopposed above the stone colonnade. Rotate Clerestory Mirror 2 until its beam kisses the fixed bronze reflector on the east ceiling — it will plunge straight down behind Pillar B into the hidden collector.',
        prompt: 'Read Note',
      },
    ];

    const glyphs = [
      { id: 'l2p4-g-m1', x: 460, y: 368, kind: 'mirror', label: '1 · AIM HIGH OVER PILLAR', keys: ['E', '← / →'] },
      { id: 'l2p4-g-m2', x: 1040, y: 158, kind: 'mirror', label: '2 · RELAY OVER PILLAR B', keys: ['E', '← / →'] },
      { id: 'l2p4-g-f3', x: 1740, y: 294, kind: 'target', label: 'SKY-REFLECTOR', keys: [] },
      { id: 'l2p4-g-col', x: 1880, y: 342, kind: 'target', label: 'HIDDEN COLLECTOR', keys: [] },
    ];

    const sunbeams = [
      { x: 170, width: 115, skew: 102, alpha: 0.1 },
      { x: 1040, width: 160, skew: 90, alpha: 0.12 },
      { x: 2230, width: 220, skew: 94, alpha: 0.22, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 350, y: 124, len: 162, color: '#b56731' },
      { kind: 'mosaic-panel', x: 1138, y: 422, w: 138, h: 98 },
      { kind: 'banner', x: 1590, y: 124, len: 156, color: '#586d7a' },
      { kind: 'kiln-gate', x: 2260, y: 520 },
      { kind: 'amphora-cluster', x: 2158, y: 520 },
      { kind: 'amphora-cluster', x: 2362, y: 520 },
    ];

    const pillars = [320, 740, 1280, 1800, 2020, 2416];

    return {
      levelIndex: 2,
      phaseIndex: 4,
      hudSealMode: 'mirrors',
      wideMirrorLook: true,
      name: 'Level 2 · Phase 4',
      subtitle: 'Blocked Sunlight',
      worldWidth: 2476,
      worldHeight: 840,
      spawn: { x: 108, y: 512 },
      goal: { x: 2200, y: 360, w: 128, h: 162 },
      killY: 820,
      oculusX: 460,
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
