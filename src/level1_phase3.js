(function () {
  window.CH = window.CH || {};

  // Phase 3 – Activate the First Collector
  // Two-mirror relay teaching how multiple heliostats bounce sunlight together
  // to energize the Ancient Kiln's First Solar Collector & conduit network!
  //
  // Geometry summary:
  //   Mirror 1 (West Sun-Tower): (620, 338) receives straight-down roof oculus beam d = (0, 1).
  //     -> Aimed slightly down-right (a1 ≈ +52.5°) it hits Mirror 2 at (1110, 466)!
  //     -> Aimed left-up (a1 ≈ -31.5°) it hits the Secret West Resonance Prism at (256, 212)!
  //   Mirror 2 (Courtyard Relay): (1110, 466) starts unlit until Mirror 1 feeds it sunlight.
  //     -> Once lit, aimed slightly tilted (a2 ≈ -3.3°) it reflects the sunbeam cleanly
  //        UP-RIGHT onto the monumental First Solar Collector at (1640, 256)!
  //   First Collector (1640, 256): charges up to 100%, spinning its bronze turbine blades
  //     and sending golden energy pulses through the conduit pipe network straight down
  //     into the Ancient Kiln Hearth, unsealing the Kiln Core Archway!
  window.CH.createLevel1Phase3 = function () {
    const platforms = [
      // Left boundary masonry wall
      { id: 'p3-wall-left', x: -120, y: -120, w: 156, h: 920, type: 'wall', surface: 'stone' },

      // West entry gallery floor
      { id: 'p3-floor-west', x: 36, y: 560, w: 414, h: 260, type: 'stone', surface: 'stone' },
      { id: 'p3-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Step-up racks climbing onto the West Sun-Tower dais (Mirror 1)
      { id: 'p3-tower-step-1', x: 362, y: 478, w: 98, h: 82, type: 'stone', surface: 'stone' },
      { id: 'p3-tower-dais', x: 450, y: 406, w: 300, h: 414, type: 'glazed', surface: 'stone' },
      // Optional west secret upper ledge beneath the Moon-Glaze Prism
      { id: 'p3-west-rack', x: 186, y: 466, w: 120, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'p3-west-alcove', x: 148, y: 374, w: 132, h: 20, type: 'masonry', surface: 'stone', oneWay: true },

      // Lower central Relay Courtyard (holds Mirror 2!)
      { id: 'p3-courtyard', x: 750, y: 560, w: 720, h: 260, type: 'stone', surface: 'stone' },
      // Raised sandstone plinth holding Mirror 2 cleanly in the middle
      { id: 'p3-relay-step-l', x: 966, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'p3-relay-dais', x: 1024, y: 524, w: 174, h: 36, type: 'glazed', surface: 'stone' },
      { id: 'p3-relay-step-r', x: 1198, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Small wooden ramp/rack returning from courtyard back up to Mirror 1
      { id: 'p3-return-rack', x: 778, y: 482, w: 116, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // East Kiln Collector Terrace & Archway
      { id: 'p3-floor-east', x: 1470, y: 560, w: 810, h: 260, type: 'stone', surface: 'stone' },
      // Ceremonial raised platform beneath the First Solar Collector & Kiln Core Arch
      { id: 'p3-kiln-dais', x: 1772, y: 520, w: 508, h: 40, type: 'glazed', surface: 'stone' },

      // Overhead masonry lintel above the sealed Kiln Core Gate
      { id: 'p3-gate-lintel', x: 1802, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      // Right boundary wall behind the grand ignited Kiln Core chamber
      { id: 'p3-wall-right', x: 2240, y: -120, w: 160, h: 940, type: 'wall', surface: 'stone' },

      // Energy-activated ceremonial balcony rising near the collector once charged
      { id: 'p3-energy-bridge', x: 1310, y: 454, w: 166, h: 20, type: 'sunbridge', surface: 'wood', oneWay: true, triggerId: 'collector-1', active: false },
    ];

    // Heavy carved bronze-and-stone shutter sealing the Kiln Hearth until Collector ignites
    const doors = [
      {
        id: 'kiln-core-door',
        x: 1809,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        triggerId: 'collector-1',
      },
    ];

    // Two interactive Bronze Heliostat Mirrors forming the first solar relay!
    const mirrors = [
      {
        id: 'p3-mirror-1',
        label: 'West Sun Mirror',
        x: 620,
        y: 338,
        pedestalBaseY: 406,
        radius: 42,
        angle: 0.12, // starts tilted slightly right toward the ceiling — invites rotation down-right!
        minAngle: -0.95,
        maxAngle: 1.15,
        receivesSunlight: true,
        sourceX: 620,
        sourceY: 112,
        incomingDir: { x: 0.0, y: 1.0 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'p3-mirror-2',
        label: 'Relay Mirror',
        x: 1110,
        y: 466,
        pedestalBaseY: 524,
        radius: 42,
        angle: 0.32, // starts tilted off-target so player aligns it after feeding sunlight from Mirror 1
        minAngle: -0.85,
        maxAngle: 0.85,
        receivesSunlight: false, // awakened dynamically by Mirror 1's reflected sunbeam!
        lastTickStep: 0,
        isLit: false,
        wasLit: false,
        rotatedAmount: 0,
      },
    ];

    // Targets: The First Solar Collector (primary kiln energy core!) + optional West Secret Prism
    const receptors = [
      {
        id: 'collector-1',
        x: 1640,
        y: 256,
        radius: 46,
        kind: 'collector',
        label: 'First Solar Collector',
        required: true,
        charge: 0,
        chargeTime: 1.45,
        active: false,
        litThisFrame: false,
        opensDoorId: 'kiln-core-door',
      },
      {
        id: 'p3-secret-prism',
        x: 256,
        y: 212,
        radius: 26,
        kind: 'secret',
        label: 'Sun-Tower Prism',
        required: false,
        charge: 0,
        chargeTime: 0.55,
        active: false,
        litThisFrame: false,
        revealsShardId: 'p3-s10',
      },
    ];

    // Ceramic-and-bronze energy conduit pipes visually linking Collector -> Kiln Hearth!
    const conduits = [
      {
        id: 'conduit-main',
        triggerId: 'collector-1',
        points: [
          { x: 1640, y: 306 },
          { x: 1640, y: 500 },
          { x: 1730, y: 500 },
          { x: 1730, y: 454 },
          { x: 1998, y: 454 },
        ],
      },
      {
        id: 'conduit-arch',
        triggerId: 'collector-1',
        points: [
          { x: 1640, y: 210 },
          { x: 1640, y: 170 },
          { x: 1998, y: 170 },
          { x: 1998, y: 268 },
        ],
      },
      {
        id: 'conduit-floor',
        triggerId: 'collector-1',
        points: [
          { x: 1640, y: 500 },
          { x: 1470, y: 500 },
          { x: 1470, y: 560 },
          { x: 1110, y: 560 },
        ],
      },
    ];

    // Sun-Glaze Shards rewarding platforming, relay alignment, and exploration
    const shards = [
      { id: 'p3-s1', x: 224, y: 514, bob: 0.0 },
      { id: 'p3-s2', x: 408, y: 432, bob: 0.7 },
      { id: 'p3-s3', x: 520, y: 360, bob: 1.4 },
      { id: 'p3-s4', x: 716, y: 360, bob: 2.1 },
      { id: 'p3-s5', x: 896, y: 514, bob: 2.8 },
      { id: 'p3-s6', x: 1110, y: 392, bob: 3.4 },
      { id: 'p3-s7', x: 1320, y: 514, bob: 4.0 },
      // Elevated bonus shards along the awakened Energy Bridge
      { id: 'p3-s8', x: 1392, y: 404, bob: 4.6 },
      { id: 'p3-s9', x: 1586, y: 514, bob: 5.2 },
      // Optional secret relic shard revealed by hitting the West Prism from Mirror 1!
      { id: 'p3-s10', x: 214, y: 326, bob: 5.8, isRelic: true, hidden: true, hiddenUntilSeal: 'p3-secret-prism' },
    ];

    // Interactive decorative pots
    const pots = [
      { id: 'p3-p1', x: 288, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'p3-p2', x: 500, y: 406, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 406 },
      { id: 'p3-p3', x: 912, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'p3-p4', x: 1418, y: 560, kind: 'bowl', w: 22, h: 24, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'p3-p5', x: 1708, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
    ];

    const checkpoints = [
      { id: 'p3-cp-start', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'p3-cp-mid', x: 840, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'p3-tablet-relay',
        x: 540,
        y: 406,
        tag: 'Clay Tablet · IV',
        title: 'The Relay Principle',
        body: 'One mirror alone cannot reach the high Collector above the Kiln Core. Aim the West Sun Mirror downward into the Courtyard Relay Mirror, then step down and angle the Relay Mirror up into the bronze turbine dish to awaken the kiln\'s first energy conduit.',
        prompt: 'Read Tablet',
      },
      {
        id: 'p3-tablet-hearth',
        x: 1564,
        y: 560,
        tag: 'Master Potter\'s Seal',
        title: 'The First Energy System',
        body: 'Embedded in the wall behind the Collector lie three glazed copper conduits. When steady sunlight spins the collector dish, stored golden heat races straight into the Ancient Kiln Hearth, unsealing the inner sanctuary for the firing rites.',
        prompt: 'Inspect Plaque',
      },
    ];

    const glyphs = [
      { id: 'p3-g-m1', x: 620, y: 240, kind: 'mirror', label: '1 · FEED RELAY MIRROR', keys: ['E', '→'] },
      { id: 'p3-g-m2', x: 1110, y: 368, kind: 'mirror', label: '2 · AIM AT COLLECTOR', keys: ['E', '← / →'] },
      { id: 'p3-g-col', x: 1640, y: 164, kind: 'target', label: 'FIRST COLLECTOR', keys: [] },
    ];

    const sunbeams = [
      { x: 150, width: 120, skew: 105, alpha: 0.12 },
      { x: 1960, width: 220, skew: 96, alpha: 0.22, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 472, y: 124, len: 164, color: '#a84b31' },
      { kind: 'banner', x: 760, y: 124, len: 168, color: '#477688' },
      { kind: 'mosaic-panel', x: 868, y: 296, w: 138, h: 110 },
      { kind: 'shelf', x: 1272, y: 560, w: 118, h: 142 },
      { kind: 'kiln-gate', x: 1998, y: 520 },
      { kind: 'amphora-cluster', x: 1898, y: 520 },
      { kind: 'amphora-cluster', x: 2098, y: 520 },
    ];

    const pillars = [330, 770, 1290, 1770, 2200];

    return {
      phaseIndex: 3,
      name: 'Level 1 · Phase 3',
      subtitle: 'Activate the First Collector',
      worldWidth: 2280,
      worldHeight: 820,
      spawn: { x: 108, y: 512 },
      goal: { x: 1938, y: 360, w: 128, h: 162 },
      killY: 810,
      oculusX: 620,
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
