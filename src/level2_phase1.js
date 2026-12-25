(function () {
  window.CH = window.CH || {};

  // Level 2 – Mirror Alignment Chambers
  // Phase 1 – Multiple Mirror Mounts (Easy–Medium)
  //
  // A lofty 3-bounce optical chamber with TWO adjustable mirrors + ONE fixed overhead reflector
  // routing sunlight around a carved sandstone light-baffle wall!
  //
  // Optical chain:
  //   Roof Oculus (540, 112) -> straight down d = (0, 1)
  //   1. Adjustable Mirror 1 (540, 318):
  //        - Tilt right (~53°) -> bounces DOWN-RIGHT onto Adjustable Mirror 2 (1060, 474)!
  //        - Tilt left (~-35°) -> hits Secret West Prism (224, 224) -> reveals golden Relic Shard!
  //   2. Adjustable Mirror 2 (1060, 474):
  //        - Tilt gently (~-4°) -> bounces UP-RIGHT over the stone baffle straight into
  //          Fixed Ceiling Mirror 3 (1620, 220)!
  //        - Optional tilt (~+4°) -> sweeps Side Sun-Dial (1464, 514) -> raises bonus Sun-Bridge!
  //   3. Fixed Overhead Bronze Reflector (1620, 220, ceilingMount: true, angle ≈ +178.5°):
  //        - Automatically ricochets Mirror 2's beam DOWN-RIGHT past the stone baffle
  //          onto the Chamber Collector (2040, 392) -> charges conduits & unseals exit door!
  window.CH.createLevel2Phase1 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l2p1-wall-left', x: -120, y: -120, w: 156, h: 940, type: 'wall', surface: 'stone' },

      // West entry gallery leading to Mirror Mount 1
      { id: 'l2p1-floor-west', x: 36, y: 560, w: 410, h: 280, type: 'stone', surface: 'stone' },
      { id: 'l2p1-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },
      // Optional west secret upper ledge under the Relic Prism
      { id: 'l2p1-west-rack', x: 162, y: 468, w: 120, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l2p1-west-alcove', x: 120, y: 374, w: 132, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // Raised West Sun-Mount Dais (holds Adjustable Mirror 1!)
      { id: 'l2p1-m1-step', x: 332, y: 478, w: 96, h: 82, type: 'stone', surface: 'stone' },
      { id: 'l2p1-m1-dais', x: 412, y: 386, w: 254, h: 454, type: 'glazed', surface: 'stone' },

      // Central Lower Courtyard (holds Adjustable Mirror 2!)
      { id: 'l2p1-courtyard', x: 666, y: 560, w: 1120, h: 280, type: 'stone', surface: 'stone' },
      // Comfy return rack climbing back up to Mirror 1
      { id: 'l2p1-return-rack', x: 696, y: 476, w: 108, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      // Glazed dais under Adjustable Mirror 2
      { id: 'l2p1-m2-step-l', x: 924, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l2p1-m2-dais', x: 982, y: 528, w: 158, h: 32, type: 'glazed', surface: 'stone' },
      { id: 'l2p1-m2-step-r', x: 1140, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Optional sun-activated bridge balcony across the central baffle wall
      { id: 'l2p1-sun-bridge', x: 1330, y: 446, w: 186, h: 20, type: 'sunbridge', surface: 'wood', oneWay: true, triggerId: 'l2p1-dial', active: false },

      // Carved stone light-baffle pedestal (low enough to hop over, tall enough to block flat light rays!)
      { id: 'l2p1-baffle-base', x: 1626, y: 486, w: 54, h: 74, type: 'masonry', surface: 'stone' },
      { id: 'l2p1-baffle-top', x: 1626, y: 418, w: 54, h: 68, type: 'masonry', surface: 'stone' },
      // Stepping rack beside baffle so hopping across feels smooth
      { id: 'l2p1-baffle-rack', x: 1516, y: 476, w: 96, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // East Collector Chamber & Sealed Exit Gate
      { id: 'l2p1-floor-east', x: 1786, y: 560, w: 774, h: 280, type: 'stone', surface: 'stone' },
      { id: 'l2p1-gate-dais', x: 2150, y: 520, w: 410, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l2p1-gate-lintel', x: 2178, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l2p1-wall-right', x: 2520, y: -120, w: 160, h: 960, type: 'wall', surface: 'stone' },
    ];

    // Heavy stone-and-bronze chamber door opened by charging the Main Chamber Collector
    const doors = [
      {
        id: 'l2p1-chamber-door',
        x: 2185,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        triggerId: 'l2p1-collector',
      },
    ];

    // TWO adjustable mirrors + ONE fixed overhead bronze ceiling reflector (3-bounce chain!)
    const mirrors = [
      {
        id: 'l2p1-m1',
        label: 'Mount 1 · Entry Mirror',
        x: 540,
        y: 318,
        pedestalBaseY: 386,
        radius: 42,
        angle: 0.16, // tilted up-right toward ceiling — clearly asks to be tilted down-right
        minAngle: -0.95,
        maxAngle: 1.15,
        receivesSunlight: true,
        sourceX: 540,
        sourceY: 112,
        incomingDir: { x: 0.0, y: 1.0 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l2p1-m2',
        label: 'Mount 2 · Pivot Mirror',
        x: 1060,
        y: 474,
        pedestalBaseY: 528,
        radius: 42,
        angle: 0.34, // starts pointing slightly flat/down — invite player to angle upward to ceiling reflector!
        minAngle: -0.85,
        maxAngle: 0.85,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        wasLit: false,
        rotatedAmount: 0,
      },
      {
        id: 'l2p1-fixed-3',
        label: 'Overhead Reflector',
        x: 1620,
        y: 220,
        ceilingMount: true,
        mountTopY: 120,
        radius: 44,
        // Computed exact bisector facing DOWN to reflect Mirror 2's beam (0.911, -0.413)
        // straight down-right onto Chamber Collector (2040, 392)
        angle: 3.115,
        fixed: true,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        wasLit: false,
        rotatedAmount: 0,
      },
    ];

    // Main Chamber Collector + optional Side Sun-Dial + optional West Secret Prism
    const receptors = [
      {
        id: 'l2p1-collector',
        x: 2040,
        y: 392,
        radius: 44,
        kind: 'collector',
        label: 'Chamber Collector',
        required: true,
        charge: 0,
        chargeTime: 1.35,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l2p1-chamber-door',
      },
      {
        id: 'l2p1-dial',
        x: 1464,
        y: 514,
        radius: 26,
        kind: 'dial',
        label: 'Vault Sun-Dial',
        required: false,
        charge: 0,
        chargeTime: 0.65,
        active: false,
        litThisFrame: false,
      },
      {
        id: 'l2p1-secret-prism',
        x: 224,
        y: 224,
        radius: 26,
        kind: 'secret',
        label: 'Chamber Relic Prism',
        required: false,
        charge: 0,
        chargeTime: 0.55,
        active: false,
        litThisFrame: false,
        revealsShardId: 'l2p1-s10',
      },
    ];

    // Ceramic-and-bronze conduits carrying solar power from Chamber Collector into the gate
    const conduits = [
      {
        id: 'l2p1-conduit-main',
        triggerId: 'l2p1-collector',
        points: [
          { x: 2040, y: 440 },
          { x: 2040, y: 500 },
          { x: 2150, y: 500 },
          { x: 2150, y: 444 },
          { x: 2376, y: 444 },
        ],
      },
      {
        id: 'l2p1-conduit-arch',
        triggerId: 'l2p1-collector',
        points: [
          { x: 2040, y: 344 },
          { x: 2040, y: 196 },
          { x: 2376, y: 196 },
          { x: 2376, y: 268 },
        ],
      },
    ];

    const shards = [
      { id: 'l2p1-s1', x: 216, y: 514, bob: 0.0 },
      { id: 'l2p1-s2', x: 380, y: 432, bob: 0.7 },
      { id: 'l2p1-s3', x: 618, y: 338, bob: 1.4 },
      { id: 'l2p1-s4', x: 848, y: 514, bob: 2.1 },
      { id: 'l2p1-s5', x: 1060, y: 404, bob: 2.8 },
      { id: 'l2p1-s6', x: 1264, y: 514, bob: 3.4 },
      // Elevated bonus shard on Sun-Dial activated balcony
      { id: 'l2p1-s7', x: 1424, y: 396, bob: 4.0 },
      // High jump arc right over the sandstone light baffle!
      { id: 'l2p1-s8', x: 1653, y: 364, bob: 4.6 },
      { id: 'l2p1-s9', x: 1882, y: 514, bob: 5.2 },
      // Secret golden relic revealed by aiming Mount 1 left-up onto the Chamber Relic Prism!
      { id: 'l2p1-s10', x: 188, y: 326, bob: 5.8, isRelic: true, hidden: true, hiddenUntilSeal: 'l2p1-secret-prism' },
    ];

    const pots = [
      { id: 'l2p1-p1', x: 294, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l2p1-p2', x: 454, y: 386, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 386 },
      { id: 'l2p1-p3', x: 1236, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l2p1-p4', x: 1938, y: 560, kind: 'bowl', w: 22, h: 24, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
    ];

    const checkpoints = [
      { id: 'l2p1-cp-start', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l2p1-cp-mid', x: 882, y: 560, lit: false, glow: 0 },
      { id: 'l2p1-cp-east', x: 1844, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l2p1-tablet-1',
        x: 244,
        y: 560,
        tag: 'Chamber Log · I',
        title: 'Multiple Reflection Points',
        body: 'In the Mirror Alignment Chambers, a carved stone baffle blocks flat rays from reaching the Collector. Redirect sunlight from Mount 1 down to Mount 2, then angle Mount 2 upward into the fixed overhead bronze reflector!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l2p1-tablet-2',
        x: 1732,
        y: 560,
        tag: 'Optician\'s Note',
        title: 'The Overhead Reflector',
        body: 'Bolted ceiling mirrors never drift out of alignment. Whenever a wall or baffle stands in your path, look upward — bouncing light high around the obstacle brings it down straight into the collector dish.',
        prompt: 'Read Note',
      },
    ];

    const glyphs = [
      { id: 'l2p1-g-m1', x: 540, y: 220, kind: 'mirror', label: '1 · FEED MOUNT 2', keys: ['E', '→'] },
      { id: 'l2p1-g-m2', x: 1060, y: 374, kind: 'mirror', label: '2 · AIM UP AT CEILING MIRROR', keys: ['E', '← / →'] },
      { id: 'l2p1-g-f3', x: 1620, y: 298, kind: 'target', label: 'FIXED REFLECTOR', keys: [] },
      { id: 'l2p1-g-col', x: 2040, y: 300, kind: 'target', label: 'CHAMBER COLLECTOR', keys: [] },
    ];

    const sunbeams = [
      { x: 180, width: 120, skew: 105, alpha: 0.12 },
      { x: 1220, width: 130, skew: 112, alpha: 0.08 },
      { x: 2340, width: 220, skew: 94, alpha: 0.22, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 432, y: 124, len: 162, color: '#35668c' },
      { kind: 'banner', x: 744, y: 124, len: 168, color: '#b57b31' },
      { kind: 'mosaic-panel', x: 848, y: 256, w: 136, h: 104 },
      { kind: 'banner', x: 1320, y: 124, len: 162, color: '#35668c' },
      { kind: 'kiln-gate', x: 2376, y: 520 },
      { kind: 'amphora-cluster', x: 2274, y: 520 },
      { kind: 'amphora-cluster', x: 2478, y: 520 },
    ];

    const pillars = [330, 740, 1260, 1780, 2160, 2500];

    return {
      levelIndex: 2,
      phaseIndex: 1,
      hudSealMode: 'mirrors',
      wideMirrorLook: true,
      name: 'Level 2 · Phase 1',
      subtitle: 'Multiple Mirror Mounts',
      worldWidth: 2560,
      worldHeight: 840,
      spawn: { x: 108, y: 512 },
      goal: { x: 2316, y: 360, w: 128, h: 162 },
      killY: 820,
      oculusX: 540,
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
