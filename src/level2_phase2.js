(function () {
  window.CH = window.CH || {};

  // Level 2 – Mirror Alignment Chambers
  // Phase 2 – The Second Reflection (Easy–Medium)
  //
  // The player directs sunlight AROUND three carved sandstone obstacles by BOTH
  // POSITIONING (sliding along bronze rail tracks) AND ROTATING two mirrors!
  //
  // Exact verified optical puzzle:
  //   1. Mirror 1 (x=460, vertical lift rail y=268..458):
  //        - Starts HIGH at y=276, where the hanging sandstone monolith (x=700..774, y=120..418)
  //          BLOCKS the direct beam toward Mirror 2!
  //        - Slide Mirror 1 DOWN (y ≈ 426..456) and tilt right (≈ 45°–49°) to thread the beam
  //          cleanly UNDER the hanging monolith onto Mirror 2!
  //        - Optional Secret: Slide Mirror 1 UP (y ≈ 274) and tilt left (-43°..-35°) to hit
  //          the West Relic Prism (196, 214) -> reveals a golden Sun-Glaze Relic shard!
  //   2. Mirror 2 (y=466, horizontal carriage rail x=836..1128):
  //        - Starts CLOSE to the central floor obelisk (x=1080), where stone-mid-floor
  //          (x=1260..1336, y=384..560) BLOCKS the beam heading toward the Collector!
  //        - Slide Mirror 2 LEFT (x ≈ 840..960) and tilt slightly up (-7.5°..-4.5°) to thread
  //          the second reflection cleanly OVER stone-mid-floor AND UNDER stone-upper-east
  //          (x=1560..1636, y=120..248) straight into the Chamber Collector (1860, 236)!
  window.CH.createLevel2Phase2 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l2p2-wall-left', x: -120, y: -120, w: 156, h: 960, type: 'wall', surface: 'stone' },

      // Continuous main gallery floor (smooth navigation underneath hanging stones!)
      { id: 'l2p2-floor-main', x: 36, y: 560, w: 2340, h: 280, type: 'stone', surface: 'stone' },
      { id: 'l2p2-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Optional west secret upper ledge under the Relic Prism
      { id: 'l2p2-west-rack', x: 146, y: 468, w: 112, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l2p2-west-alcove', x: 112, y: 374, w: 126, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // --- Three Carved Sandstone Light-Blocking Obstacles ---
      // 1. Hanging monolith blocking high shots from Mirror 1 toward Mirror 2
      //    (Leaves 142px open headroom above floor y=560 so player walks easily underneath!)
      { id: 'l2p2-stone-west', x: 700, y: 120, w: 74, h: 298, type: 'obstacle', surface: 'stone' },

      // 2. Central floor obelisk blocking low/close shots from Mirror 2 toward Collector
      { id: 'l2p2-stone-mid', x: 1260, y: 384, w: 76, h: 176, type: 'obstacle', surface: 'stone' },
      // Comfy wooden stepping racks flanking the central obelisk (jump height 84px + 92px)
      { id: 'l2p2-obelisk-step-l', x: 1152, y: 472, w: 96, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l2p2-obelisk-step-r', x: 1348, y: 472, w: 96, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // 3. Upper east ceiling lintel framing the optical needle window above the obelisk
      { id: 'l2p2-stone-east', x: 1560, y: 120, w: 76, h: 128, type: 'obstacle', surface: 'stone' },

      // Raised East Exit Dais & Sealed Gate Lintel
      { id: 'l2p2-gate-dais', x: 1960, y: 520, w: 416, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l2p2-gate-lintel', x: 1988, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l2p2-wall-right', x: 2336, y: -120, w: 160, h: 960, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l2p2-chamber-door',
        x: 1995,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        triggerId: 'l2p2-collector',
      },
    ];

    // TWO rail-mounted adjustable mirrors (both position AND rotation matter!)
    const mirrors = [
      {
        id: 'l2p2-m1',
        label: 'Mount 1 · Lift Mirror',
        x: 460,
        y: 276, // Starts HIGH -> beam crashes straight into hanging stone monolith!
        pedestalBaseY: 560,
        railMinY: 268,
        railMaxY: 458,
        radius: 42,
        angle: 0.78, // ~44.7° — clearly aimed right at the stone monolith to teach sliding DOWN!
        minAngle: -0.95,
        maxAngle: 1.15,
        receivesSunlight: true,
        sourceX: 460,
        sourceY: 112,
        incomingDir: { x: 0.0, y: 1.0 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l2p2-m2',
        label: 'Mount 2 · Rail Mirror',
        x: 1080, // Starts CLOSE to the floor obelisk -> blocked! Slide LEFT to clear over top!
        y: 466,
        pedestalBaseY: 560,
        railMinX: 836,
        railMaxX: 1128,
        radius: 42,
        angle: -0.1, // ~-5.7° — already roughly aimed up-right so sliding LEFT gives an instant aha moment!
        minAngle: -0.85,
        maxAngle: 0.85,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        wasLit: false,
        rotatedAmount: 0,
      },
    ];

    // Main High Collector + Optional West Secret Relic Prism
    const receptors = [
      {
        id: 'l2p2-collector',
        x: 1860,
        y: 236,
        radius: 46,
        kind: 'collector',
        label: 'Chamber Collector',
        required: true,
        charge: 0,
        chargeTime: 1.35,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l2p2-chamber-door',
      },
      {
        id: 'l2p2-secret-prism',
        x: 196,
        y: 214,
        radius: 26,
        kind: 'secret',
        label: 'Slalom Relic Prism',
        required: false,
        charge: 0,
        chargeTime: 0.55,
        active: false,
        litThisFrame: false,
        revealsShardId: 'l2p2-s10',
      },
    ];

    const conduits = [
      {
        id: 'l2p2-conduit-main',
        triggerId: 'l2p2-collector',
        points: [
          { x: 1860, y: 286 },
          { x: 1860, y: 492 },
          { x: 1960, y: 492 },
          { x: 1960, y: 444 },
          { x: 2190, y: 444 },
        ],
      },
      {
        id: 'l2p2-conduit-top',
        triggerId: 'l2p2-collector',
        points: [
          { x: 1860, y: 186 },
          { x: 1860, y: 162 },
          { x: 2190, y: 162 },
          { x: 2190, y: 268 },
        ],
      },
    ];

    const shards = [
      { id: 'l2p2-s1', x: 222, y: 514, bob: 0.0 },
      { id: 'l2p2-s2', x: 382, y: 514, bob: 0.6 },
      { id: 'l2p2-s3', x: 598, y: 514, bob: 1.2 },
      { id: 'l2p2-s4', x: 736, y: 496, bob: 1.8 },
      { id: 'l2p2-s5', x: 966, y: 404, bob: 2.5 },
      { id: 'l2p2-s6', x: 1200, y: 422, bob: 3.1 },
      { id: 'l2p2-s7', x: 1298, y: 330, bob: 3.7 },
      { id: 'l2p2-s8', x: 1598, y: 416, bob: 4.3 },
      { id: 'l2p2-s9', x: 1788, y: 514, bob: 5.0 },
      // Secret golden relic revealed by sliding Mount 1 UP and tilting left onto the Relic Prism!
      { id: 'l2p2-s10', x: 174, y: 326, bob: 5.6, isRelic: true, hidden: true, hiddenUntilSeal: 'l2p2-secret-prism' },
    ];

    const pots = [
      { id: 'l2p2-p1', x: 318, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l2p2-p2', x: 1476, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l2p2-p3', x: 1740, y: 560, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
    ];

    const checkpoints = [
      { id: 'l2p2-cp-start', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l2p2-cp-mid', x: 808, y: 560, lit: false, glow: 0 },
      { id: 'l2p2-cp-east', x: 1690, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l2p2-tablet-1',
        x: 248,
        y: 560,
        tag: 'Chamber Log · II',
        title: 'Sliding Mirror Mounts',
        body: 'Rotating alone will not clear these carved stone monoliths. Grab Mount 1 (press E) and use W / S to LOWER it beneath the hanging stone. Then slide Mount 2 LEFT along its floor rail to arc the second reflection cleanly over the central obelisk!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l2p2-tablet-2',
        x: 1118,
        y: 560,
        tag: 'Optician\'s Note · II',
        title: 'The Second Reflection',
        body: 'When a beam collides with stone, step back along the carriage track. Greater distance opens a shallower angle right between floor obelisk and ceiling lintel — threading sunlight straight into the Collector!',
        prompt: 'Read Note',
      },
    ];

    const glyphs = [
      { id: 'l2p2-g-m1', x: 460, y: 214, kind: 'mirror', label: '1 · LOWER UNDER STONE', keys: ['E', 'W/S'] },
      { id: 'l2p2-g-m2', x: 980, y: 376, kind: 'mirror', label: '2 · SLIDE LEFT & AIM', keys: ['E', 'W/S', 'A/D'] },
      { id: 'l2p2-g-col', x: 1860, y: 152, kind: 'target', label: 'CHAMBER COLLECTOR', keys: [] },
    ];

    const sunbeams = [
      { x: 160, width: 118, skew: 100, alpha: 0.11 },
      { x: 2160, width: 210, skew: 94, alpha: 0.22, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 356, y: 124, len: 160, color: '#2b7a78' },
      { kind: 'banner', x: 1020, y: 124, len: 164, color: '#b57b31' },
      { kind: 'mosaic-panel', x: 878, y: 236, w: 132, h: 98 },
      { kind: 'banner', x: 1446, y: 124, len: 160, color: '#2b7a78' },
      { kind: 'kiln-gate', x: 2190, y: 520 },
      { kind: 'amphora-cluster', x: 2088, y: 520 },
      { kind: 'amphora-cluster', x: 2288, y: 520 },
    ];

    const pillars = [310, 660, 1180, 1520, 1960, 2320];

    return {
      levelIndex: 2,
      phaseIndex: 2,
      hudSealMode: 'mirrors',
      wideMirrorLook: true,
      name: 'Level 2 · Phase 2',
      subtitle: 'The Second Reflection',
      worldWidth: 2376,
      worldHeight: 840,
      spawn: { x: 108, y: 512 },
      goal: { x: 2130, y: 360, w: 128, h: 162 },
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
